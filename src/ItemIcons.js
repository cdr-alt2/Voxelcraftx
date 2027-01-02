// Procedural 16x16 crisp Minecraft-style pixel-art item & block icons (cached as data URLs)
const iconCache = new Map();

function drawPixels(rows, palette) {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  for (let y = 0; y < rows.length && y < 16; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length && x < 16; x++) {
      const ch = row[x];
      const color = palette[ch];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  return canvas.toDataURL();
}

function drawBlockCube(top, left, right, detailFn) {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = left;
  ctx.fillRect(2, 2, 12, 12);
  ctx.fillStyle = top;
  ctx.fillRect(2, 2, 12, 4);
  ctx.fillStyle = right;
  ctx.fillRect(10, 6, 4, 8);
  if (detailFn) detailFn(ctx);
  ctx.strokeStyle = 'rgba(0,0,0,0.55)';
  ctx.lineWidth = 1;
  ctx.strokeRect(2.5, 2.5, 11, 11);
  return canvas.toDataURL();
}

function makeToolIcon(type, headColor, headDark, headLight) {
  const P = {
    '.': null,
    'S': '#6b4423',
    's': '#8c5a2b',
    'H': headColor,
    'D': headDark,
    'L': headLight
  };

  if (type === 'pickaxe') {
    return drawPixels([
      '................',
      '.....LLLLLL.....',
      '...LLHHHHHHDD...',
      '..LHHDDDDDDHH...',
      '..HD......sHD...',
      '.........sS.D...',
      '........sS......',
      '.......sS.......',
      '......sS........',
      '.....sS.........',
      '....sS..........',
      '...sS...........',
      '..sS............',
      '..S.............',
      '................',
      '................'
    ], P);
  }
  if (type === 'axe') {
    return drawPixels([
      '................',
      '......LLLL......',
      '.....LHHHHD.....',
      '....LHHHHHHD....',
      '....LHHHDDsH....',
      '.....DDD.sS.....',
      '........sS......',
      '.......sS.......',
      '......sS........',
      '.....sS.........',
      '....sS..........',
      '...sS...........',
      '..sS............',
      '..S.............',
      '................',
      '................'
    ], P);
  }
  if (type === 'shovel') {
    return drawPixels([
      '................',
      '..........LLL...',
      '.........LHHHD..',
      '.........LHHHD..',
      '.........sHHH...',
      '........sSDD....',
      '.......sS.......',
      '......sS........',
      '.....sS.........',
      '....sS..........',
      '...sS...........',
      '..sS............',
      '..S.............',
      '................',
      '................',
      '................'
    ], P);
  }
  // sword
  return drawPixels([
    '................',
    '............LL..',
    '...........LHD..',
    '..........LHD...',
    '.........LHD....',
    '........LHD.....',
    '.......LHD......',
    '...D..LHD.......',
    '....DLHD........',
    '.....DD.........',
    '....sS.D........',
    '...sS...D.......',
    '..sS............',
    '..S.............',
    '................',
    '................'
  ], P);
}

export function getItemIconUrl(itemId) {
  if (!itemId) return '';
  if (iconCache.has(itemId)) return iconCache.get(itemId);

  let url = '';
  switch (itemId) {
    case 1: // Grass
      url = drawBlockCube('#5cb846', '#865934', '#6b4527', (ctx) => {
        ctx.fillStyle = '#4da33b';
        ctx.fillRect(2, 5, 12, 2);
      });
      break;
    case 2: // Dirt
      url = drawBlockCube('#865934', '#754c2b', '#634124', (ctx) => {
        ctx.fillStyle = '#57361c';
        ctx.fillRect(4, 5, 2, 2);
        ctx.fillRect(9, 9, 2, 2);
      });
      break;
    case 3: // Stone
      url = drawBlockCube('#8f8f8f', '#787878', '#636363', (ctx) => {
        ctx.fillStyle = '#555555';
        ctx.fillRect(4, 6, 4, 1);
        ctx.fillRect(7, 10, 5, 1);
      });
      break;
    case 4: // Sand
      url = drawBlockCube('#f2dfa4', '#e6d08e', '#d6be7a');
      break;
    case 5: // Oak Log
      url = drawBlockCube('#b88c56', '#6b4423', '#523217', (ctx) => {
        ctx.fillStyle = '#472c15';
        ctx.fillRect(5, 6, 1, 8);
        ctx.fillRect(9, 6, 1, 8);
      });
      break;
    case 6: // Oak Leaves
      url = drawPixels([
        '................',
        '..G.gG.Gg.G.g...',
        '.gG.GGg.GG.gG...',
        '..GG.gGG.gGG....',
        '.G.gGG.GG.g.G...',
        '.GG.G.gG.GGG....',
        '..gGG.GGg.GG....',
        '.GG.gGG.GG.gG...',
        '..GG.G.gGG.G....',
        '.g.GG.GG.gGG....',
        '.GG.gGG.GG.g....',
        '..gGG.gGG.GG....',
        '..G.gG.GG.g.....',
        '...g.G..g.......',
        '................',
        '................'
      ], { '.': null, G: '#2f7d24', g: '#49a637' });
      break;
    case 8: // Bedrock
      url = drawBlockCube('#4a4a4a', '#2e2e2e', '#1a1a1a', (ctx) => {
        ctx.fillStyle = '#111';
        ctx.fillRect(4, 5, 3, 2);
        ctx.fillRect(8, 9, 3, 3);
      });
      break;
    case 9: // Coal Ore
      url = drawBlockCube('#858585', '#787878', '#636363', (ctx) => {
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(4, 5, 3, 2);
        ctx.fillRect(9, 8, 3, 3);
        ctx.fillRect(5, 10, 2, 2);
      });
      break;
    case 10: // Iron Ore
      url = drawBlockCube('#858585', '#787878', '#636363', (ctx) => {
        ctx.fillStyle = '#d8af93';
        ctx.fillRect(4, 5, 3, 2);
        ctx.fillRect(9, 8, 3, 2);
        ctx.fillRect(5, 10, 3, 2);
      });
      break;
    case 11: // Diamond Ore
      url = drawBlockCube('#858585', '#787878', '#636363', (ctx) => {
        ctx.fillStyle = '#4ee2ec';
        ctx.fillRect(4, 5, 2, 2);
        ctx.fillRect(10, 7, 2, 3);
        ctx.fillRect(5, 10, 3, 2);
      });
      break;
    case 12: // Crafting Table
      url = drawBlockCube('#c78d4a', '#a36b2c', '#82521e', (ctx) => {
        ctx.fillStyle = '#5c3814';
        ctx.fillRect(5, 2, 1, 4);
        ctx.fillRect(9, 2, 1, 4);
        ctx.fillRect(2, 6, 12, 1);
        ctx.fillRect(5, 8, 5, 4);
      });
      break;
    case 13: // Furnace
      url = drawBlockCube('#888888', '#737373', '#5c5c5c', (ctx) => {
        ctx.fillStyle = '#181818';
        ctx.fillRect(4, 6, 7, 2);
        ctx.fillRect(4, 10, 7, 3);
        ctx.fillStyle = '#ff7b1c';
        ctx.fillRect(5, 11, 5, 2);
      });
      break;
    case 14: // Cobblestone
      url = drawBlockCube('#949494', '#7a7a7a', '#5e5e5e', (ctx) => {
        ctx.fillStyle = '#474747';
        ctx.fillRect(2, 6, 12, 1);
        ctx.fillRect(2, 10, 12, 1);
        ctx.fillRect(6, 6, 1, 4);
        ctx.fillRect(10, 10, 1, 4);
      });
      break;
    case 15:
    case 101: // Oak Planks
      url = drawBlockCube('#cfa05e', '#ba8643', '#9e6f33', (ctx) => {
        ctx.fillStyle = '#805724';
        ctx.fillRect(2, 5, 12, 1);
        ctx.fillRect(2, 9, 12, 1);
        ctx.fillRect(7, 6, 1, 3);
      });
      break;
    case 16: // Spruce Log
      url = drawBlockCube('#8c663e', '#3d2817', '#2b1b0e');
      break;
    case 17: // Spruce Leaves
      url = drawBlockCube('#2d5c3e', '#20472e', '#163321');
      break;
    case 18: // Birch Log
      url = drawBlockCube('#d9c99e', '#ece9e1', '#d6d2c7', (ctx) => {
        ctx.fillStyle = '#2b2b2b';
        ctx.fillRect(4, 7, 3, 1);
        ctx.fillRect(8, 10, 3, 1);
      });
      break;
    case 19: // Birch Leaves
      url = drawBlockCube('#6abf4b', '#52a336', '#3d8524');
      break;
    case 20: // Acacia Log
      url = drawBlockCube('#b8602c', '#757067', '#5c5850');
      break;
    case 21: // Acacia Leaves
      url = drawBlockCube('#809e36', '#678227', '#51691c');
      break;
    case 22: // Snowy Grass
      url = drawBlockCube('#ffffff', '#865934', '#6b4527', (ctx) => {
        ctx.fillStyle = '#edf5f7';
        ctx.fillRect(2, 5, 12, 2);
      });
      break;
    case 23: // Sandstone
      url = drawBlockCube('#ebda9e', '#dec987', '#cfb976');
      break;
    case 24: // Gravel
      url = drawBlockCube('#94908c', '#7d7975', '#635f5c');
      break;
    case 25: // Glass
      url = drawPixels([
        '................',
        '..BBBBBBBBBBBB..',
        '..B..........B..',
        '..B.WW.......B..',
        '..B.W........B..',
        '..B..........B..',
        '..B..........B..',
        '..B..........B..',
        '..B..........B..',
        '..B..........B..',
        '..B.......W..B..',
        '..B......WW..B..',
        '..B..........B..',
        '..BBBBBBBBBBBB..',
        '................',
        '................'
      ], { '.': null, B: '#94cce0', W: '#ffffff' });
      break;
    case 26: // Hay Bale
      url = drawBlockCube('#e3c74f', '#c7a832', '#ad8f23', (ctx) => {
        ctx.fillStyle = '#b52b2b';
        ctx.fillRect(2, 7, 12, 1);
        ctx.fillRect(2, 11, 12, 1);
      });
      break;
    case 27: // Farmland
      url = drawBlockCube('#5c391e', '#754c2b', '#634124');
      break;
    case 28: // Wheat Crops
    case 205: // Wheat
      url = drawPixels([
        '................',
        '..........YY....',
        '.........YYYY...',
        '........YYYY....',
        '.......YYYY.....',
        '......YYYY......',
        '.....YYYY.......',
        '....YYYY........',
        '...YYGG.........',
        '..YYGG..........',
        '..GGG...........',
        '.GG.............',
        '.G..............',
        '................',
        '................',
        '................'
      ], { '.': null, Y: '#e8c948', G: '#7da132' });
      break;
    case 29: // Gold Ore
      url = drawBlockCube('#858585', '#787878', '#636363', (ctx) => {
        ctx.fillStyle = '#f5d442';
        ctx.fillRect(4, 5, 3, 2);
        ctx.fillRect(9, 8, 3, 2);
      });
      break;
    case 30: // Spruce Planks
      url = drawBlockCube('#7a5634', '#69482a', '#593b21');
      break;
    case 31: // Birch Planks
      url = drawBlockCube('#e0cfa0', '#d1be8a', '#bfa975');
      break;
    case 32: // Acacia Planks
      url = drawBlockCube('#c46c35', '#ad5b28', '#964c1f');
      break;
    case 33: // Torch
      url = drawPixels([
        '................',
        '.......YY.......',
        '......OYYO......',
        '.......OO.......',
        '.......SS.......',
        '.......SS.......',
        '.......SS.......',
        '.......SS.......',
        '.......SS.......',
        '.......SS.......',
        '.......SS.......',
        '.......SS.......',
        '.......SS.......',
        '.......SS.......',
        '................',
        '................'
      ], { '.': null, Y: '#ffff66', O: '#ff8800', S: '#754c24' });
      break;
    case 34: // Grass Path
      url = drawBlockCube('#b89e5a', '#754c2b', '#634124');
      break;
    case 35: // Pumpkin
      url = drawBlockCube('#d9731a', '#e07a1f', '#bd5e11', (ctx) => {
        ctx.fillStyle = '#4b6e26';
        ctx.fillRect(7, 3, 2, 2);
      });
      break;
    case 36: // Chest
      url = drawBlockCube('#b37630', '#9c6424', '#80501b', (ctx) => {
        ctx.fillStyle = '#2b1a0b';
        ctx.fillRect(2, 7, 12, 1);
        ctx.fillStyle = '#d4d4d4';
        ctx.fillRect(7, 6, 2, 3);
      });
      break;
    case 41: // Oak Door
    case 42:
    case 43:
    case 44:
      url = drawPixels([
        '....DDDDDDDD....',
        '....DWWWWWWd....',
        '....DW..W..d....',
        '...HDW..W..d....',
        '....DWWWWWWd....',
        '....DW..W..d....',
        '....DW..W..d....',
        '....DWWWWWWd....',
        '...HDWWWWWId....',
        '....DWWddWId....',
        '....DWWddWWd....',
        '....DWWWWWWd....',
        '...HDWWddWWd....',
        '....DWWddWWd....',
        '....DWWWWWWd....',
        '....DDDDDDDD....'
      ], { '.': null, D: '#6e4e27', d: '#805b2e', W: '#a87c45', H: '#6e7378', I: '#7d8288' });
      break;
    case 102: // Stick
      url = drawPixels([
        '................',
        '................',
        '...........l....',
        '..........lS....',
        '.........lS.....',
        '........lS......',
        '.......lS.......',
        '......lS........',
        '.....lS.........',
        '....lS..........',
        '...lS...........',
        '..lS............',
        '..S.............',
        '................',
        '................',
        '................'
      ], { '.': null, S: '#6b4423', l: '#9c6b36' });
      break;
    case 103: url = makeToolIcon('pickaxe', '#b88246', '#7d5426', '#d6a163'); break;
    case 104: url = makeToolIcon('pickaxe', '#8f8f8f', '#5c5c5c', '#bababa'); break;
    case 105: url = makeToolIcon('pickaxe', '#dcdcdc', '#9e9e9e', '#ffffff'); break;
    case 106: url = makeToolIcon('axe', '#b88246', '#7d5426', '#d6a163'); break;
    case 107: url = makeToolIcon('axe', '#8f8f8f', '#5c5c5c', '#bababa'); break;
    case 108: url = makeToolIcon('shovel', '#b88246', '#7d5426', '#d6a163'); break;
    case 109: url = makeToolIcon('shovel', '#8f8f8f', '#5c5c5c', '#bababa'); break;
    case 113: url = makeToolIcon('pickaxe', '#4ee2ec', '#1e9aa6', '#a3f7ff'); break;
    case 114: url = makeToolIcon('sword', '#b88246', '#7d5426', '#d6a163'); break;
    case 115: url = makeToolIcon('sword', '#8f8f8f', '#5c5c5c', '#bababa'); break;
    case 116: url = makeToolIcon('sword', '#dcdcdc', '#9e9e9e', '#ffffff'); break;
    case 117: url = makeToolIcon('sword', '#4ee2ec', '#1e9aa6', '#a3f7ff'); break;
    case 118: // Gold Ingot
      url = drawPixels([
        '................',
        '................',
        '................',
        '......DDDDDD....',
        '....DDLLLLLLD...',
        '...DLLLLLLHHHD..',
        '..DLHHHHHHHHHD..',
        '..DHHHHHHHHDDD..',
        '..DHHHHHDDD.....',
        '..DDDDDD........',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, D: '#9c7811', H: '#e8bc2c', L: '#fff08a' });
      break;
    case 119: url = makeToolIcon('pickaxe', '#f5d442', '#b38d14', '#fff59e'); break;
    case 120: url = makeToolIcon('sword', '#f5d442', '#b38d14', '#fff59e'); break;
    case 121: url = makeToolIcon('axe', '#dcdcdc', '#9e9e9e', '#ffffff'); break;
    case 122: url = makeToolIcon('axe', '#4ee2ec', '#1e9aa6', '#a3f7ff'); break;
    case 123: url = makeToolIcon('shovel', '#dcdcdc', '#9e9e9e', '#ffffff'); break;
    case 124: url = makeToolIcon('shovel', '#4ee2ec', '#1e9aa6', '#a3f7ff'); break;
    case 125: // Iron Helmet
    case 129: // Diamond Helmet
      url = drawPixels([
        '................',
        '................',
        '....DDDDDDDD....',
        '...DLLLLLLLLD...',
        '..DLHHHHHHHHHD..',
        '..DHHHHHHHHHHD..',
        '..DHHDDDDDDHHD..',
        '..DHHD....DHHD..',
        '..DHHD....DHHD..',
        '..DDDD....DDDD..',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], itemId === 129 ? { '.': null, D: '#1b6d75', H: '#4ee2ec', L: '#a3f7ff' } : { '.': null, D: '#666', H: '#ccc', L: '#fff' });
      break;
    case 126: // Iron Chestplate
    case 130: // Diamond Chestplate
      url = drawPixels([
        '................',
        '..DDDD....DDDD..',
        '.DLLLLD..DLLLLD.',
        '.DHHHHDDDDHHHHD.',
        '.DHHHHHHHHHHHHD.',
        '.DHHHHHHHHHHHHD.',
        '..DDDHHHHHHDDD..',
        '....DHHHHHHD....',
        '....DHHHHHHD....',
        '....DHHHHHHD....',
        '....DHHHHHHD....',
        '....DHHHHHHD....',
        '....DDDDDDDD....',
        '................',
        '................',
        '................'
      ], itemId === 130 ? { '.': null, D: '#1b6d75', H: '#4ee2ec', L: '#a3f7ff' } : { '.': null, D: '#666', H: '#ccc', L: '#fff' });
      break;
    case 127: // Iron Leggings
    case 131: // Diamond Leggings
      url = drawPixels([
        '................',
        '...DDDDDDDDDD...',
        '...DLLLLLLLLD...',
        '...DHHHHHHHHHD..',
        '...DHHHHHHHHHD..',
        '...DHHHDDHHHHD..',
        '...DHHHD.DHHHD..',
        '...DHHHD.DHHHD..',
        '...DHHHD.DHHHD..',
        '...DHHHD.DHHHD..',
        '...DHHHD.DHHHD..',
        '...DHHHD.DHHHD..',
        '...DDDDD.DDDDD..',
        '................',
        '................',
        '................'
      ], itemId === 131 ? { '.': null, D: '#1b6d75', H: '#4ee2ec', L: '#a3f7ff' } : { '.': null, D: '#666', H: '#ccc', L: '#fff' });
      break;
    case 128: // Iron Boots
    case 132: // Diamond Boots
      url = drawPixels([
        '................',
        '................',
        '................',
        '................',
        '...DDDD..DDDD...',
        '...DHHD..DHHD...',
        '...DHHD..DHHD...',
        '...DHHD..DHHD...',
        '..DLHHD..DHHLD..',
        '..DHHHD..DHHHD..',
        '..DDDDD..DDDDD..',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], itemId === 132 ? { '.': null, D: '#1b6d75', H: '#4ee2ec', L: '#a3f7ff' } : { '.': null, D: '#666', H: '#ccc', L: '#fff' });
      break;
    case 206: // Bread
      url = drawPixels([
        '................',
        '................',
        '................',
        '.....OOOOOO.....',
        '...OOLLLLLLOO...',
        '..OLLBBBBBBLLO..',
        '..OBBBBBBBBBBO..',
        '..OBBDDDDDDBBO..',
        '...OODDDDDDOO...',
        '.....OOOOOO.....',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, O: '#593612', D: '#8c5a23', B: '#c48f45', L: '#e6b86a' });
      break;
    case 207: // Apple
      url = drawPixels([
        '................',
        '........SS......',
        '.......SGG......',
        '.....OORROO.....',
        '....ORRRRRRO....',
        '...ORHHRRRRRO...',
        '...ORHHRRRRRO...',
        '...ORRRRRRRRO...',
        '...ORRRRRRRRO...',
        '....ORRRRRRO....',
        '.....ORRRRO.....',
        '......OOOO......',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, O: '#6e0d0d', R: '#d92626', H: '#ff7878', S: '#593612', G: '#4da33b' });
      break;
    case 208: // Raw Beef
      url = drawPixels([
        '................',
        '................',
        '.....OOOOOO.....',
        '...OORRRRRROO...',
        '..ORFFRRRRRRRO..',
        '..ORFRRRRRFFRO..',
        '..ORRRRRRRRFRO..',
        '...OORRRRRROO...',
        '.....OOOOOO.....',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, O: '#7a1919', R: '#cc3333', F: '#f5c6c6' });
      break;
    case 209: // Steak
      url = drawPixels([
        '................',
        '................',
        '.....OOOOOO.....',
        '...OOBBBBBBOO...',
        '..OBHHBBBBBBBO..',
        '..OBHBBBBBHHBO..',
        '..OBBBBBBBBHBO..',
        '...OOBBBBBBOO...',
        '.....OOOOOO.....',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, O: '#3d190b', B: '#7d381e', H: '#a85332' });
      break;
    case 110: // Iron Ingot
      url = drawPixels([
        '................',
        '................',
        '................',
        '......DDDDDD....',
        '....DDLLLLLLD...',
        '...DLLLLLLHHHD..',
        '..DLHHHHHHHHHD..',
        '..DHHHHHHHHDDD..',
        '..DHHHHHDDD.....',
        '..DDDDDD........',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, D: '#6e6e6e', H: '#c9c9c9', L: '#f4f4f4' });
      break;
    case 111: // Diamond
      url = drawPixels([
        '................',
        '................',
        '.....DDDDDD.....',
        '....DLLLLLLD....',
        '...DLLHHHHHHD...',
        '..DLLHWWWWWHHD..',
        '..DHHWWWWWWSHD..',
        '..DHHWSSSSSSHD..',
        '...DHHSSSSSHD...',
        '....DHHSSSHD....',
        '.....DHHHHD.....',
        '......DHHDD.....',
        '.......DD.......',
        '................',
        '................',
        '................'
      ], { '.': null, D: '#1b6d75', S: '#2cbcc9', H: '#4ee2ec', L: '#9ef7ff', W: '#e8feff' });
      break;
    case 112: // Coal
      url = drawPixels([
        '................',
        '................',
        '.....BBBB.......',
        '....BCCCCBB.....',
        '...BCGGCCCCB....',
        '..BCGGCCCCDCB...',
        '..BCCCCCDDDDB...',
        '..BCCCCDDDDDB...',
        '...BDDDDDDDB....',
        '....BDDDDDB.....',
        '.....BBBBB......',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, B: '#0e0e0e', D: '#1f1f1f', C: '#333333', G: '#4f4f4f' });
      break;
    case 201: // Raw Porkchop
      url = drawPixels([
        '................',
        '................',
        '......OOOO......',
        '....OOPPPPOO....',
        '...OPPFPPPPPO...',
        '..OPFFPPPPPPPO..',
        '..OPPPPPFFPPPO..',
        '..OPPPPFFPPPPO..',
        '...OPPPPPPPPO...',
        '....OOPPPPOO....',
        '......OOOO......',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, O: '#a84e4e', P: '#f08b8b', F: '#ffd6d6' });
      break;
    case 202: // Raw Mutton
      url = drawPixels([
        '................',
        '................',
        '.....BBBB.......',
        '...BBMMMMBB.....',
        '..BMMFMMMMMB....',
        '..BMFFMMMMMMB...',
        '..BMMMMMMMBBB...',
        '...BMMMMMBWWB...',
        '....BBBBBWWB....',
        '........BWWB....',
        '.........BB.....',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, B: '#8c2d2d', M: '#d95353', F: '#f5baba', W: '#f2eadf' });
      break;
    case 203: // Cooked Porkchop
      url = drawPixels([
        '................',
        '................',
        '......OOOO......',
        '....OOBBBBOO....',
        '...OBBHBBBBBO...',
        '..OBHHBBBBBBBO..',
        '..OBBBBBHHBBBO..',
        '..OBBBBHHBBBBO..',
        '...OBBBBBBBBO...',
        '....OOBBBBOO....',
        '......OOOO......',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, O: '#5e2e14', B: '#b86538', H: '#e0985e' });
      break;
    case 204: // Cooked Mutton
      url = drawPixels([
        '................',
        '................',
        '.....OOOO.......',
        '...OOBBBBOO.....',
        '..OBBHBBBBBO....',
        '..OBHHBBBBBBBO..',
        '..OBBBBBBBBOO...',
        '...OBBBBBOWWO...',
        '....OOOOOWWO....',
        '........OWWO....',
        '.........OO.....',
        '................',
        '................',
        '................',
        '................',
        '................'
      ], { '.': null, O: '#4a2010', B: '#944321', H: '#c9713c', W: '#e8dfd1' });
      break;
    default:
      url = drawBlockCube('#999', '#777', '#555');
  }

  iconCache.set(itemId, url);
  return url;
}
