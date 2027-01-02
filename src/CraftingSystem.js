import { getItemIconUrl } from './ItemIcons.js';

export const ITEMS = {
  // Blocks (1..99)
  1: { id: 1, name: 'Grass Block', color: '#5da130', isBlock: true, category: 'blocks' },
  2: { id: 2, name: 'Dirt', color: '#8b5a2b', isBlock: true, category: 'blocks' },
  3: { id: 3, name: 'Stone', color: '#7d7d7d', isBlock: true, category: 'blocks' },
  4: { id: 4, name: 'Sand', color: '#e2cf8b', isBlock: true, category: 'blocks' },
  5: { id: 5, name: 'Oak Log', color: '#6e4726', isBlock: true, category: 'blocks' },
  6: { id: 6, name: 'Oak Leaves', color: '#3b7a2a', isBlock: true, category: 'blocks' },
  8: { id: 8, name: 'Bedrock', color: '#333333', isBlock: true, category: 'blocks' },
  9: { id: 9, name: 'Coal Ore', color: '#595959', isBlock: true, category: 'blocks' },
  10: { id: 10, name: 'Iron Ore', color: '#9e8b7e', isBlock: true, category: 'blocks' },
  11: { id: 11, name: 'Diamond Ore', color: '#58b8c9', isBlock: true, category: 'blocks' },
  12: { id: 12, name: 'Crafting Table', color: '#b57b3c', isBlock: true, category: 'blocks' },
  13: { id: 13, name: 'Furnace', color: '#6b6b6b', isBlock: true, category: 'blocks' },
  14: { id: 14, name: 'Cobblestone', color: '#757575', isBlock: true, category: 'blocks' },
  15: { id: 15, name: 'Oak Planks', color: '#c48b4b', isBlock: true, category: 'blocks' },
  16: { id: 16, name: 'Spruce Log', color: '#3d2817', isBlock: true, category: 'blocks' },
  17: { id: 17, name: 'Spruce Leaves', color: '#264d33', isBlock: true, category: 'blocks' },
  18: { id: 18, name: 'Birch Log', color: '#e6e2d8', isBlock: true, category: 'blocks' },
  19: { id: 19, name: 'Birch Leaves', color: '#5ea83c', isBlock: true, category: 'blocks' },
  20: { id: 20, name: 'Acacia Log', color: '#6e6960', isBlock: true, category: 'blocks' },
  21: { id: 21, name: 'Acacia Leaves', color: '#708c2b', isBlock: true, category: 'blocks' },
  22: { id: 22, name: 'Snowy Grass', color: '#edf5f7', isBlock: true, category: 'blocks' },
  23: { id: 23, name: 'Sandstone', color: '#dec987', isBlock: true, category: 'blocks' },
  24: { id: 24, name: 'Gravel', color: '#85817d', isBlock: true, category: 'blocks' },
  25: { id: 25, name: 'Glass', color: '#b8e2f0', isBlock: true, category: 'blocks' },
  26: { id: 26, name: 'Hay Bale', color: '#d4b53b', isBlock: true, category: 'blocks' },
  27: { id: 27, name: 'Farmland', color: '#54351b', isBlock: true, category: 'blocks' },
  28: { id: 28, name: 'Wheat Crops', color: '#d9b93b', isBlock: true, category: 'blocks' },
  29: { id: 29, name: 'Gold Ore', color: '#d9c24e', isBlock: true, category: 'blocks' },
  30: { id: 30, name: 'Spruce Planks', color: '#6b4a2b', isBlock: true, category: 'blocks' },
  31: { id: 31, name: 'Birch Planks', color: '#d6c38f', isBlock: true, category: 'blocks' },
  32: { id: 32, name: 'Acacia Planks', color: '#b8622c', isBlock: true, category: 'blocks' },
  33: { id: 33, name: 'Torch', color: '#ffbb33', isBlock: true, category: 'blocks' },
  34: { id: 34, name: 'Grass Path', color: '#a88f4c', isBlock: true, category: 'blocks' },
  35: { id: 35, name: 'Pumpkin', color: '#d67018', isBlock: true, category: 'blocks' },
  36: { id: 36, name: 'Chest', color: '#a66b29', isBlock: true, category: 'blocks' },
  41: { id: 41, name: 'Oak Door', color: '#a87c45', isBlock: true, category: 'blocks' },

  // Tools, Armor & Materials (IDs 100+)
  101: { id: 101, name: 'Oak Planks', color: '#c48b4b', isBlock: true, category: 'blocks' },
  102: { id: 102, name: 'Stick', color: '#9c6b36', isBlock: false, category: 'materials' },
  103: { id: 103, name: 'Wooden Pickaxe', color: '#b88246', isBlock: false, category: 'tools', toolType: 'pickaxe', tier: 1, speed: 2.2 },
  104: { id: 104, name: 'Stone Pickaxe', color: '#8f8f8f', isBlock: false, category: 'tools', toolType: 'pickaxe', tier: 2, speed: 3.6 },
  105: { id: 105, name: 'Iron Pickaxe', color: '#d8d8d8', isBlock: false, category: 'tools', toolType: 'pickaxe', tier: 3, speed: 5.0 },
  106: { id: 106, name: 'Wooden Axe', color: '#b88246', isBlock: false, category: 'tools', toolType: 'axe', tier: 1, speed: 2.2 },
  107: { id: 107, name: 'Stone Axe', color: '#8f8f8f', isBlock: false, category: 'tools', toolType: 'axe', tier: 2, speed: 3.6 },
  108: { id: 108, name: 'Wooden Shovel', color: '#b88246', isBlock: false, category: 'tools', toolType: 'shovel', tier: 1, speed: 2.2 },
  109: { id: 109, name: 'Stone Shovel', color: '#8f8f8f', isBlock: false, category: 'tools', toolType: 'shovel', tier: 2, speed: 3.6 },
  110: { id: 110, name: 'Iron Ingot', color: '#e2e2e2', isBlock: false, category: 'materials' },
  111: { id: 111, name: 'Diamond', color: '#4ee2ec', isBlock: false, category: 'materials' },
  112: { id: 112, name: 'Coal', color: '#262626', isBlock: false, category: 'materials' },
  113: { id: 113, name: 'Diamond Pickaxe', color: '#4ee2ec', isBlock: false, category: 'tools', toolType: 'pickaxe', tier: 4, speed: 6.5 },
  114: { id: 114, name: 'Wooden Sword', color: '#b88246', isBlock: false, category: 'tools', toolType: 'sword', tier: 1, damage: 5 },
  115: { id: 115, name: 'Stone Sword', color: '#8f8f8f', isBlock: false, category: 'tools', toolType: 'sword', tier: 2, damage: 6 },
  116: { id: 116, name: 'Iron Sword', color: '#d8d8d8', isBlock: false, category: 'tools', toolType: 'sword', tier: 3, damage: 7 },
  117: { id: 117, name: 'Diamond Sword', color: '#4ee2ec', isBlock: false, category: 'tools', toolType: 'sword', tier: 4, damage: 8 },
  118: { id: 118, name: 'Gold Ingot', color: '#f5d442', isBlock: false, category: 'materials' },
  119: { id: 119, name: 'Golden Pickaxe', color: '#f5d442', isBlock: false, category: 'tools', toolType: 'pickaxe', tier: 3, speed: 7.5 },
  120: { id: 120, name: 'Golden Sword', color: '#f5d442', isBlock: false, category: 'tools', toolType: 'sword', tier: 2, damage: 5 },
  121: { id: 121, name: 'Iron Axe', color: '#d8d8d8', isBlock: false, category: 'tools', toolType: 'axe', tier: 3, speed: 5.0 },
  122: { id: 122, name: 'Diamond Axe', color: '#4ee2ec', isBlock: false, category: 'tools', toolType: 'axe', tier: 4, speed: 6.5 },
  123: { id: 123, name: 'Iron Shovel', color: '#d8d8d8', isBlock: false, category: 'tools', toolType: 'shovel', tier: 3, speed: 5.0 },
  124: { id: 124, name: 'Diamond Shovel', color: '#4ee2ec', isBlock: false, category: 'tools', toolType: 'shovel', tier: 4, speed: 6.5 },
  125: { id: 125, name: 'Iron Helmet', color: '#dcdcdc', isBlock: false, category: 'armor', armorSlot: 0, defense: 2 },
  126: { id: 126, name: 'Iron Chestplate', color: '#dcdcdc', isBlock: false, category: 'armor', armorSlot: 1, defense: 6 },
  127: { id: 127, name: 'Iron Leggings', color: '#dcdcdc', isBlock: false, category: 'armor', armorSlot: 2, defense: 5 },
  128: { id: 128, name: 'Iron Boots', color: '#dcdcdc', isBlock: false, category: 'armor', armorSlot: 3, defense: 2 },
  129: { id: 129, name: 'Diamond Helmet', color: '#4ee2ec', isBlock: false, category: 'armor', armorSlot: 0, defense: 3 },
  130: { id: 130, name: 'Diamond Chestplate', color: '#4ee2ec', isBlock: false, category: 'armor', armorSlot: 1, defense: 8 },
  131: { id: 131, name: 'Diamond Leggings', color: '#4ee2ec', isBlock: false, category: 'armor', armorSlot: 2, defense: 6 },
  132: { id: 132, name: 'Diamond Boots', color: '#4ee2ec', isBlock: false, category: 'armor', armorSlot: 3, defense: 3 },

  // Food & Crops (IDs 200+)
  201: { id: 201, name: 'Raw Porkchop', color: '#e88b8b', isBlock: false, category: 'food', edible: true, hunger: 3, saturation: 1.8 },
  202: { id: 202, name: 'Raw Mutton', color: '#d96464', isBlock: false, category: 'food', edible: true, hunger: 2, saturation: 1.2 },
  203: { id: 203, name: 'Cooked Porkchop', color: '#b86538', isBlock: false, category: 'food', edible: true, hunger: 8, saturation: 12.8 },
  204: { id: 204, name: 'Cooked Mutton', color: '#9e4c2a', isBlock: false, category: 'food', edible: true, hunger: 6, saturation: 9.6 },
  205: { id: 205, name: 'Wheat', color: '#deb841', isBlock: false, category: 'materials' },
  206: { id: 206, name: 'Bread', color: '#c48f45', isBlock: false, category: 'food', edible: true, hunger: 5, saturation: 6.0 },
  207: { id: 207, name: 'Apple', color: '#d92626', isBlock: false, category: 'food', edible: true, hunger: 4, saturation: 2.4 },
  208: { id: 208, name: 'Raw Beef', color: '#cc4444', isBlock: false, category: 'food', edible: true, hunger: 3, saturation: 1.8 },
  209: { id: 209, name: 'Steak', color: '#823b20', isBlock: false, category: 'food', edible: true, hunger: 8, saturation: 12.8 }
};

