import * as THREE from 'three';

const BLOCK_HARDNESS = {
  1: 0.65, // Grass
  2: 0.60, // Dirt
  3: 1.85, // Stone
  4: 0.55, // Sand
  5: 1.40, // Oak Log
  6: 0.25, // Leaves
  8: Infinity, // Bedrock
  9: 2.20, // Coal Ore
  10: 2.60,// Iron Ore
  11: 3.20,// Diamond Ore
  12: 1.50,// Crafting Table
  13: 2.20,// Furnace
  14: 1.85,// Cobblestone
  15: 1.20,// Oak Planks
  16: 1.40,// Spruce Log
  17: 0.25,// Spruce Leaves
  18: 1.40,// Birch Log
  19: 0.25,// Birch Leaves
  20: 1.40,// Acacia Log
  21: 0.25,// Acacia Leaves
  22: 0.65,// Snowy Grass
  23: 1.20,// Sandstone
  24: 0.65,// Gravel
  25: 0.35,// Glass
  26: 0.60,// Hay Bale
  27: 0.60,// Farmland
  28: 0.15,// Wheat Crops
  29: 2.80,// Gold Ore
  30: 1.20,// Spruce Planks
  31: 1.20,// Birch Planks
  32: 1.20,// Acacia Planks
  33: 0.12,// Torch
  34: 0.65,// Grass Path
  35: 0.85,// Pumpkin
  36: 1.50,// Chest
  37: 0.12,// Wall Torch
  38: 0.12,// Wall Torch
  39: 0.12,// Wall Torch
  40: 0.12,// Wall Torch
  41: 1.40,// Oak Door
  42: 1.40,// Oak Door
  43: 1.40,// Oak Door (Open)
  44: 1.40,// Oak Door (Open)
  101: 1.20
};

export class MiningController {
  constructor(scene) {
    this.scene = scene;
    this.isMining = false;
    this.progress = 0;
    this.targetKey = '';
    this.lastStage = -1;

    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');

    for (let stage = 0; stage < 10; stage++) {
      const ox = stage * 16;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.78)';
      ctx.lineWidth = 1.2;
      const lines = (stage + 1) * 3;
      for (let i = 0; i < lines; i++) {
        const seed = stage * 31 + i * 17;
        const x1 = ox + ((seed * 7) % 14) + 1;
        const y1 = ((seed * 13) % 14) + 1;
        const x2 = ox + (((seed + 5) * 11) % 14) + 1;
        const y2 = (((seed + 3) * 19) % 14) + 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    this.crackTex = new THREE.CanvasTexture(canvas);
    this.crackTex.magFilter = THREE.NearestFilter;
    this.crackTex.minFilter = THREE.NearestFilter;
    this.crackTex.repeat.set(0.1, 1);

    const geo = new THREE.BoxGeometry(1.006, 1.006, 1.006);
    const mat = new THREE.MeshBasicMaterial({
      map: this.crackTex,
      transparent: true,
      depthWrite: false
    });
    this.crackMesh = new THREE.Mesh(geo, mat);
    this.crackMesh.visible = false;
    scene.add(this.crackMesh);
  }

  reset() {
    this.progress = 0;
    this.targetKey = '';
    this.lastStage = -1;
    this.crackMesh.visible = false;
  }

  update(dt, target, gamemode, onBreak, onSwingTick) {
    if (!this.isMining || !target.hit) {
      this.reset();
      return;
    }

    if (gamemode === 'creative') {
      this.reset();
      onBreak(target);
      return;
    }

    const hardness = BLOCK_HARDNESS[target.blockId] ?? 1.2;
    if (!Number.isFinite(hardness)) {
      this.reset();
      return;
    }

    const key = `${target.x},${target.y},${target.z}`;
    if (key !== this.targetKey) {
      this.progress = 0;
      this.targetKey = key;
    }

    this.progress += dt / hardness;
    onSwingTick?.();

    const stage = Math.min(9, Math.floor(this.progress * 10));
    if (stage !== this.lastStage) {
      this.lastStage = stage;
      this.crackTex.offset.x = stage * 0.1;
    }

    this.crackMesh.position.set(target.x + 0.5, target.y + 0.5, target.z + 0.5);
    this.crackMesh.visible = true;

    if (this.progress >= 1) {
      this.reset();
      onBreak(target);
    }
  }
}
