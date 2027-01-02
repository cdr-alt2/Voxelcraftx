import * as THREE from 'three';

// 8x6 tile atlas (128x96 px, 48 tiles) — Modern soft-shaded seamless Minecraft-style textures
export function createTextureAtlas() {
  const tileSize = 16;
  const cols = 8;
  const rows = 6;
  const canvas = document.createElement('canvas');
  canvas.width = tileSize * cols;
  canvas.height = tileSize * rows;
  const ctx = canvas.getContext('2d');

  // Periodic hash so left/right & top/bottom edges wrap seamlessly (no hard tile borders!)
  const hashP = (x, y, seed) => {
    const px = ((x % 16) + 16) % 16;
    const py = ((y % 16) + 16) % 16;
    const n = Math.sin(px * 127.1 + py * 311.7 + seed * 74.7) * 43758.5453;
    return n - Math.floor(n);
  };

  // Soft blended periodic noise (less grainy, organic modern Jappa Minecraft feel)
  const softNoise = (x, y, seed) => {
    const c = hashP(x, y, seed) * 0.44;
    const n = (
      hashP(x - 1, y, seed) +
      hashP(x + 1, y, seed) +
      hashP(x, y - 1, seed) +
      hashP(x, y + 1, seed)
    ) * 0.14;
    return c + n;
  };

  const pick = (palette, v) => {
    const idx = Math.max(0, Math.min(palette.length - 1, Math.floor(v * palette.length)));
    return palette[idx];
  };

  const drawTile = (idx, fn) => {
    const ox = (idx % cols) * tileSize;
    const oy = Math.floor(idx / cols) * tileSize;
    for (let y = 0; y < tileSize; y++) {
      for (let x = 0; x < tileSize; x++) {
        const col = fn(x, y);
        if (col) {
          ctx.fillStyle = col;
          ctx.fillRect(ox + x, oy + y, 1, 1);
        }
      }
    }
  };

  const leafMask = [
    '0110111011011101',
    '1101110110110110',
    '1011011111011101',
    '0111101101110111',
    '1101110011011100',
    '0110111101110111',
    '1111011011011011',
    '0101110111101101',
    '1110111001110110',
    '1011011110111011',
    '0111101011011101',
    '1101110110110111',
    '0110111011101100',
    '1111011101011110',
    '1011101111101011',
    '0101110101110110'
  ];

  // Smooth multi-tone palettes (modern Minecraft low-grain look)
  const grassPal = ['#529e3b', '#5aa842', '#62b048', '#69b84f', '#5ea645', '#559c3e'];
  const dirtPal = ['#7c583b', '#835e40', '#8b6546', '#926b4b', '#866142', '#7a5639'];
  const stonePal = ['#787878', '#7e7e7e', '#848484', '#8b8b8b', '#818181', '#7a7a7a'];
  const sandPal = ['#d4c89b', '#dcd0a4', '#e3d8ad', '#eae0b8', '#e0d4a8', '#d8cc9f'];

  const drawPlanks = (idx, pal, lineCol, seed) => {
    drawTile(idx, (x, y) => {
      if (y % 4 === 0) return lineCol;
      const seam = (Math.floor(y / 4) % 2 === 0) ? 7 : 13;
      if (x === seam) return lineCol;
      return pick(pal, softNoise(x, Math.floor(y / 2), seed));
    });
  };

  // 0: Grass Top (soft blended modern greens)
  drawTile(0, (x, y) => pick(grassPal, softNoise(x, y, 1)));

  // 1: Grass Side
  drawTile(1, (x, y) => {
    const lip = 3 + Math.floor(softNoise(x, 0, 2) * 3);
    if (y < lip) return pick(grassPal, softNoise(x, y, 3));
    if (y === lip) return '#4b8a36';
    return pick(dirtPal, softNoise(x, y, 4));
  });

  // 2: Dirt (soft earthy blend)
  drawTile(2, (x, y) => pick(dirtPal, softNoise(x, y, 4)));

  // 3: Stone (smooth horizontal layered modern stone)
  drawTile(3, (x, y) => {
    const v = softNoise(Math.floor(x * 0.7), y, 5) * 0.7 + softNoise(x, y, 51) * 0.3;
    return pick(stonePal, v);
  });

  // 4: Sand (soft warm modern Minecraft sand like reference image)
  drawTile(4, (x, y) => pick(sandPal, softNoise(x, y, 6)));

  // 5: Oak Wood Bark (smooth vertical grain)
  const oakBarkPal = ['#5c4228', '#664a2e', '#6f5133', '#755637', '#63472c'];
  drawTile(5, (x, y) => pick(oakBarkPal, softNoise(x, Math.floor(y / 2), 7)));

  // 6: Oak Wood Rings
  drawTile(6, (x, y) => {
    const dx = x - 7.5;
    const dy = y - 7.5;
    const d = Math.floor(Math.sqrt(dx * dx + dy * dy));
    if (d >= 6) return '#5c4228';
    return d % 2 === 0 ? '#bd9868' : '#a88354';
  });

  // 7: Oak Leaves (Fancy transparent alpha-cutout)
  drawTile(7, (x, y) => {
    if (leafMask[y][x] === '0') return null;
    return pick(['#29691f', '#357d29', '#419133', '#4da13d'], softNoise(x, y, 8));
  });

  // 8: Water
  drawTile(8, (x, y) => {
    const w = Math.sin(x * 0.4 + y * 0.4) * 0.25 + softNoise(x, y, 9) * 0.75;
    return pick(['#2b72cc', '#3480db', '#3e8ee6', '#4a9aed'], w);
  });

  // 9: Bedrock
  drawTile(9, (x, y) => pick(['#262626', '#333333', '#404040', '#4f4f4f', '#2d2d2d'], softNoise(x, y, 10)));

  // 10: Coal Ore
  drawTile(10, (x, y) => {
    const ore = hashP(Math.floor(x / 2), Math.floor(y / 2), 11) > 0.76;
    if (ore) return '#262626';
    return pick(stonePal, softNoise(x, y, 5));
  });

  // 11: Iron Ore
  drawTile(11, (x, y) => {
    const ore = hashP(Math.floor(x / 2), Math.floor(y / 2), 12) > 0.78;
    if (ore) return '#d4b296';
    return pick(stonePal, softNoise(x, y, 5));
  });

  // 12: Diamond Ore
  drawTile(12, (x, y) => {
    const ore = hashP(Math.floor(x / 2), Math.floor(y / 2), 13) > 0.83;
    if (ore) return '#5ce1eb';
    return pick(stonePal, softNoise(x, y, 5));
  });

  // 13: Furnace Front
  drawTile(13, (x, y) => {
    if (x === 0 || x === 15 || y === 0 || y === 15) return '#5c5c5c';
    if (y >= 3 && y <= 6 && x >= 3 && x <= 12) {
      if (y === 3 || x === 3 || x === 12) return '#262626';
      return '#141414';
    }
    if (y >= 10 && y <= 13 && x >= 3 && x <= 12) {
      if (y === 13 && x >= 4 && x <= 11) return (x + y) % 2 === 0 ? '#e65c00' : '#ff9933';
      if (y === 12 && x >= 5 && x <= 10) return '#b33c00';
      return '#1c1c1c';
    }
    return pick(stonePal, softNoise(x, y, 14));
  });

  // 14: Furnace Side
  drawTile(14, (x, y) => {
    if (y === 0 || y === 15 || y === 7) return '#5c5c5c';
    const brickOffset = y > 7 ? 4 : 0;
    if ((x + brickOffset) % 8 === 0) return '#636363';
    return pick(stonePal, softNoise(x, y, 15));
  });

  // 15: Furnace Top/Bottom
  drawTile(15, (x, y) => {
    if (x === 0 || x === 15 || y === 0 || y === 15) return '#5c5c5c';
    if (x === 1 || x === 14 || y === 1 || y === 14) return '#919191';
    return pick(stonePal, softNoise(x, y, 16));
  });

  // 16: Cobblestone (soft rounded cobbles)
  drawTile(16, (x, y) => {
    const gy = Math.floor(y / 4);
    const ox = gy % 2 === 0 ? 0 : 2;
    const isMortar = ((x + ox) % 4 === 0) || (y % 4 === 0);
    if (isMortar) return '#5e5e5e';
    return pick(['#757575', '#808080', '#8c8c8c', '#949494', '#858585'], softNoise(x, y, 18));
  });

  // 17: Oak Planks
  drawPlanks(17, ['#ba9159', '#c29961', '#c9a169', '#b58c55'], '#916e3e', 19);

  // 18: Spruce Bark
  drawTile(18, (x, y) => pick(['#382617', '#422d1c', '#4a3320', '#3d2a1a'], softNoise(x, Math.floor(y / 2), 20)));

  // 19: Spruce Leaves
  drawTile(19, (x, y) => {
    if (leafMask[y][x] === '0') return null;
    return pick(['#22452f', '#2b543a', '#346345', '#274d35'], softNoise(x, y, 21));
  });

  // 20: Birch Bark
  drawTile(20, (x, y) => {
    const streak = hashP(Math.floor(x / 3), y, 22) > 0.87;
    if (streak) return '#3b3a36';
    return pick(['#e6e2d8', '#ece9e0', '#f2efe8', '#e0dcd2'], softNoise(x, y, 23));
  });

  // 21: Birch Leaves
  drawTile(21, (x, y) => {
    if (leafMask[y][x] === '0') return null;
    return pick(['#4e9438', '#5ba343', '#68b04f', '#549c3e'], softNoise(x, y, 24));
  });

  // 22: Acacia Bark
  drawTile(22, (x, y) => pick(['#635f57', '#6e6a61', '#78746a', '#69655c'], softNoise(x, Math.floor(y / 2), 25)));

  // 23: Acacia Leaves
  drawTile(23, (x, y) => {
    if (leafMask[y][x] === '0') return null;
    return pick(['#5e7528', '#6b852f', '#789437', '#657d2c'], softNoise(x, y, 26));
  });

  // 24: Snow Top
  drawTile(24, (x, y) => pick(['#eaf3f5', '#f0f7f9', '#f6fbfc', '#ffffff'], softNoise(x, y, 27)));

  // 25: Snow Grass Side
  drawTile(25, (x, y) => {
    const lip = 3 + Math.floor(softNoise(x, 0, 28) * 3);
    if (y < lip) return pick(['#ebf4f7', '#f5fafc', '#ffffff'], softNoise(x, y, 29));
    return pick(dirtPal, softNoise(x, y, 4));
  });

  // 26: Sandstone
  drawTile(26, (x, y) => {
    if (y === 4 || y === 11) return '#c9ba89';
    return pick(sandPal, softNoise(x, y, 30));
  });

  // 27: Gravel
  drawTile(27, (x, y) => pick(['#75726e', '#7f7c78', '#8a8783', '#94908c', '#827e7a'], softNoise(x, y, 31)));

  // 28: Glass
  drawTile(28, (x, y) => {
    if (x === 0 || x === 15 || y === 0 || y === 15) return '#b5dce8';
    if ((x === 3 && y === 3) || (x === 4 && y === 2) || (x === 11 && y === 12) || (x === 12 && y === 11)) {
      return '#ffffff';
    }
    return null;
  });

  // 29: Hay Bale Side
  drawTile(29, (x, y) => {
    if (y === 4 || y === 11) return '#b53838';
    return pick(['#c4aa3f', '#cfb548', '#d9bf52', '#ccb144'], softNoise(x, Math.floor(y / 2), 32));
  });

  // 30: Farmland Top
  drawTile(30, (x, y) => {
    if (y % 3 === 0) return '#472f1c';
    return pick(['#593c25', '#63442b', '#5e4028'], softNoise(x, y, 33));
  });

  // 31: Wheat Crops
  drawTile(31, (x, y) => {
    if (x % 3 === 1 && y >= 2) {
      if (y < 6) return '#e8cc54';
      if (y < 11) return '#cfaf3e';
      return '#83a33c';
    }
    if (x % 3 === 2 && y >= 4 && y <= 13) return '#d9bb45';
    return null;
  });

  // 32: Gold Ore
  drawTile(32, (x, y) => {
    const ore = hashP(Math.floor(x / 2), Math.floor(y / 2), 34) > 0.79;
    if (ore) return '#f5d74c';
    return pick(stonePal, softNoise(x, y, 5));
  });

  // 33: Spruce Planks
  drawPlanks(33, ['#6e4f32', '#785738', '#805e3e', '#694b2f'], '#4f3721', 35);

  // 34: Birch Planks
  drawPlanks(34, ['#cfc091', '#d9ca9c', '#e0d2a6', '#c9ba8b'], '#ab9b6e', 36);

  // 35: Acacia Planks
  drawPlanks(35, ['#b36234', '#bd6a3b', '#c77242', '#ab5d30'], '#874722', 37);

  // 36: Torch Stick/Flame texture (mapped onto 3D thin torch geometry)
  drawTile(36, (x, y) => {
    if (y < 3) return '#ffff99';
    if (y < 5) return '#ffaa22';
    if (y === 5) return '#cc5500';
    return pick(['#78522d', '#875d34', '#6e4a28'], softNoise(x, y, 38));
  });

  // 37: Grass Path Top
  drawTile(37, (x, y) => pick(['#a38e55', '#ad975c', '#b59f64', '#a89358'], softNoise(x, y, 38)));

  // 38: Pumpkin Side
  drawTile(38, (x, y) => {
    if (x % 4 === 0) return '#b3611b';
    return pick(['#cf7323', '#d97c29', '#e08431', '#d47826'], softNoise(x, y, 39));
  });

  // 39: Chest Front
  drawTile(39, (x, y) => {
    if (x === 0 || x === 15 || y === 0 || y === 15) return '#4a3118';
    if (y === 5) return '#362310';
    if (x >= 7 && x <= 8 && y >= 4 && y <= 7) return '#dcdcdc';
    return pick(['#a67238', '#b07b40', '#ba8347'], softNoise(x, Math.floor(y / 2), 40));
  });

  // 40: Chest Side/Top
  drawTile(40, (x, y) => {
    if (x === 0 || x === 15 || y === 0 || y === 15) return '#4a3118';
    if (y === 5) return '#362310';
    return pick(['#a67238', '#b07b40', '#ba8347'], softNoise(x, Math.floor(y / 2), 41));
  });

  // 41: Hay Bale Top
  drawTile(41, (x, y) => pick(['#c4aa3f', '#cfb548', '#d9bf52', '#ccb144'], softNoise(x, y, 42)));

  // 42: Pumpkin Top
  drawTile(42, (x, y) => {
    if (x >= 7 && x <= 8 && y >= 7 && y <= 8) return '#54782d';
    return pick(['#cf7323', '#d97c29', '#d47826'], softNoise(x, y, 43));
  });

  // 43: Oak Door Top (4 transparent window panes framed in oak + left hinges)
  drawTile(43, (x, y) => {
    // Hinges on left edge
    if (x === 0 && (y === 4 || y === 5 || y === 12 || y === 13)) return '#6e7378';
    // 4 glass window openings (2x2 grid of panes)
    const inPaneX = (x >= 3 && x <= 6) || (x >= 9 && x <= 12);
    const inPaneY = (y >= 3 && y <= 6) || (y >= 9 && y <= 12);
    if (inPaneX && inPaneY) return null;
    // Outer dark bevel
    if (x === 0 || x === 15 || y === 0) return '#6e4e27';
    // Inner pane frame shadow
    if ((x === 2 || x === 7 || x === 8 || x === 13) && y >= 2 && y <= 13) return '#805b2e';
    return pick(['#9c723e', '#a87c45', '#b5884e', '#8f6736'], softNoise(x, y, 44));
  });

  // 44: Oak Door Bottom (paneled oak wood + iron door handle + left hinges)
  drawTile(44, (x, y) => {
    // Hinges on left edge
    if (x === 0 && (y === 3 || y === 4 || y === 11 || y === 12)) return '#6e7378';
    // Iron handle on right side
    if (x >= 11 && x <= 13 && y >= 2 && y <= 3) return '#757a80';
    if (x === 11 && y === 4) return '#595d61';
    // Outer border
    if (x === 0 || x === 15 || y === 15) return '#6e4e27';
    // Recessed decorative panels
    const inPanelX = (x >= 3 && x <= 6) || (x >= 9 && x <= 12);
    const inPanelY = (y >= 2 && y <= 6) || (y >= 9 && y <= 13);
    if (inPanelX && inPanelY) return pick(['#855e30', '#8f6736', '#7a552a'], softNoise(x, y, 45));
    return pick(['#9c723e', '#a87c45', '#b5884e', '#8f6736'], softNoise(x, y, 46));
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;

  return { texture, cols, rows };
}