function matchesToken(cellId, token) {
  if (token === 0) return cellId === 0;
  if (token === 'PLANK') return cellId === 15 || cellId === 101 || cellId === 30 || cellId === 31 || cellId === 32;
  if (token === 'COBBLE') return cellId === 14 || cellId === 3;
  if (token === 'COAL') return cellId === 112 || cellId === 9;
  return cellId === token;
}

// Classic Minecraft shaped & shapeless grid recipes
export const GRID_RECIPES = [
  // Shapeless wood logs -> 4 matching planks
  { shapeless: true, ingredients: [5], outputId: 15, outputCount: 4 },
  { shapeless: true, ingredients: [16], outputId: 30, outputCount: 4 },
  { shapeless: true, ingredients: [18], outputId: 31, outputCount: 4 },
  { shapeless: true, ingredients: [20], outputId: 32, outputCount: 4 },
  { shapeless: true, ingredients: [26], outputId: 205, outputCount: 9 }, // Hay Bale -> 9 Wheat

  // Sticks, Crafting Table, Furnace, Chest, Torches, Sandstone, Hay Bale, Bread
  { pattern: [['PLANK'], ['PLANK']], outputId: 102, outputCount: 4 },
  { pattern: [['PLANK', 'PLANK'], ['PLANK', 'PLANK']], outputId: 12, outputCount: 1 },
  { pattern: [['COBBLE', 'COBBLE', 'COBBLE'], ['COBBLE', 0, 'COBBLE'], ['COBBLE', 'COBBLE', 'COBBLE']], outputId: 13, outputCount: 1 },
  { pattern: [['PLANK', 'PLANK', 'PLANK'], ['PLANK', 0, 'PLANK'], ['PLANK', 'PLANK', 'PLANK']], outputId: 36, outputCount: 1 },
  { pattern: [['PLANK', 'PLANK'], ['PLANK', 'PLANK'], ['PLANK', 'PLANK']], outputId: 41, outputCount: 3 },
  { pattern: [['COAL'], [102]], outputId: 33, outputCount: 4 },
  { pattern: [[4, 4], [4, 4]], outputId: 23, outputCount: 1 },
  { pattern: [[205, 205, 205]], outputId: 206, outputCount: 1 },
  { pattern: [[205, 205, 205], [205, 205, 205], [205, 205, 205]], outputId: 26, outputCount: 1 },

  // Pickaxes
  { pattern: [['PLANK', 'PLANK', 'PLANK'], [0, 102, 0], [0, 102, 0]], outputId: 103, outputCount: 1 },
  { pattern: [['COBBLE', 'COBBLE', 'COBBLE'], [0, 102, 0], [0, 102, 0]], outputId: 104, outputCount: 1 },
  { pattern: [[110, 110, 110], [0, 102, 0], [0, 102, 0]], outputId: 105, outputCount: 1 },
  { pattern: [[118, 118, 118], [0, 102, 0], [0, 102, 0]], outputId: 119, outputCount: 1 },
  { pattern: [[111, 111, 111], [0, 102, 0], [0, 102, 0]], outputId: 113, outputCount: 1 },

  // Axes (both orientations)
  { pattern: [['PLANK', 'PLANK'], ['PLANK', 102], [0, 102]], outputId: 106, outputCount: 1 },
  { pattern: [['PLANK', 'PLANK'], [102, 'PLANK'], [102, 0]], outputId: 106, outputCount: 1 },
  { pattern: [['COBBLE', 'COBBLE'], ['COBBLE', 102], [0, 102]], outputId: 107, outputCount: 1 },
  { pattern: [['COBBLE', 'COBBLE'], [102, 'COBBLE'], [102, 0]], outputId: 107, outputCount: 1 },
  { pattern: [[110, 110], [110, 102], [0, 102]], outputId: 121, outputCount: 1 },
  { pattern: [[110, 110], [102, 110], [102, 0]], outputId: 121, outputCount: 1 },
  { pattern: [[111, 111], [111, 102], [0, 102]], outputId: 122, outputCount: 1 },
  { pattern: [[111, 111], [102, 111], [102, 0]], outputId: 122, outputCount: 1 },

  // Shovels
  { pattern: [['PLANK'], [102], [102]], outputId: 108, outputCount: 1 },
  { pattern: [['COBBLE'], [102], [102]], outputId: 109, outputCount: 1 },
  { pattern: [[110], [102], [102]], outputId: 123, outputCount: 1 },
  { pattern: [[111], [102], [102]], outputId: 124, outputCount: 1 },

  // Swords
  { pattern: [['PLANK'], ['PLANK'], [102]], outputId: 114, outputCount: 1 },
  { pattern: [['COBBLE'], ['COBBLE'], [102]], outputId: 115, outputCount: 1 },
  { pattern: [[110], [110], [102]], outputId: 116, outputCount: 1 },
  { pattern: [[118], [118], [102]], outputId: 120, outputCount: 1 },
  { pattern: [[111], [111], [102]], outputId: 117, outputCount: 1 },

  // Iron Armor
  { pattern: [[110, 110, 110], [110, 0, 110]], outputId: 125, outputCount: 1 },
  { pattern: [[110, 0, 110], [110, 110, 110], [110, 110, 110]], outputId: 126, outputCount: 1 },
  { pattern: [[110, 110, 110], [110, 0, 110], [110, 0, 110]], outputId: 127, outputCount: 1 },
  { pattern: [[110, 0, 110], [110, 0, 110]], outputId: 128, outputCount: 1 },

  // Diamond Armor
  { pattern: [[111, 111, 111], [111, 0, 111]], outputId: 129, outputCount: 1 },
  { pattern: [[111, 0, 111], [111, 111, 111], [111, 111, 111]], outputId: 130, outputCount: 1 },
  { pattern: [[111, 111, 111], [111, 0, 111], [111, 0, 111]], outputId: 131, outputCount: 1 },
  { pattern: [[111, 0, 111], [111, 0, 111]], outputId: 132, outputCount: 1 }
];

