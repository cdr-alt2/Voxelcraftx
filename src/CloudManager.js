import * as THREE from 'three';

export class CloudManager {
  constructor(scene) {
    this.count = 48;
    const geo = new THREE.BoxGeometry(1, 3.2, 1);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.82
    });

    this.mesh = new THREE.InstancedMesh(geo, mat, this.count);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);

    this.clouds = new Array();
    this.dummy = new THREE.Object3D();

    for (let i = 0; i < this.count; i++) {
      this.clouds.push({
        ox: (Math.random() - 0.5) * 420,
        oz: (Math.random() - 0.5) * 420,
        sx: 12 + Math.floor(Math.random() * 20),
        sz: 8 + Math.floor(Math.random() * 14)
      });
    }
  }

  update(dt, playerPos) {
    for (let i = 0; i < this.count; i++) {
      const c = this.clouds[i];
      c.ox += dt * 1.4;
      if (c.ox > 210) c.ox -= 420;

      const relZ = ((c.oz - playerPos.z + 210) % 420 + 420) % 420 - 210;
      this.dummy.position.set(playerPos.x + c.ox, 126, playerPos.z + relZ);
      this.dummy.scale.set(c.sx, 1, c.sz);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
