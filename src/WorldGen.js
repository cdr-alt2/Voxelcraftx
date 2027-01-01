export const CHUNK_SIZE = 16;
export const CHUNK_HEIGHT = 64;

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

  generateChunk(cx, cz) {
    const chunk = new Uint8Array(CHUNK_SIZE * CHUNK_HEIGHT * CHUNK_SIZE);
    const waterLevel = 18;

    for (let x = 0; x < CHUNK_SIZE; x++) {
      for (let z = 0; z < CHUNK_SIZE; z++) {
        const wx = cx * CHUNK_SIZE + x;
        const wz = cz * CHUNK_SIZE + z;

        const n1 = this.noise2D(wx * 0.025, wz * 0.025);
        const n2 = this.noise2D(wx * 0.08, wz * 0.08) * 0.35;
        const height = Math.max(6, Math.min(54, Math.floor(14 + (n1 + n2) * 24)));

        for (let y = 0; y < CHUNK_HEIGHT; y++) {
          const idx = x * CHUNK_HEIGHT * CHUNK_SIZE + y * CHUNK_SIZE + z;

          if (y === 0) {
            chunk[idx] = 8; // Bedrock
            continue;
          }

          if (y > height) {
            chunk[idx] = y <= waterLevel ? 7 : 0;
            continue;
          }

          // Carve 3D underground caves (avoid breaking right under ocean floor)
          if (y < height - 2 && !(height <= waterLevel && y > height - 5)) {
            const cave1 = this.noise3D(wx * 0.065, y * 0.09, wz * 0.065);
            const cave2 = this.noise3D(wx * 0.13 + 50, y * 0.15, wz * 0.13 + 50);
            if (cave1 > 0.66 && cave2 > 0.45) {
              chunk[idx] = 0; // Air cave
              continue;
            }
          }

          if (y === height) {
            chunk[idx] = height <= waterLevel + 1 ? 4 : 1; // Sand or Grass
          } else if (y >= height - 3) {
            chunk[idx] = 2; // Dirt
          } else {
            // Stone + Ores
            const oreRoll = this.hash3D(wx, y, wz);
            if (y < 12 && oreRoll > 0.988) chunk[idx] = 11; // Diamond
            else if (y < 32 && oreRoll > 0.972) chunk[idx] = 10; // Iron
            else if (oreRoll > 0.955) chunk[idx] = 9; // Coal
            else chunk[idx] = 3; // Stone
          }
        }
      }
    }

    // Place trees on surface grass
    for (let t = 0; t < 3; t++) {
      const tx = 3 + Math.floor(this.hash3D(cx * 17 + t, 1, cz * 31) * 10);
      const tz = 3 + Math.floor(this.hash3D(cx * 43, 2, cz * 19 + t) * 10);

      let topY = CHUNK_HEIGHT - 1;
      while (topY > 0 && chunk[tx * CHUNK_HEIGHT * CHUNK_SIZE + topY * CHUNK_SIZE + tz] === 0) {
        topY--;
      }

      if (chunk[tx * CHUNK_HEIGHT * CHUNK_SIZE + topY * CHUNK_SIZE + tz] === 1) {
        const trunkH = 4;
        for (let h = 1; h <= trunkH; h++) {
          if (topY + h < CHUNK_HEIGHT) {
            chunk[tx * CHUNK_HEIGHT * CHUNK_SIZE + (topY + h) * CHUNK_SIZE + tz] = 5;
          }
        }
        for (let lx = -2; lx <= 2; lx++) {
          for (let lz = -2; lz <= 2; lz++) {
            for (let ly = 0; ly <= 2; ly++) {
              if (Math.abs(lx) + Math.abs(lz) + ly <= 3) {
                const ny = topY + trunkH + ly;
                if (ny < CHUNK_HEIGHT) {
                  const lIdx = (tx + lx) * CHUNK_HEIGHT * CHUNK_SIZE + ny * CHUNK_SIZE + (tz + lz);
                  if (chunk[lIdx] === 0) chunk[lIdx] = 6;
                }
              }
            }
          }
        }
      }
    }

    return chunk;
  }
}