export function matchGridRecipe(slots, size) {
  const nonEmpty = [];
  let minR = size, maxR = -1, minC = size, maxC = -1;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const s = slots[r * size + c];
      if (s && s.id > 0 && s.count > 0) {
        nonEmpty.push(s.id);
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (c < minC) minC = c;
        if (c > maxC) maxC = c;
      }
    }
  }
  if (nonEmpty.length === 0) return null;

  const h = maxR - minR + 1;
  const w = maxC - minC + 1;

  for (const recipe of GRID_RECIPES) {
    if (recipe.shapeless) {
      if (nonEmpty.length !== recipe.ingredients.length) continue;
      const a = [...nonEmpty].sort((x, y) => x - y);
      const b = [...recipe.ingredients].sort((x, y) => x - y);
      if (a.every((v, i) => v === b[i])) {
        return { outputId: recipe.outputId, outputCount: recipe.outputCount };
      }
    } else {
      const pat = recipe.pattern;
      if (pat.length !== h || pat[0].length !== w) continue;
      let match = true;
      for (let r = 0; r < h && match; r++) {
        for (let c = 0; c < w; c++) {
          const s = slots[(minR + r) * size + (minC + c)];
          const cellId = s && s.count > 0 ? s.id : 0;
          if (!matchesToken(cellId, pat[r][c])) {
            match = false;
            break;
          }
        }
      }
      if (match) return { outputId: recipe.outputId, outputCount: recipe.outputCount };
    }
  }
  return null;
}

