import * as THREE from 'three';
import { createTextureAtlas } from './TextureAtlas.js';
import { CHUNK_SIZE, CHUNK_HEIGHT, MIN_Y } from './WorldGen.js';

const CRAFTING_TABLE_ID = 12;

// [dx, dy, dz, shade, x0,y0,z0,ao0,u0,v0, x1,y1,z1,ao1,u1,v1, x2,y2,z2,ao2,u2,v2, x3,y3,z3,ao3,u3,v3]
const FACES = [
  // 0: Top (+Y)
  { dx: 0, dy: 1, dz: 0, shade: 1.0,  c: new Float32Array([0,1,0,1.0,0,1, 0,1,1,1.0,0,0, 1,1,1,1.0,1,0, 1,1,0,1.0,1,1]) },
  // 1: Bottom (-Y)
  { dx: 0, dy: -1, dz: 0, shade: 0.55, c: new Float32Array([0,0,0,0.85,0,0, 1,0,0,0.85,1,0, 1,0,1,0.85,1,1, 0,0,1,0.85,0,1]) },
  // 2: Right (+X)
  { dx: 1, dy: 0, dz: 0, shade: 0.82, c: new Float32Array([1,0,0,0.78,1,0, 1,1,0,1.0,1,1, 1,1,1,1.0,0,1, 1,0,1,0.78,0,0]) },
  // 3: Left (-X)
  { dx: -1, dy: 0, dz: 0, shade: 0.82, c: new Float32Array([0,0,1,0.78,1,0, 0,1,1,1.0,1,1, 0,1,0,1.0,0,1, 0,0,0,0.78,0,0]) },
  // 4: Front (+Z)
  { dx: 0, dy: 0, dz: 1, shade: 0.9,  c: new Float32Array([1,0,1,0.82,1,0, 1,1,1,1.0,1,1, 0,1,1,1.0,0,1, 0,0,1,0.82,0,0]) },
  // 5: Back (-Z)
  { dx: 0, dy: 0, dz: -1, shade: 0.9,  c: new Float32Array([0,0,0,0.82,1,0, 0,1,0,1.0,1,1, 1,1,0,1.0,0,1, 1,0,0,0.82,0,0]) }
];

function getTileIndex(blockType, faceIdx) {
  if (blockType === 1) return faceIdx === 0 ? 0 : faceIdx === 1 ? 2 : 1; // Grass
  if (blockType === 2) return 2; // Dirt
  if (blockType === 3) return 3; // Stone
  if (blockType === 4) return 4; // Sand
  if (blockType === 5) return (faceIdx === 0 || faceIdx === 1) ? 6 : 5; // Oak Log
  if (blockType === 6) return 7; // Oak Leaves
  if (blockType === 7) return 8; // Water
  if (blockType === 8) return 9; // Bedrock
  if (blockType === 9) return 10; // Coal Ore
  if (blockType === 10) return 11; // Iron Ore
  if (blockType === 11) return 12; // Diamond Ore
  if (blockType === 13) return (faceIdx === 0 || faceIdx === 1) ? 15 : (faceIdx === 4 ? 13 : 14); // Furnace
  if (blockType === 14) return 16; // Cobblestone
  if (blockType === 15 || blockType === 101) return 17; // Oak Planks
  if (blockType === 16) return (faceIdx === 0 || faceIdx === 1) ? 6 : 18; // Spruce Log
  if (blockType === 17) return 19; // Spruce Leaves
  if (blockType === 18) return (faceIdx === 0 || faceIdx === 1) ? 6 : 20; // Birch Log
  if (blockType === 19) return 21; // Birch Leaves
  if (blockType === 20) return (faceIdx === 0 || faceIdx === 1) ? 6 : 22; // Acacia Log
  if (blockType === 21) return 23; // Acacia Leaves
  if (blockType === 22) return faceIdx === 0 ? 24 : faceIdx === 1 ? 2 : 25; // Snow Grass
  if (blockType === 23) return 26; // Sandstone
  if (blockType === 24) return 27; // Gravel
  if (blockType === 25) return 28; // Glass
  if (blockType === 26) return (faceIdx === 0 || faceIdx === 1) ? 41 : 29; // Hay Bale
  if (blockType === 27) return faceIdx === 0 ? 30 : 2; // Farmland
  if (blockType === 28) return 31; // Wheat Crops
  if (blockType === 29) return 32; // Gold Ore
  if (blockType === 30) return 33; // Spruce Planks
  if (blockType === 31) return 34; // Birch Planks
  if (blockType === 32) return 35; // Acacia Planks
  if (blockType === 33) return 36; // Torch
  if (blockType === 34) return faceIdx === 0 ? 37 : 2; // Grass Path
  if (blockType === 35) return (faceIdx === 0 || faceIdx === 1) ? 42 : 38; // Pumpkin
  if (blockType === 36) return faceIdx === 4 ? 39 : 40; // Chest
  return 3;
}

