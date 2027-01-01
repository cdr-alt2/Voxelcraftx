import * as THREE from 'three';

function createNameTagSprite(name) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 48;
  const ctx = canvas.getContext('2d');
  ctx.font = 'bold 22px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const metrics = ctx.measureText(name);
  const padX = 14;
  const boxW = Math.min(244, Math.max(64, metrics.width + padX * 2));
  const boxX = (256 - boxW) / 2;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.fillRect(boxX, 8, boxW, 32);

  ctx.fillStyle = '#ffffff';
  ctx.fillText(name, 128, 25, boxW - 12);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;

  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: true,
    depthWrite: false
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.2, 0.23, 1);
  return sprite;
}

export class PlayerRig {
  constructor(atlas, username = 'Player') {
    this.atlas = atlas;
    this.username = username;

    this.root = new THREE.Group();
    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    // Shared geometries (standard Minecraft proportions in meters, feet at y = 0)
    const headGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const torsoGeo = new THREE.BoxGeometry(0.5, 0.75, 0.25);
    const limbGeo = new THREE.BoxGeometry(0.25, 0.75, 0.25);
    const heldBlockGeo = new THREE.BoxGeometry(0.26, 0.26, 0.26);

    // Base materials (per-instance color/material swap for hurt flash)
    this.skinMat = new THREE.MeshBasicMaterial({ color: 0xc6865c });
    this.shirtMat = new THREE.MeshBasicMaterial({ color: 0x3898c8 });
    this.pantsMat = new THREE.MeshBasicMaterial({ color: 0x36489e });
    this.hurtMat = new THREE.MeshBasicMaterial({ color: 0xff4444 });

    // Head (pivot at neck y = 1.5)
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 1.5, 0);
    this.headMesh = new THREE.Mesh(headGeo, this.skinMat);
    this.headMesh.position.set(0, 0.25, 0);
    this.headPivot.add(this.headMesh);
    this.bodyGroup.add(this.headPivot);

    // Torso (y = 0.75 to 1.5)
    this.torsoMesh = new THREE.Mesh(torsoGeo, this.shirtMat);
    this.torsoMesh.position.set(0, 1.125, 0);
    this.bodyGroup.add(this.torsoMesh);

    // Left Arm (pivot at shoulder y = 1.45, x = +0.375)
    this.leftArmPivot = new THREE.Group();
    this.leftArmPivot.position.set(0.375, 1.45, 0);
    this.leftArmMesh = new THREE.Mesh(limbGeo, this.skinMat);
    this.leftArmMesh.position.set(0, -0.325, 0);
    this.leftArmPivot.add(this.leftArmMesh);
    this.bodyGroup.add(this.leftArmPivot);

    // Right Arm (pivot at shoulder y = 1.45, x = -0.375) + held block mount
    this.rightArmPivot = new THREE.Group();
    this.rightArmPivot.position.set(-0.375, 1.45, 0);
    this.rightArmMesh = new THREE.Mesh(limbGeo, this.skinMat);
    this.rightArmMesh.position.set(0, -0.325, 0);
    this.rightArmPivot.add(this.rightArmMesh);

    this.heldBlockMat = new THREE.MeshBasicMaterial({
      map: atlas?.texture || null,
      color: 0xffffff
    });
    this.heldBlockMesh = new THREE.Mesh(heldBlockGeo, this.heldBlockMat);
    this.heldBlockMesh.position.set(0, -0.62, -0.14);
    this.heldBlockMesh.visible = false;
    this.rightArmPivot.add(this.heldBlockMesh);
    this.bodyGroup.add(this.rightArmPivot);

    // Left & Right Legs (pivots at hip y = 0.75)
    this.leftLegPivot = new THREE.Group();
    this.leftLegPivot.position.set(0.125, 0.75, 0);
    this.leftLegMesh = new THREE.Mesh(limbGeo, this.pantsMat);
    this.leftLegMesh.position.set(0, -0.375, 0);
    this.leftLegPivot.add(this.leftLegMesh);
    this.bodyGroup.add(this.leftLegPivot);

    this.rightLegPivot = new THREE.Group();
    this.rightLegPivot.position.set(-0.125, 0.75, 0);
    this.rightLegMesh = new THREE.Mesh(limbGeo, this.pantsMat);
    this.rightLegMesh.position.set(0, -0.375, 0);
    this.rightLegPivot.add(this.rightLegMesh);
    this.bodyGroup.add(this.rightLegPivot);

    // Nametag
    this.nameTag = createNameTagSprite(username);
    this.nameTag.position.set(0, 2.28, 0);
    this.root.add(this.nameTag);