function emptySlot() {
  return { id: 0, name: 'Empty', color: 'transparent', count: 0 };
}

function setSlotData(slot, id, count) {
  if (!id || count <= 0) {
    slot.id = 0;
    slot.name = 'Empty';
    slot.color = 'transparent';
    slot.count = 0;
  } else {
    const info = ITEMS[id] || { name: `Item #${id}`, color: '#888' };
    slot.id = id;
    slot.name = info.name;
    slot.color = info.color;
    slot.count = count;
  }
}

function createStevePreviewSVG() {
  return `
    <svg width="64" height="112" viewBox="0 0 16 28" shape-rendering="crispEdges">
      <!-- Head -->
      <rect x="4" y="1" width="8" height="8" fill="#c6865c"/>
      <rect x="4" y="1" width="8" height="2" fill="#4a2e19"/>
      <rect x="4" y="3" width="1" height="1" fill="#4a2e19"/>
      <rect x="11" y="3" width="1" height="1" fill="#4a2e19"/>
      <!-- Eyes -->
      <rect x="5" y="5" width="1" height="1" fill="#ffffff"/>
      <rect x="6" y="5" width="1" height="1" fill="#3b2f8f"/>
      <rect x="9" y="5" width="1" height="1" fill="#3b2f8f"/>
      <rect x="10" y="5" width="1" height="1" fill="#ffffff"/>
      <!-- Nose & Beard -->
      <rect x="7" y="6" width="2" height="1" fill="#9c623e"/>
      <rect x="6" y="7" width="4" height="2" fill="#6b3e26"/>
      <rect x="7" y="7" width="2" height="1" fill="#b87650"/>
      <!-- Torso (Cyan Shirt) -->
      <rect x="4" y="9" width="8" height="9" fill="#00a8a8"/>
      <rect x="5" y="10" width="6" height="7" fill="#009292"/>
      <!-- Arms -->
      <rect x="1" y="9" width="3" height="3" fill="#00a8a8"/>
      <rect x="12" y="9" width="3" height="3" fill="#00a8a8"/>
      <rect x="1" y="12" width="3" height="6" fill="#c6865c"/>
      <rect x="12" y="12" width="3" height="6" fill="#c6865c"/>
      <!-- Legs (Blue Pants) -->
      <rect x="4" y="18" width="4" height="8" fill="#3b369c"/>
      <rect x="8" y="18" width="4" height="8" fill="#2e2a7d"/>
      <!-- Shoes -->
      <rect x="4" y="26" width="4" height="2" fill="#555555"/>
      <rect x="8" y="26" width="4" height="2" fill="#444444"/>
    </svg>
  `;
}