function isTorchBlock(blockId) {
  return blockId === 33 || (blockId >= 37 && blockId <= 40);
}

function isDoorBlock(blockId) {
  return blockId >= 41 && blockId <= 44;
}

function isLeafBlock(blockId) {
  return blockId === 6 || blockId === 17 || blockId === 19 || blockId === 21;
}

function isNonOccluding(blockId, fancyLeaves = true) {
  if (blockId === 0 || blockId === 7 || blockId === 25 || blockId === 28) return true;
  if (isTorchBlock(blockId) || isDoorBlock(blockId)) return true;
  return fancyLeaves && isLeafBlock(blockId);
}

// Natural terrain faces that benefit from random 90-degree UV rotation to eliminate grid tiling
function shouldRotateUv(blockType, faceIdx) {
  if (blockType === 1 && faceIdx === 0) return true; // Grass top
  if (blockType === 2 || blockType === 3 || blockType === 4 || blockType === 24) return true; // Dirt, Stone, Sand, Gravel
  if (blockType === 22 && faceIdx === 0) return true; // Snow top
  if (blockType === 34 && faceIdx === 0) return true; // Grass path top
  return false;
}

// Emit a real thin 3D Minecraft torch (standing or leaning against a wall)
function pushTorchGeometry(verts, colors, uvs, indices, x, y, z, blockType, cols, rows, padU, padV) {
  const tileIdx = 36;
  const col = tileIdx % cols;
  const row = Math.floor(tileIdx / cols);
  const u0 = col / cols + padU;
  const u1 = (col + 1) / cols - padU;
  const v0 = 1 - (row + 1) / rows + padV;
  const v1 = 1 - row / rows - padV;

  const hw = 0.065; // 2/16 block width
  const h = 0.62;   // 10/16 block height

  // Base center & top lean offset depending on wall attachment
  let bx = x + 0.5, by = y, bz = z + 0.5;
  let tx = 0, tz = 0;
  if (blockType === 37) { bx = x + 0.14; by = y + 0.22; tx = 0.24; }       // Attached to -X wall
  else if (blockType === 38) { bx = x + 0.86; by = y + 0.22; tx = -0.24; } // Attached to +X wall
  else if (blockType === 39) { bz = z + 0.14; by = y + 0.22; tz = 0.24; }  // Attached to -Z wall
  else if (blockType === 40) { bz = z + 0.86; by = y + 0.22; tz = -0.24; } // Attached to +Z wall

  // 8 corners of the tilted rectangular prism
  const b0 = [bx - hw, by, bz - hw];
  const b1 = [bx + hw, by, bz - hw];
  const b2 = [bx + hw, by, bz + hw];
  const b3 = [bx - hw, by, bz + hw];
  const t0 = [bx + tx - hw, by + h, bz + tz - hw];
  const t1 = [bx + tx + hw, by + h, bz + tz - hw];
  const t2 = [bx + tx + hw, by + h, bz + tz + hw];
  const t3 = [bx + tx - hw, by + h, bz + tz + hw];

  const quads = [
    [t0, t3, t2, t1, u0, v1 - (v1 - v0) * 0.18, u1, v1], // Top glowing flame tip
    [b3, b2, t2, t3, u0, v0, u1, v1],                    // +Z
    [b1, b0, t0, t1, u0, v0, u1, v1],                    // -Z
    [b2, b1, t1, t2, u0, v0, u1, v1],                    // +X
    [b0, b3, t3, t0, u0, v0, u1, v1]                     // -X
  ];

  for (const [p0, p1, p2, p3, qu0, qv0, qu1, qv1] of quads) {
    const start = verts.length / 3;
    verts.push(
      p0[0], p0[1], p0[2],
      p1[0], p1[1], p1[2],
      p2[0], p2[1], p2[2],
      p3[0], p3[1], p3[2]
    );
    // Full bright so torches glow!
    colors.push(1.15, 1.15, 1.15, 1.15, 1.15, 1.15, 1.15, 1.15, 1.15, 1.15, 1.15, 1.15);
    uvs.push(qu0, qv0, qu1, qv0, qu1, qv1, qu0, qv1);
    indices.push(start, start + 1, start + 2, start, start + 2, start + 3);
  }
}

