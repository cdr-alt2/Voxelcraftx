import * as THREE from 'three';
import { ITEMS } from './CraftingSystem.js';
import { MIN_Y } from './WorldGen.js';

function createShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(16, 16, 2, 16, 16, 15);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(canvas);
}

export class DroppedItemManager {
  constructor(scene, atlas, getBlockAtWorldPos) {
    this.scene = scene;
    this.atlas = atlas;
    this.getBlockAtWorldPos = getBlockAtWorldPos;
    this.items = new Array();

    this.cubeGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    this.itemGeo = new THREE.BoxGeometry(0.28, 0.14, 0.22);
    this.shadowGeo = new THREE.PlaneGeometry(0.42, 0.42);
    this.shadowGeo.rotateX(-Math.PI / 2);

    this.shadowMat = new THREE.MeshBasicMaterial({
      map: createShadowTexture(),
      transparent: true,
      depthWrite: false
    });

    this.itemMaterials = {};
    const tileMap = {
      1: 1,   // Grass
      2: 2,   // Dirt
      3: 3,   // Stone
      4: 4,   // Sand
      5: 5,   // Oak Log
      6: 7,   // Oak Leaves
      9: 10,  // Coal Ore
      10: 11, // Iron Ore
      11: 12, // Diamond Ore
      13: 13, // Furnace
      14: 16, // Cobblestone
      15: 17, // Oak Planks
      16: 18, // Spruce Log
      17: 19, // Spruce Leaves
      18: 20, // Birch Log
      19: 21, // Birch Leaves
      20: 22, // Acacia Log
      21: 23, // Acacia Leaves
      22: 25, // Snowy Grass
      23: 26, // Sandstone
      24: 27, // Gravel
      25: 28, // Glass
      26: 29, // Hay Bale
      27: 30, // Farmland
      28: 31, // Wheat Crops
      29: 32, // Gold Ore
      30: 33, // Spruce Planks
      31: 34, // Birch Planks
      32: 35, // Acacia Planks
      33: 36, // Torch
      34: 37, // Grass Path
      35: 38, // Pumpkin
      36: 39, // Chest
      101: 17 // Oak Planks
    };

    for (const [id, tileIdx] of Object.entries(tileMap)) {
      const tex = atlas.texture.clone();
      tex.needsUpdate = true;
      const col = tileIdx % atlas.cols;
      const row = Math.floor(tileIdx / atlas.cols);
      tex.repeat.set(1 / atlas.cols, 1 / atlas.rows);
      tex.offset.set(col / atlas.cols, 1 - (row + 1) / atlas.rows);
      this.itemMaterials[id] = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5 });
    }
  }

  getMaterialForItem(itemId) {
    if (this.itemMaterials[itemId]) return this.itemMaterials[itemId];
    const meta = ITEMS[itemId];
    if (meta?.color) {
      const mat = new THREE.MeshBasicMaterial({ color: meta.color });
      this.itemMaterials[itemId] = mat;
      return mat;
    }
    return this.itemMaterials[3];
  }

  spawn(wx, wy, wz, blockId) {
    const meta = ITEMS[blockId];
    const geo = meta && !meta.isBlock ? this.itemGeo : this.cubeGeo;
    const mat = this.getMaterialForItem(blockId);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(wx + 0.5, wy + 0.45, wz + 0.5);

    const shadow = new THREE.Mesh(this.shadowGeo, this.shadowMat);
    shadow.position.set(wx + 0.5, wy + 0.02, wz + 0.5);

    this.scene.add(mesh);
    this.scene.add(shadow);

    this.items.push({
      mesh,
      shadow,
      blockId,
      vx: (Math.random() - 0.5) * 2.2,
      vy: 3.2,
      vz: (Math.random() - 0.5) * 2.2,
      age: 0
    });
  }

  update(dt, playerPos, onPickup) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i];
      item.age += dt;

      item.vy -= 14 * dt;
      item.mesh.position.x += item.vx * dt;
      item.mesh.position.y += item.vy * dt;
      item.mesh.position.z += item.vz * dt;

      item.vx *= Math.exp(-5 * dt);
      item.vz *= Math.exp(-5 * dt);

      const bx = Math.floor(item.mesh.position.x);
      const by = Math.floor(item.mesh.position.y - 0.14);
      const bz = Math.floor(item.mesh.position.z);
      const below = this.getBlockAtWorldPos(bx, by, bz);

      if (below > 0 && below !== 7 && item.vy < 0) {
        item.mesh.position.y = by + 1.18;
        item.vy = 0;
      }

      item.mesh.rotation.y += 2.2 * dt;
      const bob = Math.sin(item.age * 4) * 0.06;
      item.mesh.position.y += bob * dt * 10;

      let groundY = Math.floor(item.mesh.position.y);
      while (groundY > MIN_Y) {
        const id = this.getBlockAtWorldPos(bx, groundY, bz);
        if (id > 0 && id !== 7) break;
        groundY--;
      }
      item.shadow.position.set(item.mesh.position.x, groundY + 1.015, item.mesh.position.z);
      const heightDiff = Math.max(0, item.mesh.position.y - (groundY + 1));
      const scale = Math.max(0.35, 1 - heightDiff * 0.25);
      item.shadow.scale.set(scale, scale, 1);

      const dx = playerPos.x - item.mesh.position.x;
      const dy = (playerPos.y + 0.8) - item.mesh.position.y;
      const dz = playerPos.z - item.mesh.position.z;
      const distSq = dx * dx + dy * dy + dz * dz;

      if (item.age > 0.35 && distSq < 2.25) {
        item.mesh.position.x += dx * 8 * dt;
        item.mesh.position.y += dy * 8 * dt;
        item.mesh.position.z += dz * 8 * dt;

        if (distSq < 0.35) {
          this.scene.remove(item.mesh);
          this.scene.remove(item.shadow);
          onPickup?.(item.blockId);
          this.items.splice(i, 1);
        }
      }
    }
  }
}