// Shared classic Minecraft GUI stylesheet (used by both CraftingUI and FurnaceUI)
let mcGuiStylesInjected = false;
export function ensureMinecraftGuiStyles() {
  if (mcGuiStylesInjected) return;
  mcGuiStylesInjected = true;
  const style = document.createElement('style');
  style.textContent = `
    .mc-gui-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.58);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 1800;
      font-family: monospace;
      user-select: none;
    }
    .mc-gui-backdrop.open { display: flex; }

    .mc-gui-window {
      background: #c6c6c6;
      border: 2px solid #000000;
      border-radius: 3px;
      box-shadow:
        inset 3px 3px 0 #ffffff,
        inset -3px -3px 0 #555555,
        0 10px 30px rgba(0, 0, 0, 0.75);
      padding: 14px 16px 14px 16px;
      color: #404040;
      display: flex;
      flex-direction: column;
      gap: 10px;
      image-rendering: pixelated;
    }

    .mc-gui-label {
      font-size: 14px;
      font-weight: bold;
      color: #404040;
      margin: 0;
      letter-spacing: 0.3px;
    }

    .mc-gui-slot {
      position: relative;
      width: 36px;
      height: 36px;
      background: #8b8b8b;
      border-top: 2px solid #373737;
      border-left: 2px solid #373737;
      border-right: 2px solid #ffffff;
      border-bottom: 2px solid #ffffff;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .mc-gui-slot:hover {
      background: #a6a6a6;
    }
    .mc-gui-slot.output-big {
      width: 44px;
      height: 44px;
    }
    .mc-gui-slot img {
      width: 30px;
      height: 30px;
      image-rendering: pixelated;
      pointer-events: none;
    }
    .mc-gui-slot-count {
      position: absolute;
      bottom: 1px;
      right: 2px;
      font-size: 12px;
      font-weight: bold;
      color: #ffffff;
      text-shadow: 2px 2px 0 #3f3f3f;
      pointer-events: none;
      line-height: 1;
    }
    .mc-gui-slot-placeholder {
      width: 22px;
      height: 22px;
      opacity: 0.42;
      pointer-events: none;
    }

    .mc-gui-grid-9 {
      display: grid;
      grid-template-columns: repeat(9, 36px);
      gap: 0px;
    }
    .mc-gui-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, 36px);
      gap: 0px;
    }
    .mc-gui-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 36px);
      gap: 0px;
    }

    .mc-inv-top {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
    .mc-inv-armor {
      display: flex;
      flex-direction: column;
      gap: 0px;
    }
    .mc-inv-player-box {
      width: 96px;
      height: 144px;
      background: #000000;
      border-top: 2px solid #373737;
      border-left: 2px solid #373737;
      border-right: 2px solid #ffffff;
      border-bottom: 2px solid #ffffff;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mc-inv-right {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 144px;
      flex: 1;
      padding-left: 4px;
    }
    .mc-inv-craft-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 4px;
    }
    .mc-table-top {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 4px 0 6px;
    }
    .mc-table-craft-row {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .mc-inv-section {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .mc-hotbar-gap {
      height: 6px;
    }

    .mc-gui-footer-hint {
      font-size: 11px;
      color: #555555;
      text-align: center;
      margin-top: -2px;
    }

    .mc-cursor-stack {
      position: fixed;
      pointer-events: none;
      z-index: 2500;
      display: none;
      width: 34px;
      height: 34px;
      transform: translate(-50%, -50%);
    }
    .mc-cursor-stack img {
      width: 32px;
      height: 32px;
      image-rendering: pixelated;
    }
    .mc-cursor-stack .mc-gui-slot-count {
      bottom: 0px;
      right: 1px;
    }

    .mc-gui-tooltip {
      position: fixed;
      pointer-events: none;
      z-index: 2600;
      display: none;
      background: rgba(16, 0, 16, 0.94);
      border: 2px solid #28007f;
      box-shadow: 0 0 0 2px #100010;
      color: #ffffff;
      font-family: monospace;
      font-size: 13px;
      padding: 3px 7px;
      white-space: nowrap;
    }
  `;
  document.head.appendChild(style);
}

// Shared floating cursor & tooltip DOM nodes
let sharedCursorEl = null;
let sharedTooltipEl = null;

export function getSharedCursorAndTooltip() {
  if (!sharedCursorEl) {
    sharedCursorEl = document.createElement('div');
    sharedCursorEl.className = 'mc-cursor-stack';
    document.body.appendChild(sharedCursorEl);

    sharedTooltipEl = document.createElement('div');
    sharedTooltipEl.className = 'mc-gui-tooltip';
    document.body.appendChild(sharedTooltipEl);

    window.addEventListener('mousemove', (e) => {
      sharedCursorEl.style.left = `${e.clientX}px`;
      sharedCursorEl.style.top = `${e.clientY}px`;
      sharedTooltipEl.style.left = `${e.clientX + 14}px`;
      sharedTooltipEl.style.top = `${e.clientY - 26}px`;
    });
  }
  return { cursorEl: sharedCursorEl, tooltipEl: sharedTooltipEl };
}

export function renderSlotVisual(el, slot, placeholderSvg = '') {
  el.innerHTML = '';
  if (slot && slot.id > 0 && slot.count > 0) {
    const img = document.createElement('img');
    img.src = getItemIconUrl(slot.id);
    img.alt = slot.name || '';
    img.draggable = false;
    el.appendChild(img);
    if (slot.count > 1) {
      const cnt = document.createElement('span');
      cnt.className = 'mc-gui-slot-count';
      cnt.textContent = slot.count;
      el.appendChild(cnt);
    }
  } else if (placeholderSvg) {
    el.innerHTML = placeholderSvg;
  }
}

export function renderCursorVisual(cursorEl, cursor) {
  if (cursor && cursor.id > 0 && cursor.count > 0) {
    cursorEl.style.display = 'block';
    cursorEl.innerHTML = '';
    const img = document.createElement('img');
    img.src = getItemIconUrl(cursor.id);
    img.draggable = false;
    cursorEl.appendChild(img);
    if (cursor.count > 1) {
      const cnt = document.createElement('span');
      cnt.className = 'mc-gui-slot-count';
      cnt.textContent = cursor.count;
      cursorEl.appendChild(cnt);
    }
  } else {
    cursorEl.style.display = 'none';
  }
}

