import * as THREE from 'three';

function makePixelTex(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Classic Minecraft Steve skin textures (matching the user's reference image)
function createSteveSkinMaterials() {
  const hairTex = makePixelTex(8, 8, (ctx) => {
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 3 === 0 ? '#2e1c0f' : '#3d2614';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const faceTex = makePixelTex(8, 8, (ctx) => {
    // Base tanned skin
    ctx.fillStyle = '#b87d56';
    ctx.fillRect(0, 0, 8, 8);
    // Hairline + sideburns
    ctx.fillStyle = '#382212';
    ctx.fillRect(0, 0, 8, 2);
    ctx.fillRect(0, 2, 1, 2);
    ctx.fillRect(7, 2, 1, 2);
    // Eyes (white + indigo pupils)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1, 4, 1, 1);
    ctx.fillRect(6, 4, 1, 1);
    ctx.fillStyle = '#3c349c';
    ctx.fillRect(2, 4, 1, 1);
    ctx.fillRect(5, 4, 1, 1);
    // Nose
    ctx.fillStyle = '#8f5938';
    ctx.fillRect(3, 5, 2, 1);
    // Classic Steve goatee / beard
    ctx.fillStyle = '#5c3720';
    ctx.fillRect(2, 6, 4, 2);
    ctx.fillStyle = '#9e6440';
    ctx.fillRect(3, 6, 2, 1);
  });

  const headSideTex = makePixelTex(8, 8, (ctx) => {
    ctx.fillStyle = '#b87d56';
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = '#382212';
    ctx.fillRect(0, 0, 8, 3);
    ctx.fillRect(0, 3, 3, 2);
  });

  const torsoFrontTex = makePixelTex(8, 12, (ctx) => {
    // Cyan/teal shirt with slight pixel texture
    for (let y = 0; y < 12; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 3 === 0 ? '#009696' : '#00a8a8';
        ctx.fillRect(x, y, 1, 1);
      }
    }
    // V-neck collar showing skin
    ctx.fillStyle = '#b87d56';
    ctx.fillRect(3, 0, 2, 2);
    ctx.fillStyle = '#96613e';
    ctx.fillRect(2, 0, 1, 1);
    ctx.fillRect(5, 0, 1, 1);
    // Untucked hem detail
    ctx.fillStyle = '#007d7d';
    ctx.fillRect(0, 11, 8, 1);
  });

  const torsoSolidTex = makePixelTex(8, 12, (ctx) => {
    for (let y = 0; y < 12; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 3 === 0 ? '#009494' : '#00a6a6';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const armSideTex = makePixelTex(4, 12, (ctx) => {
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        ctx.fillStyle = y === 3 ? '#008a8a' : '#00a8a8';
        ctx.fillRect(x, y, 1, 1);
      }
    }
    for (let y = 4; y < 12; y++) {
      for (let x = 0; x < 4; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#b87d56' : '#a86f49';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const legSideTex = makePixelTex(4, 12, (ctx) => {
    // Deep indigo pants
    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 4; x++) {
        ctx.fillStyle = (x + y) % 3 === 0 ? '#2c2980' : '#38349c';
        ctx.fillRect(x, y, 1, 1);
      }
    }
    // Gray shoes
    for (let y = 10; y < 12; y++) {
      for (let x = 0; x < 4; x++) {
        ctx.fillStyle = y === 10 ? '#5c5c5c' : '#454545';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });

  const headSideMat = new THREE.MeshBasicMaterial({ map: headSideTex });
  const hairMat = new THREE.MeshBasicMaterial({ map: hairTex });
  const skinBottomMat = new THREE.MeshBasicMaterial({ color: 0xa66d48 });
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTex });

  // PlayerRig faces -Z, so face is on -Z (index 5)
  const headMats = [headSideMat, headSideMat, hairMat, skinBottomMat, hairMat, faceMat];

  const torsoSideMat = new THREE.MeshBasicMaterial({ map: torsoSolidTex });
  const torsoFrontMat = new THREE.MeshBasicMaterial({ map: torsoFrontTex });
  const torsoMats = [torsoSideMat, torsoSideMat, torsoSideMat, torsoSideMat, torsoSideMat, torsoFrontMat];

  const armMat = new THREE.MeshBasicMaterial({ map: armSideTex });
  const legMat = new THREE.MeshBasicMaterial({ map: legSideTex });

  return { headMats, torsoMats, armMat, legMat };
}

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

    const headGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const torsoGeo = new THREE.BoxGeometry(0.5, 0.75, 0.25);
    const limbGeo = new THREE.BoxGeometry(0.25, 0.75, 0.25);
    const heldBlockGeo = new THREE.BoxGeometry(0.26, 0.26, 0.26);

    const skin = createSteveSkinMaterials();
    this.headMats = skin.headMats;
    this.torsoMats = skin.torsoMats;
    this.armMat = skin.armMat;
    this.legMat = skin.legMat;
    this.hurtMat = new THREE.MeshBasicMaterial({ color: 0xff4444 });

    // Head
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 1.5, 0);
    this.headMesh = new THREE.Mesh(headGeo, this.headMats);
    this.headMesh.position.set(0, 0.25, 0);
    this.headPivot.add(this.headMesh);
    this.bodyGroup.add(this.headPivot);

    // Torso
    this.torsoMesh = new THREE.Mesh(torsoGeo, this.torsoMats);
    this.torsoMesh.position.set(0, 1.125, 0);
    this.bodyGroup.add(this.torsoMesh);

    // Left Arm
    this.leftArmPivot = new THREE.Group();
    this.leftArmPivot.position.set(0.375, 1.45, 0);
    this.leftArmMesh = new THREE.Mesh(limbGeo, this.armMat);
    this.leftArmMesh.position.set(0, -0.325, 0);
    this.leftArmPivot.add(this.leftArmMesh);
    this.bodyGroup.add(this.leftArmPivot);

    // Right Arm + held block
    this.rightArmPivot = new THREE.Group();
    this.rightArmPivot.position.set(-0.375, 1.45, 0);
    this.rightArmMesh = new THREE.Mesh(limbGeo, this.armMat);
    this.rightArmMesh.position.set(0, -0.325, 0);
    this.rightArmPivot.add(this.rightArmMesh);

    this.heldBlockMat = new THREE.MeshBasicMaterial({
      map: atlas?.texture || null,
      color: 0xffffff,
      alphaTest: 0.5
    });
    this.heldBlockMesh = new THREE.Mesh(heldBlockGeo, this.heldBlockMat);
    this.heldBlockMesh.position.set(0, -0.62, -0.14);
    this.heldBlockMesh.visible = false;
    this.rightArmPivot.add(this.heldBlockMesh);
    this.bodyGroup.add(this.rightArmPivot);

    // Legs
    this.leftLegPivot = new THREE.Group();
    this.leftLegPivot.position.set(0.125, 0.75, 0);
    this.leftLegMesh = new THREE.Mesh(limbGeo, this.legMat);
    this.leftLegMesh.position.set(0, -0.375, 0);
    this.leftLegPivot.add(this.leftLegMesh);
    this.bodyGroup.add(this.leftLegPivot);

    this.rightLegPivot = new THREE.Group();
    this.rightLegPivot.position.set(-0.125, 0.75, 0);
    this.rightLegMesh = new THREE.Mesh(limbGeo, this.legMat);
    this.rightLegMesh.position.set(0, -0.375, 0);
    this.rightLegPivot.add(this.rightLegMesh);
    this.bodyGroup.add(this.rightLegPivot);

    this.nameTag = createNameTagSprite(username);
    this.nameTag.position.set(0, 2.28, 0);
    this.root.add(this.nameTag);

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

    const tileMap = {
      1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7,
      8: 9, 9: 10, 10: 11, 11: 12, 13: 13,
      14: 16, 15: 17, 16: 18, 17: 19, 18: 20, 19: 21, 20: 22, 21: 23,
      22: 25, 23: 26, 24: 27, 25: 28, 26: 29, 29: 32, 30: 33, 31: 34, 32: 35, 35: 38, 36: 39, 101: 17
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
    this.headMesh.material = flashing ? this.hurtMat : this.headMats;
    this.torsoMesh.material = flashing ? this.hurtMat : this.torsoMats;
    this.leftArmMesh.material = flashing ? this.hurtMat : this.armMat;
    this.rightArmMesh.material = flashing ? this.hurtMat : this.armMat;
    this.leftLegMesh.material = flashing ? this.hurtMat : this.legMat;
    this.rightLegMesh.material = flashing ? this.hurtMat : this.legMat;
  }

  update(dt, yaw, pitch, horizSpeed, grounded, flyMode) {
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
