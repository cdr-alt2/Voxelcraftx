import * as THREE from 'three';

export class VoxelRaycaster {
  constructor(scene, getBlockAtWorldPos) {
    this.getBlockAtWorldPos = getBlockAtWorldPos;
    this.maxDistance = 6.0;

    // Crisp black wireframe cube highlight like Minecraft
    const boxGeo = new THREE.BoxGeometry(1.004, 1.004, 1.004);
    const edges = new THREE.EdgesGeometry(boxGeo);
    this.highlightMesh = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.65 })
    );
    this.highlightMesh.visible = false;
    scene.add(this.highlightMesh);

    this.dir = new THREE.Vector3();
    this.hitResult = { hit: false, x: 0, y: 0, z: 0, nx: 0, ny: 0, nz: 0, blockId: 0 };
  }

  // Fast 3D DDA voxel traversal (zero allocations per frame)
  update(camera) {
    camera.getWorldDirection(this.dir);
    const ox = camera.position.x;
    const oy = camera.position.y;
    const oz = camera.position.z;

    let x = Math.floor(ox);
    let y = Math.floor(oy);
    let z = Math.floor(oz);

    const stepX = this.dir.x >= 0 ? 1 : -1;
    const stepY = this.dir.y >= 0 ? 1 : -1;
    const stepZ = this.dir.z >= 0 ? 1 : -1;

    const tDeltaX = this.dir.x !== 0 ? Math.abs(1 / this.dir.x) : 1e30;
    const tDeltaY = this.dir.y !== 0 ? Math.abs(1 / this.dir.y) : 1e30;
    const tDeltaZ = this.dir.z !== 0 ? Math.abs(1 / this.dir.z) : 1e30;

    let tMaxX = this.dir.x !== 0 ? ((this.dir.x > 0 ? x + 1 - ox : ox - x) * tDeltaX) : 1e30;
    let tMaxY = this.dir.y !== 0 ? ((this.dir.y > 0 ? y + 1 - oy : oy - y) * tDeltaY) : 1e30;
    let tMaxZ = this.dir.z !== 0 ? ((this.dir.z > 0 ? z + 1 - oz : oz - z) * tDeltaZ) : 1e30;

    let nx = 0, ny = 0, nz = 0;
    let dist = 0;

    while (dist <= this.maxDistance) {
      const id = this.getBlockAtWorldPos(x, y, z);
      if (id > 0 && id !== 7) {
        this.hitResult.hit = true;
        this.hitResult.x = x;
        this.hitResult.y = y;
        this.hitResult.z = z;
        this.hitResult.nx = nx;
        this.hitResult.ny = ny;
        this.hitResult.nz = nz;
        this.hitResult.blockId = id;

        this.highlightMesh.position.set(x + 0.5, y + 0.5, z + 0.5);
        this.highlightMesh.visible = true;
        return this.hitResult;
      }

      if (tMaxX < tMaxY) {
        if (tMaxX < tMaxZ) {
          dist = tMaxX;
          x += stepX;
          tMaxX += tDeltaX;
          nx = -stepX; ny = 0; nz = 0;
        } else {
          dist = tMaxZ;
          z += stepZ;
          tMaxZ += tDeltaZ;
          nx = 0; ny = 0; nz = -stepZ;
        }
      } else {
        if (tMaxY < tMaxZ) {
          dist = tMaxY;
          y += stepY;
          tMaxY += tDeltaY;
          nx = 0; ny = -stepY; nz = 0;
        } else {
          dist = tMaxZ;
          z += stepZ;
          tMaxZ += tDeltaZ;
          nx = 0; ny = 0; nz = -stepZ;
        }
      }
    }

    this.hitResult.hit = false;
    this.highlightMesh.visible = false;
    return this.hitResult;
  }
}