export function handleStandardSlotInteraction(slot, cursor, isRightClick) {
  if (!isRightClick) {
    // Left click: pick up, place all, stack, or swap
    if (cursor.id === 0 || cursor.count === 0) {
      if (slot.id > 0 && slot.count > 0) {
        setSlotData(cursor, slot.id, slot.count);
        setSlotData(slot, 0, 0);
      }
    } else if (slot.id === 0 || slot.count === 0) {
      setSlotData(slot, cursor.id, cursor.count);
      setSlotData(cursor, 0, 0);
    } else if (slot.id === cursor.id && slot.count < 64) {
      const move = Math.min(64 - slot.count, cursor.count);
      slot.count += move;
      cursor.count -= move;
      if (cursor.count <= 0) setSlotData(cursor, 0, 0);
    } else {
      const tmpId = slot.id;
      const tmpCount = slot.count;
      setSlotData(slot, cursor.id, cursor.count);
      setSlotData(cursor, tmpId, tmpCount);
    }
  } else {
    // Right click (or F key on Chromebook): split half or place 1
    if (cursor.id === 0 || cursor.count === 0) {
      if (slot.id > 0 && slot.count > 0) {
        const half = Math.ceil(slot.count / 2);
        setSlotData(cursor, slot.id, half);
        slot.count -= half;
        if (slot.count <= 0) setSlotData(slot, 0, 0);
      }
    } else if (slot.id === 0 || slot.count === 0) {
      setSlotData(slot, cursor.id, 1);
      cursor.count -= 1;
      if (cursor.count <= 0) setSlotData(cursor, 0, 0);
    } else if (slot.id === cursor.id && slot.count < 64) {
      slot.count += 1;
      cursor.count -= 1;
      if (cursor.count <= 0) setSlotData(cursor, 0, 0);
    }
  }
}

export function quickMoveSlot(slot, targetArrays) {
  if (!slot || slot.id <= 0 || slot.count <= 0) return;
  // Pass 1: stack into matching slots
  for (const arr of targetArrays) {
    for (const dst of arr) {
      if (slot.count <= 0) break;
      if (dst.id === slot.id && dst.count < 64) {
        const move = Math.min(64 - dst.count, slot.count);
        dst.count += move;
        slot.count -= move;
      }
    }
  }
  // Pass 2: empty slots
  for (const arr of targetArrays) {
    for (const dst of arr) {
      if (slot.count <= 0) break;
      if (dst.id === 0 || dst.count === 0) {
        setSlotData(dst, slot.id, slot.count);
        slot.count = 0;
      }
    }
  }
  if (slot.count <= 0) setSlotData(slot, 0, 0);
}

const ARMOR_ICONS = [
  '<svg class="mc-gui-slot-placeholder" viewBox="0 0 16 16"><path d="M4 3h8v2h1v6h-2V7H5v4H3V5h1V3z" fill="#444"/></svg>',
  '<svg class="mc-gui-slot-placeholder" viewBox="0 0 16 16"><path d="M2 3h4v2h4V3h4v5h-2v6H4V8H2V3z" fill="#444"/></svg>',
  '<svg class="mc-gui-slot-placeholder" viewBox="0 0 16 16"><path d="M3 2h10v5h-1v7H9V8H7v6H4V7H3V2z" fill="#444"/></svg>',
  '<svg class="mc-gui-slot-placeholder" viewBox="0 0 16 16"><path d="M3 4h3v6h1v3H2v-3h1V4zm7 0h3v6h1v3H9v-3h1V4z" fill="#444"/></svg>'
];

const ARROW_SVG = `<svg width="26" height="20" viewBox="0 0 26 20"><path d="M0 7h15V2l11 8-11 8v-5H0V7z" fill="#8b8b8b"/></svg>`;

export class CraftingUI {
  constructor(ui, callbacks = {}) {
    this.ui = ui;
    this.callbacks = callbacks;
    this.isOpen = false;
    this.tableMode = false;
    this.grid = Array.from({ length: 9 }, () => emptySlot());
    this.cursor = emptySlot();
    this.hoveredSlotAction = null;

    ensureMinecraftGuiStyles();
    const { cursorEl, tooltipEl } = getSharedCursorAndTooltip();
    this.cursorEl = cursorEl;
    this.tooltipEl = tooltipEl;

    this.injectUI();
    this.setupListeners();
  }

  injectUI() {
    this.backdrop = document.createElement('div');
    this.backdrop.className = 'mc-gui-backdrop';
    this.backdrop.innerHTML = `<div class="mc-gui-window" id="mcCraftWindow"></div>`;
    document.body.appendChild(this.backdrop);

    this.windowEl = this.backdrop.querySelector('#mcCraftWindow');
    this.backdrop.addEventListener('contextmenu', (e) => e.preventDefault());
    this.backdrop.addEventListener('mousedown', (e) => {
      if (e.target === this.backdrop) this.close();
    });
  }

  getGridSize() {
    return this.tableMode ? 3 : 2;
  }

  getActiveGridSlots() {
    const size = this.getGridSize();
    return this.grid.slice(0, size * size);
  }

  getMatchedRecipe() {
    return matchGridRecipe(this.getActiveGridSlots(), this.getGridSize());
  }

