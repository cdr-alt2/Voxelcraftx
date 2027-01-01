import * as THREE from 'three';
import { createTextureAtlas } from './TextureAtlas.js';

const CHUNK_SIZE = 16;
const CHUNK_HEIGHT = 64;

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
  if (blockType === 1) return faceIdx === 0 ? 0 : faceIdx === 1 ? 2 : 1; // Grass top, bottom=dirt, sides=grass_side
  if (blockType === 2) return 2; // Dirt
  if (blockType === 3) return 3; // Stone
  if (blockType === 4) return 4; // Sand
  if (blockType === 5) return (faceIdx === 0 || faceIdx === 1) ? 6 : 5; // Wood rings on top/bottom, bark on sides
  if (blockType === 6) return 7; // Leaves
  if (blockType === 7) return 8; // Water
  return 3;
}

export class ChunkMesher {
  constructor() {
    this.atlas = createTextureAtlas();
    this.opaqueMaterial = new THREE.MeshBasicMaterial({
      map: this.atlas.texture,
      vertexColors: true
    });
     this.waterMaterial = new THREE.MeshBasicMaterial({
      map: this.atlas.texture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    });
  }

  generateGeometries(chunkData, cx, cz, getBlockAtWorldPos, aoEnabled = true, cullChunkBorders = true) {
    const opVerts = [], opColors = [], opUvs = [], opIdx = [];
    const waVerts = [], waColors = [], waUvs = [], waIdx = [];

    const cols = this.atlas.cols;
    const rows = this.atlas.rows;
    const padU = 0.0015;
    const padV = 0.006;

    for (let x = 0; x < CHUNK_SIZE; x++) {
      for (let y = 0; y < CHUNK_HEIGHT; y++) {
        for (let z = 0; z < CHUNK_SIZE; z++) {
          const index = x * CHUNK_HEIGHT * CHUNK_SIZE + y * CHUNK_SIZE + z;
          const blockType = chunkData[index];
          if (blockType === 0) continue;

          const isWater = blockType === 7;
          const verts = isWater ? waVerts : opVerts;
          const colors = isWater ? waColors : opColors;
          const uvs = isWater ? waUvs : opUvs;
          const indices = isWater ? waIdx : opIdx;

          for (let f = 0; f < 6; f++) {
            const face = FACES[f];
            const nx = x + face.dx;
            const ny = y + face.dy;
            const nz = z + face.dz;

            if (ny < 0) continue; // Never render bottom bedrock underside

            let neighbor = 0;
            if (ny >= CHUNK_HEIGHT) {
              neighbor = 0;
            } else if (nx >= 0 && nx < CHUNK_SIZE && nz >= 0 && nz < CHUNK_SIZE) {
              neighbor = chunkData[nx * CHUNK_HEIGHT * CHUNK_SIZE + ny * CHUNK_SIZE + nz];
            } else if (cullChunkBorders && getBlockAtWorldPos) {
              neighbor = getBlockAtWorldPos(cx * CHUNK_SIZE + nx, ny, cz * CHUNK_SIZE + nz);
            }

            // Visibility rules:
            // - Water only renders faces touching Air (0)
            // - Solid blocks render faces touching Air (0) OR Water (7) so underwater terrain is visible!
            if (isWater) {
              if (neighbor !== 0) continue;
            } else {
              if (neighbor !== 0 && neighbor !== 7) continue;
            }

            const tileIdx = getTileIndex(blockType, f);
            const col = tileIdx % cols;
            const row = Math.floor(tileIdx / cols);
            const u0 = col / cols + padU;
            const u1 = (col + 1) / cols - padU;
            const v0 = 1 - (row + 1) / rows + padV;
            const v1 = 1 - row / rows - padV;

            const startIndex = verts.length / 3;
            const c = face.c;
            const shade = face.shade;

            for (let i = 0; i < 24; i += 6) {
              let vy = y + c[i + 1];
              // Lower top water surface slightly like Minecraft
              if (isWater && c[i + 1] === 1) vy -= 0.12;

              verts.push(x + c[i], vy, z + c[i + 2]);

              const mult = shade * (aoEnabled && !isWater ? c[i + 3] : 1.0);
              colors.push(mult, mult, mult);

              const u = c[i + 4] === 0 ? u0 : u1;
              const v = c[i + 5] === 0 ? v0 : v1;
              uvs.push(u, v);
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
      geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return geo;
    };

    return {
      opaqueGeo: buildGeo(opVerts, opColors, opUvs, opIdx),
      waterGeo: buildGeo(waVerts, waColors, waUvs, waIdx)
    };
  }
}
