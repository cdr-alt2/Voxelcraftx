import * as THREE from 'three';
import { ITEMS } from './CraftingSystem.js';
import { getItemIconUrl } from './ItemIcons.js';

function makeCanvasTex(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Detailed Minecraft Steve right-arm texture (cyan short sleeve + shaded tanned forearm)
function createSteveArmMaterials() {
  const sideTex = makeCanvasTex(4, 12, (ctx) => {
    // Cyan shirt sleeve (top 4 pixels)
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        ctx.fillStyle = y === 3 ? '#008c8c' : (x + y) % 2 === 0 ? '#00a8a8' : '#009c9c';
        ctx.fillRect(x, y, 1, 1);
      }
    }
    // Tanned skin forearm with subtle Minecraft pixel shading
    const skin = ['#b87d56', '#ad724c', '#c28860', '#a36843'];
    for (let y = 4; y < 12; y++) {
      for (let x = 0; x < 4; x++) {
        const idx = (x * 3 + y * 5) % skin.length;
        ctx.fillStyle = y === 4 ? '#945d3b' : skin[idx];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const handEndTex = makeCanvasTex(4, 4, (ctx) => {
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#b87d56' : '#a66d48';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const sleeveTopTex = makeCanvasTex(4, 4, (ctx) => {
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#00b0b0' : '#009999';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  // BoxGeometry face order: +X, -X, +Y, -Y, +Z, -Z
  // Arm extends along +Z/-Z (hand toward -Z, shoulder toward +Z) -> rotate geometry so length is along Y then rotate mesh
  return [
    new THREE.MeshBasicMaterial({ map: sideTex, color: 0xe6e6e6 }),
    new THREE.MeshBasicMaterial({ map: sideTex, color: 0xd0d0d0 }),
    new THREE.MeshBasicMaterial({ map: sleeveTopTex }),
    new THREE.MeshBasicMaterial({ map: handEndTex }),
    new THREE.MeshBasicMaterial({ map: sideTex }),
    new THREE.MeshBasicMaterial({ map: sideTex, color: 0xdadada })
  ];
}

export class HandViewModel {
  constructor(camera, atlas) {
    this.camera = camera;
    this.atlas = atlas;
    this.currentBlockId = -1;

    this.swingProgress = 0;
    this.isSwinging = false;
    this.bobTime = 0;
    this.equipProgress = 1;

    this.pivot = new THREE.Group();
    this.pivot.position.set(0.55, -0.45, -0.75);
    this.camera.add(this.pivot);

    // 1. Detailed Textured Minecraft Steve Arm
    const armGeo = new THREE.BoxGeometry(0.22, 0.66, 0.22);
    this.armMesh = new THREE.Mesh(armGeo, createSteveArmMaterials());
    this.armMesh.position.set(0.06, -0.14, 0.08);
    this.armMesh.rotation.set(-1.15, 0.25, -0.35);
    this.pivot.add(this.armMesh);

    // 2. Held 3D Block Mesh (for any placeable block)
    const blockGeo = new THREE.BoxGeometry(0.34, 0.34, 0.34);
    this.blockMaterials = {};

    // [Right(+X), Left(-X), Top(+Y), Bottom(-Y), Front(+Z), Back(-Z)]
    const faceTiles = {
      1: [1, 1, 0, 2, 1, 1],
      2: [2, 2, 2, 2, 2, 2],
      3: [3, 3, 3, 3, 3, 3],
      4: [4, 4, 4, 4, 4, 4],
      5: [5, 5, 6, 6, 5, 5],
      6: [7, 7, 7, 7, 7, 7],
      8: [9, 9, 9, 9, 9, 9],
      9: [10, 10, 10, 10, 10, 10],
      10: [11, 11, 11, 11, 11, 11],
      11: [12, 12, 12, 12, 12, 12],
      13: [14, 14, 15, 15, 13, 14],
      14: [16, 16, 16, 16, 16, 16],
      15: [17, 17, 17, 17, 17, 17],
      16: [18, 18, 6, 6, 18, 18],
      17: [19, 19, 19, 19, 19, 19],
      18: [20, 20, 6, 6, 20, 20],
      19: [21, 21, 21, 21, 21, 21],
      20: [22, 22, 6, 6, 22, 22],
      21: [23, 23, 23, 23, 23, 23],
      22: [25, 25, 24, 2, 25, 25],
      23: [26, 26, 26, 26, 26, 26],
      24: [27, 27, 27, 27, 27, 27],
      25: [28, 28, 28, 28, 28, 28],
      26: [29, 29, 41, 41, 29, 29],
      27: [2, 2, 30, 2, 2, 2],
      28: [31, 31, 31, 31, 31, 31],
      29: [32, 32, 32, 32, 32, 32],
      30: [33, 33, 33, 33, 33, 33],
      31: [34, 34, 34, 34, 34, 34],
      32: [35, 35, 35, 35, 35, 35],
      33: [36, 36, 36, 36, 36, 36],
      34: [2, 2, 37, 2, 2, 2],
      35: [38, 38, 42, 42, 38, 38],
      36: [40, 40, 40, 40, 39, 40],
      101: [17, 17, 17, 17, 17, 17]
    };

    const faceShades = [0.85, 0.85, 1.0, 0.72, 0.92, 0.92];

    for (const [id, tiles] of Object.entries(faceTiles)) {
      this.blockMaterials[id] = tiles.map((tileIdx, faceIdx) => {
        const tex = atlas.texture.clone();
        tex.needsUpdate = true;
        const col = tileIdx % atlas.cols;
        const row = Math.floor(tileIdx / atlas.cols);
        tex.repeat.set(1 / atlas.cols, 1 / atlas.rows);
        tex.offset.set(col / atlas.cols, 1 - (row + 1) / atlas.rows);
        const shade = faceShades[faceIdx];
        return new THREE.MeshBasicMaterial({
          map: tex,
          color: new THREE.Color(shade, shade, shade),
          alphaTest: 0.5
        });
      });
    }

    this.blockMesh = new THREE.Mesh(blockGeo, this.blockMaterials[1]);
    this.blockMesh.rotation.set(0.15, Math.PI / 4, -0.08);
    this.pivot.add(this.blockMesh);

    // 3. Held Item Plane Mesh (tools, swords, food, ingots, sticks, crafting table, etc.)
    const itemGeo = new THREE.PlaneGeometry(0.42, 0.42);
    this.itemMaterials = {};
    this.itemMesh = new THREE.Mesh(itemGeo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }));
    this.itemMesh.position.set(-0.02, 0.04, 0.02);
    this.itemMesh.rotation.set(0.08, -0.55, 0.12);
    this.itemMesh.visible = false;
    this.pivot.add(this.itemMesh);

    this.setHeldBlock(0);
  }

  getItemPlaneMaterial(itemId) {
    if (this.itemMaterials[itemId]) return this.itemMaterials[itemId];
    const url = getItemIconUrl(itemId);
    const img = new Image();
    const tex = new THREE.Texture(img);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    img.onload = () => { tex.needsUpdate = true; };
    img.src = url;
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.5,
      side: THREE.DoubleSide
    });
    this.itemMaterials[itemId] = mat;
    return mat;
  }

  setHeldBlock(blockId) {
    if (blockId === this.currentBlockId) return;
    this.currentBlockId = blockId;
    this.equipProgress = 0;

    if (blockId > 0 && this.blockMaterials[blockId] && blockId !== 33 && blockId !== 28) {
      this.armMesh.visible = false;
      this.blockMesh.visible = true;
      this.itemMesh.visible = false;
      this.blockMesh.material = this.blockMaterials[blockId];
    } else if (blockId > 0 && ITEMS[blockId]) {
      // Show any tool, food, material, crafting table, torch, wheat, etc. in hand!
      this.armMesh.visible = false;
      this.blockMesh.visible = false;
      this.itemMesh.visible = true;
      this.itemMesh.material = this.getItemPlaneMaterial(blockId);
      const isTool = ITEMS[blockId]?.category === 'tools';
      this.itemMesh.rotation.set(isTool ? 0.15 : 0.06, isTool ? -0.75 : -0.45, isTool ? 0.25 : 0.08);
    } else {
      this.armMesh.visible = true;
      this.blockMesh.visible = false;
      this.itemMesh.visible = false;
    }
  }

  swing() {
    this.isSwinging = true;
    this.swingProgress = 0;
  }

  update(dt, selectedBlockId, horizontalSpeed, isGrounded, flyMode) {
    this.setHeldBlock(selectedBlockId);

    if (this.equipProgress < 1) {
      this.equipProgress = Math.min(1, this.equipProgress + dt * 7);
    }

    if (!flyMode && isGrounded && horizontalSpeed > 0.4) {
      this.bobTime += dt * horizontalSpeed * 2.1;
    } else {
      this.bobTime += dt * 1.2;
    }

    const bobAmp = (!flyMode && isGrounded && horizontalSpeed > 0.4) ? 0.025 : 0.004;
    const bobX = Math.cos(this.bobTime * 0.5) * bobAmp;
    const bobY = Math.abs(Math.sin(this.bobTime)) * bobAmp;

    let swingPitch = 0;
    let swingYaw = 0;
    let swingOffsetZ = 0;

    if (this.isSwinging) {
      this.swingProgress += dt * 4.5;
      if (this.swingProgress >= 1) {
        this.swingProgress = 0;
        this.isSwinging = false;
      } else {
        const arc = Math.sin(this.swingProgress * Math.PI);
        swingPitch = -arc * 0.85;
        swingYaw = arc * 0.45;
        swingOffsetZ = -arc * 0.14;
      }
    }

    const equipDrop = (1 - this.equipProgress) * -0.28;

    this.pivot.position.set(
      0.55 + bobX,
      -0.45 - bobY + equipDrop,
      -0.75 + swingOffsetZ
    );
    this.pivot.rotation.set(swingPitch, swingYaw, -swingYaw * 0.4);
  }
}