  consumeOneCraft() {
    const size = this.getGridSize();
    for (let i = 0; i < size * size; i++) {
      const s = this.grid[i];
      if (s.id > 0 && s.count > 0) {
        s.count--;
        if (s.count <= 0) setSlotData(s, 0, 0);
      }
    }
  }

  handleOutputClick(shiftKey) {
    const match = this.getMatchedRecipe();
    if (!match) return;

    if (shiftKey) {
      let craftedAny = false;
      for (let guard = 0; guard < 64; guard++) {
        const cur = this.getMatchedRecipe();
        if (!cur || cur.outputId !== match.outputId) break;
        const added = this.ui.addBlockToInventory(cur.outputId, cur.outputCount);
        if (added < cur.outputCount) break;
        this.consumeOneCraft();
        craftedAny = true;
      }
      if (craftedAny) this.callbacks.onCraftSuccess?.();
    } else {
      if (this.cursor.id === 0 || this.cursor.count === 0) {
        setSlotData(this.cursor, match.outputId, match.outputCount);
        this.consumeOneCraft();
        this.callbacks.onCraftSuccess?.();
      } else if (this.cursor.id === match.outputId && this.cursor.count + match.outputCount <= 64) {
        this.cursor.count += match.outputCount;
        this.consumeOneCraft();
        this.callbacks.onCraftSuccess?.();
      }
    }
    this.ui.renderHotbar();
    this.render();
  }

