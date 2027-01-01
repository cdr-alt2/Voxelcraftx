import * as THREE from 'three';

export class HandViewModel {
  constructor(camera, atlas) {
    this.camera = camera;
    this.atlas = atlas;
    this.currentBlockId = -1;

    // Animation timers
    this.swingProgress = 0;
    this.isSwinging = false;
    this.bobTime = 0;
    this.equipProgress = 1;

    // Anchor pivot attached to bottom-right of camera view
    this.pivot = new THREE.Group();
    this.pivot.position.set(0.55, -0.45, -0.75);
    this.camera.add(this.pivot);

    // 1. Classic Minecraft Steve Arm (shown when an empty hotbar slot is selected)
    const armGeo = new THREE.BoxGeometry(0.22, 0.22, 0.65);
    const armMat = new THREE.MeshBasicMaterial({ color: 0xc6865c });
    this.armMesh = new THREE.Mesh(armGeo, armMat);
    this.armMesh.position.set(0.05, -0.05, 0.05);
    this.armMesh.rotation.set(0.35, -0.45, 0.2);
    this.pivot.add(this.armMesh);

    // 2. Held 3D Block Mesh (shown when a block slot is selected)
    const blockGeo = new THREE.BoxGeometry(0.34, 0.34, 0.34);
    this.blockMaterials = {};

    // Map block ID -> [Right(+X), Left(-X), Top(+Y), Bottom(-Y), Front(+Z), Back(-Z)] atlas tiles
    const faceTiles = {
      1: new Array(1, 1, 0, 2, 1, 1),       // Grass
      2: new Array(2, 2, 2, 2, 2, 2),       // Dirt
      3: new Array(3, 3, 3, 3, 3, 3),       // Stone
      4: new Array(4, 4, 4, 4, 4, 4),       // Sand
      5: new Array(5, 5, 6, 6, 5, 5),       // Wood
      6: new Array(7, 7, 7, 7, 7, 7),       // Leaves
      9: new Array(10, 10, 10, 10, 10, 10), // Coal Ore
      10: new Array(11, 11, 11, 11, 11, 11),// Iron Ore
      11: new Array(12, 12, 12, 12, 12, 12) // Diamond Ore
    };


    const faceShades = [0.85, 0.85, 1.0, 0.72, 0.92, 0.92];

    for (const [id, tiles] of Object.entries(faceTiles)) {
      this.blockMaterials[id] = tiles.map((tileIdx, faceIdx) => {
        const tex = atlas.texture.clone();
        tex.needsUpdate = true;
        const col = tileIdx % atlas.cols;
        const row = Math.floor(tileIdx / atlas.cols);
        tex.repeat.set(1 / atlas.cols, 1 / atlas.rows);
        tex.offset.set(col / atlas.cols, 1 - (row + 1) / atlas.rows);
        const shade = faceShades[faceIdx];
        return new THREE.MeshBasicMaterial({
          map: tex,
          color: new THREE.Color(shade, shade, shade)
        });
      });
    }

    this.blockMesh = new THREE.Mesh(blockGeo, this.blockMaterials[1]);
    this.blockMesh.rotation.set(0.15, Math.PI / 4, -0.08);
    this.pivot.add(this.blockMesh);

    this.setHeldBlock(1);
  }

  setHeldBlock(blockId) {
    if (blockId === this.currentBlockId) return;
    this.currentBlockId = blockId;
    this.equipProgress = 0;

    if (blockId > 0 && this.blockMaterials[blockId]) {
      this.armMesh.visible = false;
      this.blockMesh.visible = true;
      this.blockMesh.material = this.blockMaterials[blockId];
    } else {
      this.armMesh.visible = true;
      this.blockMesh.visible = false;
    }
  }

  swing() {
    this.isSwinging = true;
    this.swingProgress = 0;
  }

  update(dt, selectedBlockId, horizontalSpeed, isGrounded, flyMode) {
    this.setHeldBlock(selectedBlockId);

    // Equip pop-up animation when switching hotbar slots
    if (this.equipProgress < 1) {
      this.equipProgress = Math.min(1, this.equipProgress + dt * 7);
    }

    // Walk view-bobbing
    if (!flyMode && isGrounded && horizontalSpeed > 0.4) {
      this.bobTime += dt * horizontalSpeed * 2.1;
    } else {
      this.bobTime += dt * 1.2; // Gentle idle breathing sway
    }

    const bobAmp = (!flyMode && isGrounded && horizontalSpeed > 0.4) ? 0.025 : 0.004;
    const bobX = Math.cos(this.bobTime * 0.5) * bobAmp;
    const bobY = Math.abs(Math.sin(this.bobTime)) * bobAmp;

    // Punch / break / place swing arc
    let swingPitch = 0;
    let swingYaw = 0;
    let swingOffsetZ = 0;

    if (this.isSwinging) {
      this.swingProgress += dt * 4.5;
      if (this.swingProgress >= 1) {
        this.swingProgress = 0;
        this.isSwinging = false;
      } else {
        const arc = Math.sin(this.swingProgress * Math.PI);
        swingPitch = -arc * 0.85;
        swingYaw = arc * 0.45;
        swingOffsetZ = -arc * 0.14;
      }
    }

    const equipDrop = (1 - this.equipProgress) * -0.28;

    this.pivot.position.set(
      0.55 + bobX,
      -0.45 - bobY + equipDrop,
      -0.75 + swingOffsetZ
    );
    this.pivot.rotation.set(swingPitch, swingYaw, -swingYaw * 0.4);
  }
}
