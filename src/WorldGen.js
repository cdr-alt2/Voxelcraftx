export const CHUNK_SIZE = 16;
export const MIN_Y = -64;
export const MAX_Y = 128;
export const CHUNK_HEIGHT = MAX_Y - MIN_Y; // 192 blocks tall (real Minecraft Y=-64..+128)

export class WorldGen {
  constructor(seed = 1337) {
    this.seed = seed;
  }

  hash3D(x, y, z) {
    const n = Math.sin(x * 127.1 + y * 269.5 + z * 311.7 + this.seed * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  noise2D(x, z) {
    const ix = Math.floor(x);
    const iz = Math.floor(z);
    const fx = x - ix;
    const fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uz = fz * fz * (3 - 2 * fz);

    const a = this.hash3D(ix, 0, iz);
    const b = this.hash3D(ix + 1, 0, iz);
    const c = this.hash3D(ix, 0, iz + 1);
    const d = this.hash3D(ix + 1, 0, iz + 1);

    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  }

  fbm2D(x, z, octaves = 3) {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      val += this.noise2D(x * freq, z * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.05;
    }
    return val / norm;
  }

  noise3D(x, y, z) {
    const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
    const fx = x - ix, fy = y - iy, fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const uz = fz * fz * (3 - 2 * fz);

    const c000 = this.hash3D(ix, iy, iz);
    const c100 = this.hash3D(ix + 1, iy, iz);
    const c010 = this.hash3D(ix, iy + 1, iz);
    const c110 = this.hash3D(ix + 1, iy + 1, iz);
    const c001 = this.hash3D(ix, iy, iz + 1);
    const c101 = this.hash3D(ix + 1, iy, iz + 1);
    const c011 = this.hash3D(ix, iy + 1, iz + 1);
    const c111 = this.hash3D(ix + 1, iy + 1, iz + 1);

    const x00 = c000 + (c100 - c000) * ux;
    const x10 = c010 + (c110 - c010) * ux;
    const x01 = c001 + (c101 - c001) * ux;
    const x11 = c011 + (c111 - c011) * ux;

    const y0 = x00 + (x10 - x00) * uy;
    const y1 = x01 + (x11 - x01) * uy;

    return y0 + (y1 - y0) * uz;
  }

  getBiome(wx, wz) {
    const temp = this.fbm2D(wx * 0.0045 + 100, wz * 0.0045 - 50, 2);
    const humid = this.fbm2D(wx * 0.0045 - 200, wz * 0.0045 + 150, 2);
    const mountain = this.fbm2D(wx * 0.0065 + 410, wz * 0.0065 + 290, 3);

    if (mountain > 0.67) return 'mountains';
    if (temp < 0.27) return humid > 0.48 ? 'taiga' : 'snowy';
    if (temp > 0.72) return humid < 0.42 ? 'desert' : 'savanna';
    if (humid > 0.62) return temp > 0.5 ? 'birch' : 'forest';
    if (humid < 0.36) return 'plains';
    return temp < 0.44 ? 'taiga' : 'plains';
  }

  getTerrainColumn(wx, wz) {
    const waterLevel = 62; // Exact real Minecraft sea level!
    const biome = this.getBiome(wx, wz);

    // 100% continuous blended height function (no abrupt biome step cliffs!)
    const smoothstep = (e0, e1, v) => {
      const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    const continental = this.fbm2D(wx * 0.0055, wz * 0.0055, 3);
    const hills = this.fbm2D(wx * 0.015, wz * 0.015, 3);
    const detail = this.noise2D(wx * 0.045, wz * 0.045);
    const ridgeMtn = this.fbm2D(wx * 0.0065 + 410, wz * 0.0065 + 290, 3);

    // Smooth mountain rise from gentle foothills into snow-capped peaks (up to ~Y=112)
    const mtnFactor = smoothstep(0.56, 0.80, ridgeMtn);
    const mtnBoost = mtnFactor * mtnFactor * 42;

    // Gentle rolling terrain around real sea level Y=62
    let h = 65.0 + (continental - 0.46) * 11.0 + (hills - 0.5) * 7.0 + (detail - 0.5) * 1.8 + mtnBoost;

    // Winding River carving (continuous meandering channels across biomes)
    const riverField = this.fbm2D(wx * 0.0055 - 80, wz * 0.0055 + 60, 2);
    const riverDist = Math.abs(riverField - 0.5);
    let isRiver = false;
    if (riverDist < 0.06) {
      const smooth = smoothstep(0.06, 0.0, riverDist);
      const riverBed = 56.5 + detail * 1.4;
      h = h * (1 - smooth) + riverBed * smooth;
      if (riverDist < 0.032) isRiver = true;
    }

    const height = Math.max(46, Math.min(MAX_Y - 12, Math.floor(h)));
    return { height, biome, isRiver, waterLevel };
  }

  setBlock(chunk, x, wy, z, id) {
    const ly = wy - MIN_Y;
    if (x < 0 || x >= CHUNK_SIZE || ly < 1 || ly >= CHUNK_HEIGHT || z < 0 || z >= CHUNK_SIZE) return;
    chunk[x * CHUNK_HEIGHT * CHUNK_SIZE + ly * CHUNK_SIZE + z] = id;
  }

  getBlock(chunk, x, wy, z) {
    const ly = wy - MIN_Y;
    if (x < 0 || x >= CHUNK_SIZE || ly < 0 || ly >= CHUNK_HEIGHT || z < 0 || z >= CHUNK_SIZE) return 0;
    return chunk[x * CHUNK_HEIGHT * CHUNK_SIZE + ly * CHUNK_SIZE + z];
  }

  getColumnTopY(chunk, x, z) {
    for (let wy = MAX_Y - 1; wy > MIN_Y; wy--) {
      const b = this.getBlock(chunk, x, wy, z);
      if (b !== 0 && b !== 7) return wy;
    }
    return 62;
  }

  placeTree(chunk, tx, topY, tz, biome, seedRoll) {
    if (biome === 'taiga' || biome === 'snowy') {
      // Conical Spruce Tree
      const trunkH = 6 + Math.floor(seedRoll * 3);
      for (let h = 1; h <= trunkH; h++) this.setBlock(chunk, tx, topY + h, tz, 16);
      for (let ly = 2; ly <= trunkH + 1; ly++) {
        const radius = ly === trunkH + 1 ? 0 : ly >= trunkH - 1 ? 1 : (ly % 2 === 0 ? 2 : 1);
        for (let lx = -radius; lx <= radius; lx++) {
          for (let lz = -radius; lz <= radius; lz++) {
            if (Math.abs(lx) + Math.abs(lz) <= radius + (radius === 2 ? 1 : 0)) {
              if (this.getBlock(chunk, tx + lx, topY + ly, tz + lz) === 0) {
                this.setBlock(chunk, tx + lx, topY + ly, tz + lz, 17);
              }
            }
          }
        }
      }
      return;
    }

    if (biome === 'birch') {
      // Tall Birch / Poplar Tree
      const isPoplar = seedRoll > 0.55;
      const trunkH = isPoplar ? 7 : 5;
      for (let h = 1; h <= trunkH; h++) this.setBlock(chunk, tx, topY + h, tz, 18);
      if (isPoplar) {
        // Tall slender poplar crown
        for (let ly = 3; ly <= trunkH + 1; ly++) {
          const r = ly === trunkH + 1 ? 0 : 1;
          for (let lx = -r; lx <= r; lx++) {
            for (let lz = -r; lz <= r; lz++) {
              if (this.getBlock(chunk, tx + lx, topY + ly, tz + lz) === 0) {
                this.setBlock(chunk, tx + lx, topY + ly, tz + lz, 19);
              }
            }
          }
        }
      } else {
        for (let lx = -2; lx <= 2; lx++) {
          for (let lz = -2; lz <= 2; lz++) {
            for (let ly = 0; ly <= 2; ly++) {
              if (Math.abs(lx) + Math.abs(lz) + ly <= 3) {
                if (this.getBlock(chunk, tx + lx, topY + trunkH + ly, tz + lz) === 0) {
                  this.setBlock(chunk, tx + lx, topY + trunkH + ly, tz + lz, 19);
                }
              }
            }
          }
        }
      }
      return;
    }

    if (biome === 'savanna') {
      // Diagonal Acacia Tree with flat wide canopy
      const trunkH = 5;
      const leanX = seedRoll > 0.5 ? 1 : -1;
      for (let h = 1; h <= 3; h++) this.setBlock(chunk, tx, topY + h, tz, 20);
      this.setBlock(chunk, tx + leanX, topY + 4, tz, 20);
      this.setBlock(chunk, tx + leanX, topY + 5, tz, 20);
      const cx = tx + leanX;
      for (let lx = -2; lx <= 2; lx++) {
        for (let lz = -2; lz <= 2; lz++) {
          if (Math.abs(lx) + Math.abs(lz) <= 3) {
            if (this.getBlock(chunk, cx + lx, topY + trunkH, tz + lz) === 0) {
              this.setBlock(chunk, cx + lx, topY + trunkH, tz + lz, 21);
            }
          }
          if (Math.abs(lx) <= 1 && Math.abs(lz) <= 1) {
            if (this.getBlock(chunk, cx + lx, topY + trunkH + 1, tz + lz) === 0) {
              this.setBlock(chunk, cx + lx, topY + trunkH + 1, tz + lz, 21);
            }
          }
        }
      }
      return;
    }

    // Classic Oak Tree
    const trunkH = 4 + Math.floor(seedRoll * 2);
    for (let h = 1; h <= trunkH; h++) this.setBlock(chunk, tx, topY + h, tz, 5);
    for (let lx = -2; lx <= 2; lx++) {
      for (let lz = -2; lz <= 2; lz++) {
        for (let ly = 0; ly <= 2; ly++) {
          if (Math.abs(lx) + Math.abs(lz) + ly <= 3) {
            if (this.getBlock(chunk, tx + lx, topY + trunkH + ly, tz + lz) === 0) {
              this.setBlock(chunk, tx + lx, topY + trunkH + ly, tz + lz, 6);
            }
          }
        }
      }
    }
  }

  // Generate authentic Minecraft village structures inside eligible chunks
  tryGenerateVillageChunk(chunk, cx, cz, centerBiome, centerHeight) {
    if (centerHeight <= 63 || centerHeight >= 86) return false;
    if (centerBiome !== 'plains' && centerBiome !== 'taiga' && centerBiome !== 'savanna') return false;

    // 1 village per 5x5 chunk region, occupying a 2x2 chunk footprint
    const rx = Math.floor(cx / 5);
    const rz = Math.floor(cz / 5);
    const vRoll = this.hash3D(rx * 13, 77, rz * 29);
    if (vRoll < 0.58) return false;

    const baseCx = rx * 5 + 1;
    const baseCz = rz * 5 + 1;
    const dx = cx - baseCx;
    const dz = cz - baseCz;
    if (dx < 0 || dx > 1 || dz < 0 || dz > 1) return false;

    // Biome palette matching real Minecraft villages
    const palette = centerBiome === 'taiga'
      ? { log: 16, plank: 30, path: 34, accent: 35 }   // Spruce + Grass Path + Pumpkins
      : centerBiome === 'savanna'
        ? { log: 20, plank: 32, path: 34, accent: 26 } // Acacia + Grass Path + Hay Bales
        : { log: 5, plank: 15, path: 24, accent: 26 }; // Oak + Gravel Road + Hay Bales

    const y = centerHeight;

    // Flatten pad gently & lay cobblestone/dirt foundation under structures
    const flattenRect = (x0, z0, x1, z1, groundBlock) => {
      for (let x = x0; x <= x1; x++) {
        for (let z = z0; z <= z1; z++) {
          for (let fy = y - 3; fy <= y; fy++) {
            this.setBlock(chunk, x, fy, z, fy === y ? groundBlock : 2);
          }
          for (let cy = y + 1; cy <= y + 9; cy++) {
            this.setBlock(chunk, x, cy, z, 0);
          }
        }
      }
    };

    // Main village road cross through chunk
    for (let i = 0; i < CHUNK_SIZE; i++) {
      for (let w = 0; w < 2; w++) {
        const px = dx === 0 ? 14 + w : w;
        const pz = dz === 0 ? 14 + w : w;
        const ty1 = this.getColumnTopY(chunk, px, i);
        if (ty1 > 62) this.setBlock(chunk, px, ty1, i, palette.path);
        const ty2 = this.getColumnTopY(chunk, i, pz);
        if (ty2 > 62) this.setBlock(chunk, i, ty2, pz, palette.path);
      }
    }

    // Build a classic pitched-roof Minecraft village house
    const buildHouse = (ox, oz, w, d) => {
      flattenRect(ox, oz, ox + w - 1, oz + d - 1, 14); // Cobblestone floor
      const wallH = 3;
      for (let x = 0; x < w; x++) {
        for (let z = 0; z < d; z++) {
          const isEdgeX = x === 0 || x === w - 1;
          const isEdgeZ = z === 0 || z === d - 1;
          if (!isEdgeX && !isEdgeZ) continue;
          const isCorner = isEdgeX && isEdgeZ;

          for (let h = 1; h <= wallH; h++) {
            // Front doorway with real 2-block-tall Oak Door (41 bottom, 42 top)
            if (z === d - 1 && x === Math.floor(w / 2) && (h === 1 || h === 2)) {
              this.setBlock(chunk, ox + x, y + h, oz + z, h === 1 ? 41 : 42);
              continue;
            }
            // Glass windows on sides
            if (!isCorner && h === 2 && ((isEdgeX && z === Math.floor(d / 2)) || (z === 0 && x === Math.floor(w / 2)))) {
              this.setBlock(chunk, ox + x, y + h, oz + z, 25); // Glass
              continue;
            }
            const block = isCorner ? palette.log : (h === 1 ? 14 : palette.plank);
            this.setBlock(chunk, ox + x, y + h, oz + z, block);
          }
        }
      }
      // Pitched gabled plank roof
      const layers = Math.ceil(w / 2);
      for (let step = 0; step < layers; step++) {
        for (let z = -1; z <= d; z++) {
          this.setBlock(chunk, ox + step, y + wallH + 1 + step, oz + z, palette.plank);
          this.setBlock(chunk, ox + w - 1 - step, y + wallH + 1 + step, oz + z, palette.plank);
        }
        // Fill gable ends
        for (let x = step + 1; x < w - 1 - step; x++) {
          this.setBlock(chunk, ox + x, y + wallH + 1 + step, oz, palette.plank);
          this.setBlock(chunk, ox + x, y + wallH + 1 + step, oz + d - 1, palette.plank);
        }
      }
      // Interior Crafting Table, Furnace, Chest, and Wall-Mounted Torch
      this.setBlock(chunk, ox + 1, y + 1, oz + 1, 12); // Crafting Table
      this.setBlock(chunk, ox + 2, y + 1, oz + 1, 13); // Furnace
      this.setBlock(chunk, ox + w - 2, y + 1, oz + 1, 36); // Chest
      this.setBlock(chunk, ox + Math.floor(w / 2), y + 3, oz + d, 39); // Wall Torch on +Z facade
    };

    // Build a classic irrigated Minecraft village farm
    const buildFarm = (ox, oz) => {
      flattenRect(ox, oz, ox + 6, oz + 5, 1);
      for (let x = 0; x <= 6; x++) {
        for (let z = 0; z <= 5; z++) {
          const isBorder = x === 0 || x === 6 || z === 0 || z === 5;
          if (isBorder) {
            this.setBlock(chunk, ox + x, y, oz + z, palette.log);
          } else if (x === 3) {
            this.setBlock(chunk, ox + x, y, oz + z, 7); // Irrigation water channel
          } else {
            this.setBlock(chunk, ox + x, y, oz + z, 27); // Farmland
            this.setBlock(chunk, ox + x, y + 1, oz + z, 28); // Wheat Crops
          }
        }
      }
      // Accent hay bale or pumpkin beside farm
      this.setBlock(chunk, ox, y + 1, oz, palette.accent);
      this.setBlock(chunk, ox + 6, y + 1, oz + 5, palette.accent);
    };

    // Build a classic Cobblestone Church / Watchtower
    const buildTower = (ox, oz) => {
      flattenRect(ox, oz, ox + 4, oz + 4, 14);
      for (let h = 1; h <= 7; h++) {
        for (let x = 0; x <= 4; x++) {
          for (let z = 0; z <= 4; z++) {
            const isEdge = x === 0 || x === 4 || z === 0 || z === 4;
            if (!isEdge) continue;
            if (z === 4 && x === 2 && (h === 1 || h === 2)) {
              this.setBlock(chunk, ox + x, y + h, oz + z, h === 1 ? 41 : 42); // Tower Oak Door
              continue;
            }
            if ((h === 3 || h === 5) && (x === 2 || z === 2)) {
              this.setBlock(chunk, ox + x, y + h, oz + z, 25); // Window
            } else {
              this.setBlock(chunk, ox + x, y + h, oz + z, 14); // Cobblestone
            }
          }
        }
      }
      // Battlements (crenellations)
      for (let x = 0; x <= 4; x += 2) {
        this.setBlock(chunk, ox + x, y + 8, oz, 14);
        this.setBlock(chunk, ox + x, y + 8, oz + 4, 14);
      }
      for (let z = 0; z <= 4; z += 2) {
        this.setBlock(chunk, ox, y + 8, oz + z, 14);
        this.setBlock(chunk, ox + 4, y + 8, oz + z, 14);
      }
      this.setBlock(chunk, ox + 2, y + 3, oz + 5, 39); // Wall Torch
    };

    // Assign a distinct structure to each quadrant of the 2x2 village
    if (dx === 0 && dz === 0) {
      buildHouse(3, 3, 7, 7);
    } else if (dx === 1 && dz === 0) {
      buildFarm(4, 3);
      // Lamppost with torch
      this.setBlock(chunk, 3, y + 1, 11, 14);
      this.setBlock(chunk, 3, y + 2, 11, 14);
      this.setBlock(chunk, 3, y + 3, 11, 33);
    } else if (dx === 0 && dz === 1) {
      buildTower(4, 4);
    } else {
      buildHouse(4, 4, 7, 6);
    }

    return true;
  }

  generateChunk(cx, cz) {
    const chunk = new Uint8Array(CHUNK_SIZE * CHUNK_HEIGHT * CHUNK_SIZE);
    const biomeGrid = new Array(CHUNK_SIZE * CHUNK_SIZE);
    const heightGrid = new Int16Array(CHUNK_SIZE * CHUNK_SIZE);

    for (let x = 0; x < CHUNK_SIZE; x++) {
      for (let z = 0; z < CHUNK_SIZE; z++) {
        const wx = cx * CHUNK_SIZE + x;
        const wz = cz * CHUNK_SIZE + z;
        const { height, biome, isRiver, waterLevel } = this.getTerrainColumn(wx, wz);

        biomeGrid[x * CHUNK_SIZE + z] = biome;
        heightGrid[x * CHUNK_SIZE + z] = height;

        for (let ly = 0; ly < CHUNK_HEIGHT; ly++) {
          const wy = ly + MIN_Y; // Real Minecraft world Y: -64 .. +127
          const idx = x * CHUNK_HEIGHT * CHUNK_SIZE + ly * CHUNK_SIZE + z;

          // Real Minecraft Bedrock layer: solid at Y=-64, jagged from Y=-63 to Y=-60
          if (wy === MIN_Y || (wy <= -60 && this.hash3D(wx, wy, wz) > (wy - MIN_Y) * 0.22)) {
            chunk[idx] = 8; // Bedrock
            continue;
          }

          if (wy > height) {
            chunk[idx] = wy <= waterLevel ? 7 : 0;
            continue;
          }

          // Carve 3D underground caves from Y=-56 up to near surface
          if (wy > -56 && wy < height - 2 && !(height <= waterLevel && wy > height - 5)) {
            const cave1 = this.noise3D(wx * 0.055, wy * 0.075, wz * 0.055);
            const cave2 = this.noise3D(wx * 0.11 + 50, wy * 0.12, wz * 0.11 + 50);
            if (cave1 > 0.67 && cave2 > 0.45) {
              chunk[idx] = 0;
              continue;
            }
          }

          if (wy === height) {
            if (isRiver && height <= waterLevel) {
              chunk[idx] = this.hash3D(wx, wy, wz) > 0.45 ? 4 : 24; // Sand & Gravel riverbed
            } else if (biome === 'desert') {
              chunk[idx] = 4; // Sand
            } else if (biome === 'snowy' || (biome === 'mountains' && height >= 90)) {
              chunk[idx] = 22; // Snow-covered grass
            } else if (biome === 'mountains' && height >= 79) {
              chunk[idx] = 3; // Exposed mountain stone
            } else if (height <= waterLevel + 1) {
              chunk[idx] = 4; // Beach sand
            } else {
              chunk[idx] = 1; // Grass
            }
          } else if (wy >= height - 3) {
            if (biome === 'desert') {
              chunk[idx] = wy === height - 1 ? 4 : 23; // Sand -> Sandstone
            } else if (biome === 'mountains' && height >= 79) {
              chunk[idx] = 3; // Stone
            } else {
              chunk[idx] = 2; // Dirt
            }
          } else {
            // Real Minecraft 1.18+ Overworld Ore Distribution:
            // Diamonds: Y=-64..16 (rarer near 16, richer near -59)
            // Gold:     Y=-64..32
            // Iron:     Y=-64..72 (plus mountain peaks Y>=80)
            // Coal:     Y=0..120
            const oreRoll = this.hash3D(wx, wy, wz);
            const diamondThresh = wy <= 16 ? (0.996 - Math.max(0, (16 - wy) / 80) * 0.010) : 2;
            if (wy <= 16 && oreRoll > diamondThresh) {
              chunk[idx] = 11; // Diamond Ore
            } else if (wy <= 32 && oreRoll > 0.985) {
              chunk[idx] = 29; // Gold Ore
            } else if ((wy <= 72 || wy >= 80) && oreRoll > 0.972) {
              chunk[idx] = 10; // Iron Ore
            } else if (wy >= 0 && oreRoll > 0.956) {
              chunk[idx] = 9;  // Coal Ore
            } else {
              chunk[idx] = 3;  // Stone
            }
          }
        }
      }
    }

    const centerBiome = biomeGrid[8 * CHUNK_SIZE + 8];
    const centerHeight = heightGrid[8 * CHUNK_SIZE + 8];
    const hasVillage = this.tryGenerateVillageChunk(chunk, cx, cz, centerBiome, centerHeight);

    // Place biome-specific trees (skip inside village chunks so trees don't grow through houses)
    if (!hasVillage) {
      const treeAttempts =
        centerBiome === 'forest' || centerBiome === 'birch' || centerBiome === 'taiga' ? 5
          : centerBiome === 'savanna' ? 2
            : centerBiome === 'plains' ? 1
              : centerBiome === 'snowy' ? 2 : 0;

      for (let t = 0; t < treeAttempts; t++) {
        const tx = 3 + Math.floor(this.hash3D(cx * 17 + t, 1, cz * 31) * 10);
        const tz = 3 + Math.floor(this.hash3D(cx * 43, 2, cz * 19 + t) * 10);
        const b = biomeGrid[tx * CHUNK_SIZE + tz];
        if (b === 'desert' || b === 'mountains') continue;

        const topY = this.getColumnTopY(chunk, tx, tz);
        const topBlock = this.getBlock(chunk, tx, topY, tz);
        if (topBlock === 1 || topBlock === 22) {
          const seedRoll = this.hash3D(cx * 23 + t, 7, cz * 41);
          this.placeTree(chunk, tx, topY, tz, b, seedRoll);
        }
      }
    }

    return chunk;
  }
}