  bindSlotEvents(el, slot, onInteract, getTooltipName) {
    el.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isRight = e.button === 2;
      onInteract(isRight, e.shiftKey);
      this.ui.renderHotbar();
      this.render();
    });

    el.addEventListener('mouseenter', () => {
      this.hoveredSlotAction = () => {
        onInteract(true, false);
        this.ui.renderHotbar();
        this.render();
      };
      const name = getTooltipName ? getTooltipName() : (slot && slot.id > 0 && slot.count > 0 ? slot.name : '');
      if (name) {
        this.tooltipEl.textContent = name;
        this.tooltipEl.style.display = 'block';
      } else {
        this.tooltipEl.style.display = 'none';
      }
    });

    el.addEventListener('mouseleave', () => {
      this.hoveredSlotAction = null;
      this.tooltipEl.style.display = 'none';
    });
  }

  buildInventoryRows() {
    const wrap = document.createElement('div');
    wrap.className = 'mc-inv-section';

    if (this.tableMode) {
      const lbl = document.createElement('div');
      lbl.className = 'mc-gui-label';
      lbl.textContent = 'Inventory';
      wrap.appendChild(lbl);
    }

    // 3x9 Main Inventory
    const invGrid = document.createElement('div');
    invGrid.className = 'mc-gui-grid-9';
    for (let i = 0; i < 27; i++) {
      const slot = this.ui.inventory[i];
      const el = document.createElement('div');
      el.className = 'mc-gui-slot';
      renderSlotVisual(el, slot);
      this.bindSlotEvents(el, slot, (isRight, isShift) => {
        if (isShift && !isRight) {
          quickMoveSlot(slot, [this.ui.hotbar]);
        } else {
          handleStandardSlotInteraction(slot, this.cursor, isRight);
        }
      });
      invGrid.appendChild(el);
    }
    wrap.appendChild(invGrid);

    const gap = document.createElement('div');
    gap.className = 'mc-hotbar-gap';
    wrap.appendChild(gap);

    // 1x9 Hotbar
    const hotGrid = document.createElement('div');
    hotGrid.className = 'mc-gui-grid-9';
    for (let i = 0; i < 9; i++) {
      const slot = this.ui.hotbar[i];
      const el = document.createElement('div');
      el.className = 'mc-gui-slot';
      renderSlotVisual(el, slot);
      this.bindSlotEvents(el, slot, (isRight, isShift) => {
        if (isShift && !isRight) {
          quickMoveSlot(slot, [this.ui.inventory]);
        } else {
          handleStandardSlotInteraction(slot, this.cursor, isRight);
        }
      });
      hotGrid.appendChild(el);
    }
    wrap.appendChild(hotGrid);

    return wrap;
  }

  render() {
    this.windowEl.innerHTML = '';
    this.hoveredSlotAction = null;
    this.tooltipEl.style.display = 'none';

    const match = this.getMatchedRecipe();
    const outSlotPreview = match ? { id: match.outputId, name: ITEMS[match.outputId]?.name || '', count: match.outputCount } : emptySlot();

    if (!this.tableMode) {
      // Classic Survival Inventory (Armor + Steve + 2x2 Crafting)
      const top = document.createElement('div');
      top.className = 'mc-inv-top';

      // Armor column
      const armorCol = document.createElement('div');
      armorCol.className = 'mc-inv-armor';
      for (let i = 0; i < 4; i++) {
        const aSlot = this.ui.armor[i];
        const el = document.createElement('div');
        el.className = 'mc-gui-slot';
        renderSlotVisual(el, aSlot, ARMOR_ICONS[i]);
        this.bindSlotEvents(el, aSlot, (isRight) => handleStandardSlotInteraction(aSlot, this.cursor, isRight));
        armorCol.appendChild(el);
      }
      top.appendChild(armorCol);

      // Black Steve Preview Box
      const playerBox = document.createElement('div');
      playerBox.className = 'mc-inv-player-box';
      playerBox.innerHTML = createStevePreviewSVG();
      top.appendChild(playerBox);

      // Right side: Crafting 2x2 -> Arrow -> Output
      const right = document.createElement('div');
      right.className = 'mc-inv-right';

      const craftBox = document.createElement('div');
      const lbl = document.createElement('div');
      lbl.className = 'mc-gui-label';
      lbl.textContent = 'Crafting';
      craftBox.appendChild(lbl);

      const craftRow = document.createElement('div');
      craftRow.className = 'mc-inv-craft-row';

      const grid2 = document.createElement('div');
      grid2.className = 'mc-gui-grid-2';
      for (let i = 0; i < 4; i++) {
        const slot = this.grid[i];
        const el = document.createElement('div');
        el.className = 'mc-gui-slot';
        renderSlotVisual(el, slot);
        this.bindSlotEvents(el, slot, (isRight, isShift) => {
          if (isShift && !isRight) {
            quickMoveSlot(slot, [this.ui.hotbar, this.ui.inventory]);
          } else {
            handleStandardSlotInteraction(slot, this.cursor, isRight);
          }
        });
        grid2.appendChild(el);
      }
      craftRow.appendChild(grid2);

      const arrow = document.createElement('div');
      arrow.innerHTML = ARROW_SVG;
      craftRow.appendChild(arrow);

      const outEl = document.createElement('div');
      outEl.className = 'mc-gui-slot';
      renderSlotVisual(outEl, outSlotPreview);
      this.bindSlotEvents(outEl, outSlotPreview, (_isRight, isShift) => this.handleOutputClick(isShift), () => outSlotPreview.id ? outSlotPreview.name : '');
      craftRow.appendChild(outEl);

      craftBox.appendChild(craftRow);
      right.appendChild(craftBox);
      top.appendChild(right);
      this.windowEl.appendChild(top);
    } else {
      // Classic 3x3 Crafting Table
      const top = document.createElement('div');
      top.className = 'mc-table-top';

      const lbl = document.createElement('div');
      lbl.className = 'mc-gui-label';
      lbl.style.alignSelf = 'flex-start';
      lbl.textContent = 'Crafting';
      top.appendChild(lbl);

      const craftRow = document.createElement('div');
      craftRow.className = 'mc-table-craft-row';

      const grid3 = document.createElement('div');
      grid3.className = 'mc-gui-grid-3';
      for (let i = 0; i < 9; i++) {
        const slot = this.grid[i];
        const el = document.createElement('div');
        el.className = 'mc-gui-slot';
        renderSlotVisual(el, slot);
        this.bindSlotEvents(el, slot, (isRight, isShift) => {
          if (isShift && !isRight) {
            quickMoveSlot(slot, [this.ui.hotbar, this.ui.inventory]);
          } else {
            handleStandardSlotInteraction(slot, this.cursor, isRight);
          }
        });
        grid3.appendChild(el);
      }
      craftRow.appendChild(grid3);

      const arrow = document.createElement('div');
      arrow.innerHTML = ARROW_SVG;
      craftRow.appendChild(arrow);

      const outEl = document.createElement('div');
      outEl.className = 'mc-gui-slot output-big';
      renderSlotVisual(outEl, outSlotPreview);
      this.bindSlotEvents(outEl, outSlotPreview, (_isRight, isShift) => this.handleOutputClick(isShift), () => outSlotPreview.id ? outSlotPreview.name : '');
      craftRow.appendChild(outEl);

      top.appendChild(craftRow);
      this.windowEl.appendChild(top);
    }

    this.windowEl.appendChild(this.buildInventoryRows());

    const hint = document.createElement('div');
    hint.className = 'mc-gui-footer-hint';
    hint.textContent = 'Click: Pick/Place | [F] or Right-Click on slot: Split / Place 1 | Shift+Click: Quick Move | [E]: Close';
    this.windowEl.appendChild(hint);

    renderCursorVisual(this.cursorEl, this.cursor);
  }

  returnGridAndCursorToInventory() {
    if (this.cursor.id > 0 && this.cursor.count > 0) {
      this.ui.addBlockToInventory(this.cursor.id, this.cursor.count);
      setSlotData(this.cursor, 0, 0);
    }
    for (const s of this.grid) {
      if (s.id > 0 && s.count > 0) {
        this.ui.addBlockToInventory(s.id, s.count);
        setSlotData(s, 0, 0);
      }
    }
    this.ui.renderHotbar();
  }

  open(useTable = false) {
    if (this.callbacks.isBlocked?.()) return;
    this.tableMode = Boolean(useTable);
    this.isOpen = true;
    this.backdrop.classList.add('open');
    this.render();
    if (document.pointerLockElement) document.exitPointerLock();
    this.callbacks.onStateChange?.(true);
  }

  close() {
    if (!this.isOpen) return;
    this.returnGridAndCursorToInventory();
    this.isOpen = false;
    this.tableMode = false;
    this.backdrop.classList.remove('open');
    this.cursorEl.style.display = 'none';
    this.tooltipEl.style.display = 'none';
    this.hoveredSlotAction = null;
    this.callbacks.onStateChange?.(false);
  }

  setupListeners() {
    window.addEventListener('keydown', (e) => {
      if (this.isOpen) {
        if (e.key === 'Escape' || e.code === 'KeyE') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.close();
        } else if (e.code === 'KeyF' && !e.repeat && this.hoveredSlotAction) {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.hoveredSlotAction();
        }
        return;
      }

      if (!this.callbacks.isBlocked?.() && e.code === 'KeyE') {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.open(false);
      }
    }, true);
  }
}