// Emit a thin 3D Minecraft Oak Door slab (closed along Z edge or swung open along X edge)
function pushDoorGeometry(verts, colors, uvs, indices, x, y, z, blockType, cols, rows, padU, padV) {
  const isTop = blockType === 42 || blockType === 44;
  const isOpen = blockType === 43 || blockType === 44;
  const tileIdx = isTop ? 43 : 44;

  const col = tileIdx % cols;
  const row = Math.floor(tileIdx / cols);
  const u0 = col / cols + padU;
  const u1 = (col + 1) / cols - padU;
  const v0 = 1 - (row + 1) / rows + padV;
  const v1 = 1 - row / rows - padV;

  const t = 0.1875; // 3/16 block thickness (authentic Minecraft door)
  const x0 = x, x1 = isOpen ? x + t : x + 1;
  const y0 = y, y1 = y + 1;
  const z0 = isOpen ? z : z + 1 - t, z1 = z + 1;

  const faces = [
    // Front (+Z)
    [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], 0.92],
    // Back (-Z)
    [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], 0.88],
    // Right (+X)
    [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], 0.82],
    // Left (-X)
    [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], 0.82],
    // Top (+Y)
    [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], 1.0],
    // Bottom (-Y)
    [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 0.65]
  ];

  for (const [p0, p1, p2, p3, shade] of faces) {
    const start = verts.length / 3;
    verts.push(
      p0[0], p0[1], p0[2],
      p1[0], p1[1], p1[2],
      p2[0], p2[1], p2[2],
      p3[0], p3[1], p3[2]
    );
    colors.push(shade, shade, shade, shade, shade, shade, shade, shade, shade, shade, shade, shade);
    uvs.push(u0, v0, u1, v0, u1, v1, u0, v1);
    indices.push(start, start + 1, start + 2, start, start + 2, start + 3);
  }
}

export class ChunkMesher {
  constructor() {
    this.atlas = createTextureAtlas();
    this.opaqueMaterial = new THREE.MeshBasicMaterial({
      map: this.atlas.texture,
      vertexColors: true,
      alphaTest: 0.5
    });
    this.waterMaterial = new THREE.MeshBasicMaterial({
      map: this.atlas.texture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    });

    this.applyCraftingTableTexture();
    this.tableTopMaterial = new THREE.MeshBasicMaterial({
      map: this.craftingTableTopTex,
      vertexColors: true
    });
    this.tableSideMaterial = new THREE.MeshBasicMaterial({
      map: this.craftingTableSideTex,
      vertexColors: true
    });
  }

  applyCraftingTableTexture() {
    const makeTableCanvas = (isTop) => {
      const c = document.createElement('canvas');
      c.width = 16;
      c.height = 16;
      const ctx = c.getContext('2d');

      // Base oak plank color
      ctx.fillStyle = '#b87d3b';
      ctx.fillRect(0, 0, 16, 16);

      // Plank horizontal stripes & subtle wood grain
      ctx.fillStyle = '#9c6428';
      ctx.fillRect(0, 5, 16, 1);
      ctx.fillRect(0, 11, 16, 1);

      ctx.fillStyle = '#cf924c';
      ctx.fillRect(0, 1, 16, 1);
      ctx.fillRect(0, 7, 16, 1);
      ctx.fillRect(0, 13, 16, 1);

      // Border & crafting grid lines
      ctx.strokeStyle = '#5c3814';
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, 15, 15);

      if (isTop) {
        ctx.beginPath();
        ctx.moveTo(5.5, 2); ctx.lineTo(5.5, 14);
        ctx.moveTo(10.5, 2); ctx.lineTo(10.5, 14);
        ctx.moveTo(2, 5.5); ctx.lineTo(14, 5.5);
        ctx.moveTo(2, 10.5); ctx.lineTo(14, 10.5);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#7d4e1d';
        ctx.fillRect(4, 4, 8, 8);
        ctx.strokeRect(4.5, 4.5, 7, 7);
      }

      return c;
    };

