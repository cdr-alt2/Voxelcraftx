import * as THREE from 'three';

// 8x2 tile atlas (128x32 px) -> 0 extra draw calls
// 0: Grass Top, 1: Grass Side, 2: Dirt, 3: Stone,
// 4: Sand, 5: Wood Bark, 6: Wood Rings, 7: Leaves, 8: Water,
// 9: Bedrock, 10: Coal Ore, 11: Iron Ore, 12: Diamond Ore
export function createTextureAtlas() {
  const tileSize = 16;
  const cols = 8;
  const rows = 2;
  const canvas = document.createElement('canvas');
  canvas.width = tileSize * cols;
  canvas.height = tileSize * rows;
  const ctx = canvas.getContext('2d');

  const rand = (x, y, seed) => {
    const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 43.12) * 43758.5453;
    return n - Math.floor(n);
  };

  const drawTile = (idx, fn) => {
    const ox = (idx % cols) * tileSize;
    const oy = Math.floor(idx / cols) * tileSize;
    for (let y = 0; y < tileSize; y++) {
      for (let x = 0; x < tileSize; x++) {
        ctx.fillStyle = fn(x, y);
        ctx.fillRect(ox + x, oy + y, 1, 1);
      }
    }
  };

  // 0: Grass Top
  drawTile(0, (x, y) => {
    const v = rand(x, y, 1);
    return v > 0.65 ? '#5cb846' : v > 0.3 ? '#4da33b' : '#418f31';
  });

  // 1: Grass Side
  drawTile(1, (x, y) => {
    const lip = 3 + Math.floor(rand(x, 0, 2) * 3);
    if (y < lip) return rand(x, y, 3) > 0.5 ? '#5cb846' : '#4da33b';
    const v = rand(x, y, 4);
    if (v > 0.85) return '#634124';
    return v > 0.45 ? '#865934' : '#754c2b';
  });

  // 2: Dirt
  drawTile(2, (x, y) => {
    const v = rand(x, y, 4);
    if (v > 0.85) return '#634124';
    return v > 0.45 ? '#865934' : '#754c2b';
  });

  // 3: Stone
  drawTile(3, (x, y) => {
    const v = rand(x + Math.floor(x / 2), y, 5);
    return v > 0.7 ? '#8f8f8f' : v > 0.3 ? '#787878' : '#636363';
  });

  // 4: Sand
  drawTile(4, (x, y) => {
    const v = rand(x, y, 6);
    return v > 0.6 ? '#f2dfa4' : v > 0.25 ? '#e6d08e' : '#d6be7a';
  });

  // 5: Wood Bark
  drawTile(5, (x, y) => {
    const s = rand(x, Math.floor(y / 3), 7);
    return s > 0.65 ? '#57371c' : s > 0.3 ? '#6b4423' : '#472c15';
  });

  // 6: Wood Rings
  drawTile(6, (x, y) => {
    const dx = x - 7.5;
    const dy = y - 7.5;
    const d = Math.floor(Math.sqrt(dx * dx + dy * dy));
    if (d >= 6) return '#4d2f16';
    return d % 2 === 0 ? '#b88c56' : '#9c7240';
  });

  // 7: Leaves
  drawTile(7, (x, y) => {
    const v = rand(x, y, 8);
    return v > 0.6 ? '#399e46' : v > 0.25 ? '#2b8236' : '#1e6327';
  });

  // 8: Water
  drawTile(8, (x, y) => {
    const w = Math.sin(x * 0.8 + y * 0.5) + rand(x, y, 9) * 0.5;
    return w > 0.8 ? '#59adff' : w > 0.0 ? '#2f80ed' : '#2369c7';
  });

  // 9: Bedrock
  drawTile(9, (x, y) => {
    const v = rand(x, y, 10);
    return v > 0.65 ? '#4a4a4a' : v > 0.3 ? '#2e2e2e' : '#1a1a1a';
  });

  // 10: Coal Ore
  drawTile(10, (x, y) => {
    const ore = rand(Math.floor(x / 2), Math.floor(y / 2), 11) > 0.72;
    if (ore) return '#1c1c1c';
    const v = rand(x + Math.floor(x / 2), y, 5);
    return v > 0.7 ? '#8f8f8f' : v > 0.3 ? '#787878' : '#636363';
  });

  // 11: Iron Ore
  drawTile(11, (x, y) => {
    const ore = rand(Math.floor(x / 2), Math.floor(y / 2), 12) > 0.76;
    if (ore) return '#d8af93';
    const v = rand(x + Math.floor(x / 2), y, 5);
    return v > 0.7 ? '#8f8f8f' : v > 0.3 ? '#787878' : '#636363';
  });

  // 12: Diamond Ore
  drawTile(12, (x, y) => {
    const ore = rand(Math.floor(x / 2), Math.floor(y / 2), 13) > 0.82;
    if (ore) return '#4ee2ec';
    const v = rand(x + Math.floor(x / 2), y, 5);
    return v > 0.7 ? '#8f8f8f' : v > 0.3 ? '#787878' : '#636363';
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;

  return { texture, cols, rows };
}