    // Animation state
    this.walkPhase = 0;
    this.swingTimer = 0;
    this.isSwinging = false;
    this.hurtTimer = 0;
    this.heldBlockId = 0;
  }

  setHeldBlock(blockId) {
    if (blockId === this.heldBlockId) return;
    this.heldBlockId = blockId;

    if (!blockId || blockId <= 0 || !this.atlas) {
      this.heldBlockMesh.visible = false;
      return;
    }

    // Matches HandViewModel / ChunkMesher atlas indices[cite: 1, 7, 12]
    const tileMap = {
      1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7,
      8: 9, 9: 10, 10: 11, 11: 12
    };
    const tileIdx = tileMap[blockId];
    if (tileIdx === undefined) {
      this.heldBlockMesh.visible = false;
      return;
    }

    const col = tileIdx % this.atlas.cols;
    const row = Math.floor(tileIdx / this.atlas.cols);
    const uvAttr = this.heldBlockMesh.geometry.attributes.uv;
    const u0 = col / this.atlas.cols + 0.0015;
    const u1 = (col + 1) / this.atlas.cols - 0.0015;
    const v0 = 1 - (row + 1) / this.atlas.rows + 0.006;
    const v1 = 1 - row / this.atlas.rows - 0.006;

    // BoxGeometry UVs: 4 verts per face
    for (let f = 0; f < 6; f++) {
      const base = f * 4;
      uvAttr.setXY(base + 0, u0, v1);
      uvAttr.setXY(base + 1, u1, v1);
      uvAttr.setXY(base + 2, u0, v0);
      uvAttr.setXY(base + 3, u1, v0);
    }
    uvAttr.needsUpdate = true;
    this.heldBlockMesh.visible = true;
  }

  triggerSwing() {
    this.isSwinging = true;
    this.swingTimer = 0;
  }

  triggerHurt(duration = 0.5) {
    this.hurtTimer = duration;
    this.applyHurtVisual(true);
  }

  applyHurtVisual(flashing) {
    this.headMesh.material = flashing ? this.hurtMat : this.skinMat;
    this.torsoMesh.material = flashing ? this.hurtMat : this.shirtMat;
    this.leftArmMesh.material = flashing ? this.hurtMat : this.skinMat;
    this.rightArmMesh.material = flashing ? this.hurtMat : this.skinMat;
    this.leftLegMesh.material = flashing ? this.hurtMat : this.pantsMat;
    this.rightLegMesh.material = flashing ? this.hurtMat : this.pantsMat;
  }

  update(dt, yaw, pitch, horizSpeed, grounded, flyMode) {
    // Player camera yaw faces -Z when yaw = 0; align rig forward with yaw[cite: 11]
    this.root.rotation.y = yaw;
    this.headPivot.rotation.x = pitch;

    if (this.hurtTimer > 0) {
      this.hurtTimer = Math.max(0, this.hurtTimer - dt);
      if (this.hurtTimer === 0) this.applyHurtVisual(false);
    }

    if (!flyMode && grounded && horizSpeed > 0.35) {
      this.walkPhase += dt * Math.min(horizSpeed * 2.2, 16);
      const swing = Math.sin(this.walkPhase) * 0.65;
      this.leftLegPivot.rotation.x = swing;
      this.rightLegPivot.rotation.x = -swing;
      this.leftArmPivot.rotation.x = -swing * 0.75;
      if (!this.isSwinging) {
        this.rightArmPivot.rotation.x = swing * 0.75;
      }
    } else {
      this.leftLegPivot.rotation.x = 0;
      this.rightLegPivot.rotation.x = 0;
      this.leftArmPivot.rotation.x = flyMode ? 0.25 : 0;
      if (!this.isSwinging) {
        this.rightArmPivot.rotation.x = flyMode ? -0.25 : 0;
      }
    }

    if (this.isSwinging) {
      this.swingTimer += dt * 4.5;
      if (this.swingTimer >= 1) {
        this.isSwinging = false;
        this.swingTimer = 0;
        this.rightArmPivot.rotation.x = 0;
      } else {
        const arc = Math.sin(this.swingTimer * Math.PI);
        this.rightArmPivot.rotation.x = -arc * 1.35;
      }
    }
  }

  dispose() {
    if (this.nameTag?.material?.map) this.nameTag.material.map.dispose();
    if (this.nameTag?.material) this.nameTag.material.dispose();
    if (this.heldBlockMat) this.heldBlockMat.dispose();
  }
}