    const topTex = new THREE.CanvasTexture(makeTableCanvas(true));
    topTex.magFilter = THREE.NearestFilter;
    topTex.minFilter = THREE.NearestFilter;

    const sideTex = new THREE.CanvasTexture(makeTableCanvas(false));
    sideTex.magFilter = THREE.NearestFilter;
    sideTex.minFilter = THREE.NearestFilter;

    this.craftingTableTopTex = topTex;
    this.craftingTableSideTex = sideTex;
  }

  generateGeometries(chunkData, cx, cz, getBlockAtWorldPos, aoEnabled = true, cullChunkBorders = true, fancyLeaves = true, neighbors = null) {
    const opVerts = [], opColors = [], opUvs = [], opIdx = [];
    const waVerts = [], waColors = [], waUvs = [], waIdx = [];
    const tblTopVerts = [], tblTopColors = [], tblTopUvs = [], tblTopIdx = [];
    const tblSideVerts = [], tblSideColors = [], tblSideUvs = [], tblSideIdx = [];

    const cols = this.atlas.cols;
    const rows = this.atlas.rows;
    const invCols = 1 / cols;
    const invRows = 1 / rows;
    const padU = 0.0015;
    const padV = 0.006;
    const strideX = CHUNK_HEIGHT * CHUNK_SIZE;
    const worldBaseX = cx * CHUNK_SIZE;
    const worldBaseZ = cz * CHUNK_SIZE;

    const nxNeg = neighbors?.nxNeg || null;
    const nxPos = neighbors?.nxPos || null;
    const nzNeg = neighbors?.nzNeg || null;
    const nzPos = neighbors?.nzPos || null;

    for (let x = 0; x < CHUNK_SIZE; x++) {
      const xOff = x * strideX;
      const wx = worldBaseX + x;
      for (let y = 0; y < CHUNK_HEIGHT; y++) {
        const xyOff = xOff + y * CHUNK_SIZE;
        for (let z = 0; z < CHUNK_SIZE; z++) {
          const blockType = chunkData[xyOff + z];
          if (blockType === 0) continue;

          if (isTorchBlock(blockType)) {
            pushTorchGeometry(opVerts, opColors, opUvs, opIdx, x, y, z, blockType, cols, rows, padU, padV);
            continue;
          }
          if (isDoorBlock(blockType)) {
            pushDoorGeometry(opVerts, opColors, opUvs, opIdx, x, y, z, blockType, cols, rows, padU, padV);
            continue;
          }

          const isWater = blockType === 7;
          const isTable = blockType === CRAFTING_TABLE_ID;
          const isLeaf = !fancyLeaves && isLeafBlock(blockType);
          const wz = worldBaseZ + z;

          for (let f = 0; f < 6; f++) {
            const face = FACES[f];
            const nx = x + face.dx;
            const ny = y + face.dy;
            const nz = z + face.dz;

            if (ny < 0) continue;

            let neighbor = 0;
            if (ny >= CHUNK_HEIGHT) {
              neighbor = 0;
            } else if (nx >= 0 && nx < CHUNK_SIZE && nz >= 0 && nz < CHUNK_SIZE) {
              neighbor = chunkData[nx * strideX + ny * CHUNK_SIZE + nz];
            } else if (cullChunkBorders) {
              // Fast direct typed-array neighbor lookup (zero Map/string allocations!)
              if (nx < 0) {
                neighbor = nxNeg ? nxNeg[15 * strideX + ny * CHUNK_SIZE + nz] : 1;
              } else if (nx >= CHUNK_SIZE) {
                neighbor = nxPos ? nxPos[ny * CHUNK_SIZE + nz] : 1;
              } else if (nz < 0) {
                neighbor = nzNeg ? nzNeg[nx * strideX + ny * CHUNK_SIZE + 15] : 1;
              } else if (nz >= CHUNK_SIZE) {
                neighbor = nzPos ? nzPos[nx * strideX + ny * CHUNK_SIZE] : 1;
              } else if (getBlockAtWorldPos) {
                neighbor = getBlockAtWorldPos(worldBaseX + nx, ny + MIN_Y, worldBaseZ + nz);
              }
            }

            if (isWater) {
              if (neighbor !== 0) continue;
            } else if (isLeaf) {
              // Fast leaves: cull interior leaf-to-leaf faces for huge triangle reduction
              if (isLeafBlock(neighbor) || !isNonOccluding(neighbor, false)) continue;
            } else {
              if (!isNonOccluding(neighbor, fancyLeaves)) continue;
            }

            let verts, colors, uvs, indices, u0, u1, v0, v1;
            if (isTable) {
              const isTopFace = f === 0;
              verts = isTopFace ? tblTopVerts : tblSideVerts;
              colors = isTopFace ? tblTopColors : tblSideColors;
              uvs = isTopFace ? tblTopUvs : tblSideUvs;
              indices = isTopFace ? tblTopIdx : tblSideIdx;
              u0 = 0; u1 = 1; v0 = 0; v1 = 1;
            } else {
              verts = isWater ? waVerts : opVerts;
              colors = isWater ? waColors : opColors;
              uvs = isWater ? waUvs : opUvs;
              indices = isWater ? waIdx : opIdx;

              const tileIdx = getTileIndex(blockType, f);
              const col = tileIdx % cols;
              const row = (tileIdx - col) * invCols;
              u0 = col * invCols + padU;
              u1 = (col + 1) * invCols - padU;
              v0 = 1 - (row + 1) * invRows + padV;
              v1 = 1 - row * invRows - padV;
            }

            const startIndex = verts.length / 3;
            const c = face.c;
            const shade = face.shade;

            // Zero-allocation deterministic per-voxel UV rotation
            let uvRot = 0;
            if (!isTable && !isWater && shouldRotateUv(blockType, f)) {
              uvRot = ((wx * 73856093) ^ (y * 19349663) ^ (wz * 83492791)) & 3;
            }

            for (let vi = 0; vi < 4; vi++) {
              const i = vi * 6;
              let vy = y + c[i + 1];
              if (isWater && c[i + 1] === 1) vy -= 0.12;

              verts.push(x + c[i], vy, z + c[i + 2]);

              const mult = shade * (aoEnabled && !isWater ? c[i + 3] : 1.0);
              colors.push(mult, mult, mult);

              if (uvRot === 0) {
                uvs.push(c[i + 4] === 0 ? u0 : u1, c[i + 5] === 0 ? v0 : v1);
              } else {
                const rotIdx = (vi + uvRot) & 3;
                if (rotIdx === 0) uvs.push(u0, v0);
                else if (rotIdx === 1) uvs.push(u1, v0);
                else if (rotIdx === 2) uvs.push(u1, v1);
                else uvs.push(u0, v1);
              }
            }

            indices.push(
              startIndex, startIndex + 1, startIndex + 2,
              startIndex, startIndex + 2, startIndex + 3
            );
          }
        }
      }
    }

    const buildGeo = (v, c, u, idx) => {
      const geo = new THREE.BufferGeometry();
      if (idx.length === 0) return geo;
      geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
      geo.setIndex(idx);
      geo.computeBoundingSphere();
      return geo;
    };

    return {
      opaqueGeo: buildGeo(opVerts, opColors, opUvs, opIdx),
      waterGeo: buildGeo(waVerts, waColors, waUvs, waIdx),
      tableTopGeo: buildGeo(tblTopVerts, tblTopColors, tblTopUvs, tblTopIdx),
      tableSideGeo: buildGeo(tblSideVerts, tblSideColors, tblSideUvs, tblSideIdx),
      hasWater: waIdx.length > 0,
      hasTableTop: tblTopIdx.length > 0,
      hasTableSide: tblSideIdx.length > 0
    };
  }
}