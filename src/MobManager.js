import * as THREE from 'three';
import { MAX_Y } from './WorldGen.js';

function makeTex(w, h, drawFn) {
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

function createMobMaterials() {
  // --- PIG ---
  const pigBodyTex = makeTex(8, 8, (ctx) => {
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 3 === 0 ? '#e895a5' : (x * y) % 5 === 0 ? '#f7b2c0' : '#f0a0b0';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
  const pigFaceTex = makeTex(8, 8, (ctx) => {
    ctx.fillStyle = '#f0a0b0';
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = '#e38d9e';
    ctx.fillRect(0, 0, 8, 1);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1, 3, 1, 1);
    ctx.fillRect(6, 3, 1, 1);
    ctx.fillStyle = '#141414';
    ctx.fillRect(0, 3, 1, 1);
    ctx.fillRect(7, 3, 1, 1);
  });
  const pigSnoutTex = makeTex(4, 3, (ctx) => {
    ctx.fillStyle = '#f4a8b8';
    ctx.fillRect(0, 0, 4, 3);
    ctx.fillStyle = '#c96f82';
    ctx.fillRect(0, 0, 4, 1);
    ctx.fillStyle = '#5c2834';
    ctx.fillRect(0, 1, 1, 1);
    ctx.fillRect(3, 1, 1, 1);
  });

  // --- SHEEP ---
  const sheepWoolTex = makeTex(8, 8, (ctx) => {
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#f2f2f2' : (x + y * 2) % 3 === 0 ? '#dedede' : '#e8e8e8';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
  const sheepFaceTex = makeTex(8, 8, (ctx) => {
    ctx.fillStyle = '#d4b59c';
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, 8, 2);
    ctx.fillRect(0, 2, 1, 2);
    ctx.fillRect(7, 2, 1, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1, 3, 1, 1);
    ctx.fillRect(6, 3, 1, 1);
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(2, 3, 1, 1);
    ctx.fillRect(5, 3, 1, 1);
    ctx.fillStyle = '#e09a9a';
    ctx.fillRect(3, 5, 2, 2);
  });

  // --- COW ---
  const cowBodyTex = makeTex(8, 8, (ctx) => {
    ctx.fillStyle = '#4a3222';
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = '#3b2619';
    ctx.fillRect(0, 0, 3, 3);
    ctx.fillRect(5, 5, 3, 3);
    ctx.fillStyle = '#dcdcdc';
    ctx.fillRect(4, 1, 3, 3);
    ctx.fillRect(1, 4, 3, 3);
  });
  const cowFaceTex = makeTex(8, 8, (ctx) => {
    ctx.fillStyle = '#4a3222';
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = '#d8d8d8';
    ctx.fillRect(3, 1, 2, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1, 3, 1, 1);
    ctx.fillRect(6, 3, 1, 1);
    ctx.fillStyle = '#141414';
    ctx.fillRect(0, 3, 1, 1);
    ctx.fillRect(7, 3, 1, 1);
    ctx.fillStyle = '#9c928c';
    ctx.fillRect(1, 5, 6, 3);
    ctx.fillStyle = '#2e2927';
    ctx.fillRect(2, 5, 1, 1);
    ctx.fillRect(5, 5, 1, 1);
  });

  // --- ZOMBIE ---
  const zombieSkinTex = makeTex(8, 8, (ctx) => {
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 3 === 0 ? '#4d783d' : (x * y) % 4 === 0 ? '#659452' : '#588547';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
  const zombieFaceTex = makeTex(8, 8, (ctx) => {
    ctx.fillStyle = '#588547';
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = '#3f6332';
    ctx.fillRect(0, 0, 8, 2);
    // Dark hollow zombie eyes
    ctx.fillStyle = '#121c10';
    ctx.fillRect(1, 3, 2, 1);
    ctx.fillRect(5, 3, 2, 1);
    // Nose & grimace
    ctx.fillStyle = '#3d5e30';
    ctx.fillRect(3, 4, 2, 1);
    ctx.fillStyle = '#2b4222';
    ctx.fillRect(2, 6, 4, 1);
  });
  const zombieShirtTex = makeTex(8, 10, (ctx) => {
    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 3 === 0 ? '#007373' : '#008787';
        ctx.fillRect(x, y, 1, 1);
      }
    }
    ctx.fillStyle = '#4d783d';
    ctx.fillRect(3, 0, 2, 2);
  });

  // --- SKELETON ---
  const skelBoneTex = makeTex(8, 8, (ctx) => {
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 3 === 0 ? '#bdbdbd' : '#d6d6d6';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
  const skelFaceTex = makeTex(8, 8, (ctx) => {
    ctx.fillStyle = '#d6d6d6';
    ctx.fillRect(0, 0, 8, 8);
    ctx.fillStyle = '#b5b5b5';
    ctx.fillRect(0, 0, 8, 1);
    // Skull eye sockets
    ctx.fillStyle = '#1c1c1c';
    ctx.fillRect(1, 3, 2, 2);
    ctx.fillRect(5, 3, 2, 2);
    // Nose cavity
    ctx.fillStyle = '#383838';
    ctx.fillRect(3, 5, 2, 1);
    // Jaw / teeth
    ctx.fillStyle = '#242424';
    ctx.fillRect(1, 6, 6, 1);
  });
  const skelRibTex = makeTex(8, 10, (ctx) => {
    ctx.fillStyle = '#525252';
    ctx.fillRect(0, 0, 8, 10);
    ctx.fillStyle = '#d4d4d4';
    ctx.fillRect(3, 0, 2, 10); // Spine
    ctx.fillRect(1, 1, 6, 1);
    ctx.fillRect(1, 3, 6, 1);
    ctx.fillRect(1, 5, 6, 1);
    ctx.fillRect(1, 7, 6, 1);
  });

  // --- CREEPER ---
  const creeperBodyTex = makeTex(8, 8, (ctx) => {
    const greens = ['#4ba83b', '#3d8f2f', '#5dc24a', '#2f7324', '#6bd158'];
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = greens[(x * 7 + y * 13) % greens.length];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  });
  const creeperFaceTex = makeTex(8, 8, (ctx) => {
    const greens = ['#4ba83b', '#3d8f2f', '#5dc24a', '#2f7324'];
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = greens[(x * 5 + y * 11) % greens.length];
        ctx.fillRect(x, y, 1, 1);
      }
    }
    // Iconic Minecraft Creeper Face!
    ctx.fillStyle = '#0d0d0d';
    ctx.fillRect(1, 2, 2, 2); // Left eye
    ctx.fillRect(5, 2, 2, 2); // Right eye
    ctx.fillRect(3, 4, 2, 2); // Center nose bridge
    ctx.fillRect(2, 5, 4, 2); // Mouth middle
    ctx.fillRect(2, 6, 1, 2); // Left frown corner
    ctx.fillRect(5, 6, 1, 2); // Right frown corner
  });

  const pigBodyMat = new THREE.MeshBasicMaterial({ map: pigBodyTex });
  const pigHeadMats = [pigBodyMat, pigBodyMat, pigBodyMat, pigBodyMat, new THREE.MeshBasicMaterial({ map: pigFaceTex }), pigBodyMat];
  const pigSnoutMat = new THREE.MeshBasicMaterial({ map: pigSnoutTex });

  const sheepBodyMat = new THREE.MeshBasicMaterial({ map: sheepWoolTex });
  const sheepLegMat = new THREE.MeshBasicMaterial({ color: 0xc9a88e });
  const sheepHeadMats = [sheepBodyMat, sheepBodyMat, sheepBodyMat, sheepLegMat, new THREE.MeshBasicMaterial({ map: sheepFaceTex }), sheepBodyMat];

  const cowBodyMat = new THREE.MeshBasicMaterial({ map: cowBodyTex });
  const cowLegMat = new THREE.MeshBasicMaterial({ color: 0x3b2619 });
  const cowHornMat = new THREE.MeshBasicMaterial({ color: 0x9e9e9e });
  const cowHeadMats = [cowBodyMat, cowBodyMat, cowBodyMat, cowLegMat, new THREE.MeshBasicMaterial({ map: cowFaceTex }), cowBodyMat];

  const zombieSkinMat = new THREE.MeshBasicMaterial({ map: zombieSkinTex });
  const zombieShirtMat = new THREE.MeshBasicMaterial({ map: zombieShirtTex });
  const zombiePantsMat = new THREE.MeshBasicMaterial({ color: 0x343085 });
  const zombieHeadMats = [zombieSkinMat, zombieSkinMat, zombieSkinMat, zombieSkinMat, new THREE.MeshBasicMaterial({ map: zombieFaceTex }), zombieSkinMat];

  const skelBoneMat = new THREE.MeshBasicMaterial({ map: skelBoneTex });
  const skelRibMat = new THREE.MeshBasicMaterial({ map: skelRibTex });
  const skelHeadMats = [skelBoneMat, skelBoneMat, skelBoneMat, skelBoneMat, new THREE.MeshBasicMaterial({ map: skelFaceTex }), skelBoneMat];
  const bowWoodMat = new THREE.MeshBasicMaterial({ color: 0x7a4e26 });
  const bowStringMat = new THREE.MeshBasicMaterial({ color: 0xe6e6e6 });

  const creeperBodyMat = new THREE.MeshBasicMaterial({ map: creeperBodyTex });
  const creeperHeadMats = [creeperBodyMat, creeperBodyMat, creeperBodyMat, creeperBodyMat, new THREE.MeshBasicMaterial({ map: creeperFaceTex }), creeperBodyMat];

  return {
    pigBodyMat, pigHeadMats, pigSnoutMat,
    sheepBodyMat, sheepHeadMats, sheepLegMat,
    cowBodyMat, cowHeadMats, cowLegMat, cowHornMat,
    zombieSkinMat, zombieShirtMat, zombiePantsMat, zombieHeadMats,
    skelBoneMat, skelRibMat, skelHeadMats, bowWoodMat, bowStringMat,
    creeperBodyMat, creeperHeadMats,
    hurtMat: new THREE.MeshBasicMaterial({ color: 0xff4444 }),
    flashWhiteMat: new THREE.MeshBasicMaterial({ color: 0xffffff })
  };
}

function isPassThroughBlock(id) {
  return id === 0 || id === 7 || id === 28 || id === 33 || (id >= 37 && id <= 40) || id === 43 || id === 44;
}

function isSightTransparent(id) {
  return isPassThroughBlock(id) || id === 6 || id === 17 || id === 19 || id === 21 || id === 25;
}

export class MobManager {
  constructor(scene, getBlockAtWorldPos, callbacks = {}) {
    this.scene = scene;
    this.getBlockAtWorldPos = getBlockAtWorldPos;
    this.callbacks = callbacks;
    this.mobs = [];
    this.arrows = [];
    this.explosionEffects = [];

    // Shared geometries
    this.bodyGeo = new THREE.BoxGeometry(0.75, 0.55, 1.05);
    this.cowBodyGeo = new THREE.BoxGeometry(0.82, 0.65, 1.18);
    this.headGeo = new THREE.BoxGeometry(0.48, 0.48, 0.48);
    this.snoutGeo = new THREE.BoxGeometry(0.24, 0.16, 0.12);
    this.hornGeo = new THREE.BoxGeometry(0.08, 0.18, 0.08);
    this.legGeo = new THREE.BoxGeometry(0.2, 0.38, 0.2);

    // Humanoid / Hostile geometries
    this.humanTorsoGeo = new THREE.BoxGeometry(0.5, 0.72, 0.26);
    this.humanLimbGeo = new THREE.BoxGeometry(0.22, 0.70, 0.22);
    this.skelLimbGeo = new THREE.BoxGeometry(0.12, 0.72, 0.12);
    this.creeperTorsoGeo = new THREE.BoxGeometry(0.5, 0.80, 0.28);
    this.creeperFootGeo = new THREE.BoxGeometry(0.24, 0.38, 0.24);

    // Arrow geometries/materials
    this.arrowShaftGeo = new THREE.BoxGeometry(0.05, 0.05, 0.75);
    this.arrowTipGeo = new THREE.BoxGeometry(0.09, 0.09, 0.12);
    this.arrowFletchGeo = new THREE.BoxGeometry(0.16, 0.16, 0.12);
    this.arrowShaftMat = new THREE.MeshBasicMaterial({ color: 0x8a5b2e });
    this.arrowTipMat = new THREE.MeshBasicMaterial({ color: 0x6b6b6b });
    this.arrowFletchMat = new THREE.MeshBasicMaterial({ color: 0xf2f2f2 });

    // Explosion particle geometry
    this.blastSphereGeo = new THREE.SphereGeometry(1, 12, 10);
    this.smokeGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);

    this.mats = createMobMaterials();
    this.rayOrigin = new THREE.Vector3();
    this.rayDir = new THREE.Vector3();

    // Collect every lit mob material with its original base color so daylight/night tint affects all mobs!
    const allMats = new Set();
    const collect = (m) => {
      if (Array.isArray(m)) m.forEach((x) => allMats.add(x));
      else if (m) allMats.add(m);
    };
    for (const [k, v] of Object.entries(this.mats)) {
      if (k === 'hurtMat' || k === 'flashWhiteMat') continue;
      collect(v);
    }
    this.litMaterials = Array.from(allMats).map((mat) => ({
      mat,
      base: mat.color.clone()
    }));
  }

  setAmbientTint(tintColor) {
    if (!tintColor) return;
    for (const entry of this.litMaterials) {
      entry.mat.color.copy(entry.base).multiply(tintColor);
    }
  }

  hasLineOfSight(x0, y0, z0, x1, y1, z1) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dz = z1 - z0;
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 0.5) return true;
    const steps = Math.ceil(dist / 0.35);
    const stepX = dx / steps;
    const stepY = dy / steps;
    const stepZ = dz / steps;
    for (let s = 1; s < steps; s++) {
      const bx = Math.floor(x0 + stepX * s);
      const by = Math.floor(y0 + stepY * s);
      const bz = Math.floor(z0 + stepZ * s);
      const id = this.getBlockAtWorldPos(bx, by, bz);
      if (!isSightTransparent(id)) return false;
    }
    return true;
  }

  isHostile(type) {
    return type === 'zombie' || type === 'skeleton' || type === 'creeper';
  }

  getBodyMat(type) {
    if (type === 'pig') return this.mats.pigBodyMat;
    if (type === 'cow') return this.mats.cowBodyMat;
    if (type === 'sheep') return this.mats.sheepBodyMat;
    if (type === 'zombie') return this.mats.zombieShirtMat;
    if (type === 'skeleton') return this.mats.skelRibMat;
    return this.mats.creeperBodyMat;
  }

  createMobMesh(type) {
    const group = new THREE.Group();
    const legs = [];

    if (type === 'zombie') {
      const body = new THREE.Mesh(this.humanTorsoGeo, this.mats.zombieShirtMat);
      body.position.y = 1.06;
      group.add(body);

      const head = new THREE.Mesh(this.headGeo, this.mats.zombieHeadMats);
      head.position.set(0, 1.66, 0);
      group.add(head);

      // Outstretched zombie arms (+Z forward)
      const armL = new THREE.Mesh(this.humanLimbGeo, this.mats.zombieSkinMat);
      armL.position.set(-0.36, 1.32, 0.28);
      armL.rotation.x = -Math.PI / 2.2;
      const armR = new THREE.Mesh(this.humanLimbGeo, this.mats.zombieSkinMat);
      armR.position.set(0.36, 1.32, 0.28);
      armR.rotation.x = -Math.PI / 2.2;
      group.add(armL, armR);

      const legL = new THREE.Mesh(this.humanLimbGeo, this.mats.zombiePantsMat);
      legL.position.set(-0.13, 0.35, 0);
      const legR = new THREE.Mesh(this.humanLimbGeo, this.mats.zombiePantsMat);
      legR.position.set(0.13, 0.35, 0);
      group.add(legL, legR);
      legs.push(legL, legR);
      return { group, legs, bodyMesh: body, headMesh: head };
    }

    if (type === 'skeleton') {
      const body = new THREE.Mesh(this.humanTorsoGeo, this.mats.skelRibMat);
      body.position.y = 1.08;
      group.add(body);

      const head = new THREE.Mesh(this.headGeo, this.mats.skelHeadMats);
      head.position.set(0, 1.68, 0);
      group.add(head);

      // Aiming bony arms + 3D Bow!
      const armL = new THREE.Mesh(this.skelLimbGeo, this.mats.skelBoneMat);
      armL.position.set(-0.32, 1.32, 0.26);
      armL.rotation.x = -Math.PI / 2.1;
      const armR = new THREE.Mesh(this.skelLimbGeo, this.mats.skelBoneMat);
      armR.position.set(0.32, 1.32, 0.26);
      armR.rotation.x = -Math.PI / 2.1;
      group.add(armL, armR);

      // 3D Bow held in right hand
      const bow = new THREE.Group();
      bow.position.set(0.32, 1.30, 0.62);
      const bowVert = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.56, 0.06), this.mats.bowWoodMat);
      const bowTop = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.14), this.mats.bowWoodMat);
      bowTop.position.set(0, 0.24, -0.06);
      const bowBot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.14), this.mats.bowWoodMat);
      bowBot.position.set(0, -0.24, -0.06);
      const bowStr = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.52, 0.02), this.mats.bowStringMat);
      bowStr.position.set(0, 0, -0.10);
      bow.add(bowVert, bowTop, bowBot, bowStr);
      group.add(bow);

      const legL = new THREE.Mesh(this.skelLimbGeo, this.mats.skelBoneMat);
      legL.position.set(-0.13, 0.36, 0);
      const legR = new THREE.Mesh(this.skelLimbGeo, this.mats.skelBoneMat);
      legR.position.set(0.13, 0.36, 0);
      group.add(legL, legR);
      legs.push(legL, legR);
      return { group, legs, bodyMesh: body, headMesh: head };
    }

    if (type === 'creeper') {
      const body = new THREE.Mesh(this.creeperTorsoGeo, this.mats.creeperBodyMat);
      body.position.y = 0.78;
      group.add(body);

      const head = new THREE.Mesh(this.headGeo, this.mats.creeperHeadMats);
      head.position.set(0, 1.42, 0);
      group.add(head);

      const offsets = [[-0.14, 0.19, 0.18], [0.14, 0.19, 0.18], [-0.14, 0.19, -0.18], [0.14, 0.19, -0.18]];
      for (const [ox, oy, oz] of offsets) {
        const foot = new THREE.Mesh(this.creeperFootGeo, this.mats.creeperBodyMat);
        foot.position.set(ox, oy, oz);
        group.add(foot);
        legs.push(foot);
      }
      return { group, legs, bodyMesh: body, headMesh: head };
    }

    // Passive quadrupeds (pig, sheep, cow)
    const isCow = type === 'cow';
    const isPig = type === 'pig';
    const bodyMat = this.getBodyMat(type);
    const headMats = isPig ? this.mats.pigHeadMats : isCow ? this.mats.cowHeadMats : this.mats.sheepHeadMats;
    const legMat = isPig ? this.mats.pigBodyMat : isCow ? this.mats.cowLegMat : this.mats.sheepLegMat;

    const body = new THREE.Mesh(isCow ? this.cowBodyGeo : this.bodyGeo, bodyMat);
    body.position.y = isCow ? 0.66 : 0.55;
    group.add(body);

    const head = new THREE.Mesh(this.headGeo, headMats);
    head.position.set(0, isCow ? 0.92 : 0.72, isCow ? 0.72 : 0.62);
    group.add(head);

    if (isPig) {
      const snout = new THREE.Mesh(this.snoutGeo, this.mats.pigSnoutMat);
      snout.position.set(0, 0.64, 0.90);
      group.add(snout);
    } else if (isCow) {
      const hornL = new THREE.Mesh(this.hornGeo, this.mats.cowHornMat);
      hornL.position.set(-0.22, 1.18, 0.68);
      const hornR = new THREE.Mesh(this.hornGeo, this.mats.cowHornMat);
      hornR.position.set(0.22, 1.18, 0.68);
      group.add(hornL, hornR);
    }

    const legY = isCow ? 0.22 : 0.19;
    const offsets = [[-0.22, legY, 0.35], [0.22, legY, 0.35], [-0.22, legY, -0.35], [0.22, legY, -0.35]];
    for (const [ox, oy, oz] of offsets) {
      const leg = new THREE.Mesh(this.legGeo, legMat);
      leg.position.set(ox, oy, oz);
      group.add(leg);
      legs.push(leg);
    }
    return { group, legs, bodyMesh: body, headMesh: head };
  }

  spawnType(type, pos) {
    const { group, legs, bodyMesh, headMesh } = this.createMobMesh(type);
    group.position.set(pos.x, pos.y, pos.z);
    this.scene.add(group);
    const hostile = this.isHostile(type);
    this.mobs.push({
      type,
      hostile,
      group,
      legs,
      bodyMesh,
      headMesh,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: Math.random() * Math.PI * 2,
      aiTimer: Math.random() * 2,
      moving: false,
      walkPhase: 0,
      hp: hostile ? 20 : 10,
      hurtTimer: 0,
      attackCooldown: 1.0,
      fuseTimer: 0,
      fuseStarted: false,
      sunBurnTimer: 0,
      losTimer: Math.random() * 0.2,
      cachedCanSee: false
    });
  }

  spawnNear(playerPos, count = 8, hostileOnly = false) {
    for (let i = 0; i < count; i++) {
      if (this.mobs.length >= 18) break;
      const angle = Math.random() * Math.PI * 2;
      const dist = (hostileOnly ? 16 : 10) + Math.random() * 20;
      const wx = Math.floor(playerPos.x + Math.cos(angle) * dist);
      const wz = Math.floor(playerPos.z + Math.sin(angle) * dist);

      let wy = MAX_Y - 2;
      while (wy > 62 && this.getBlockAtWorldPos(wx, wy, wz) === 0) wy--;
      const surface = this.getBlockAtWorldPos(wx, wy, wz);
      if (surface !== 1 && surface !== 4 && surface !== 22 && surface !== 3 && surface !== 14) continue;

      const r = Math.random();
      const type = hostileOnly
        ? (r < 0.38 ? 'zombie' : r < 0.72 ? 'skeleton' : 'creeper')
        : (r < 0.34 ? 'pig' : r < 0.67 ? 'sheep' : 'cow');
      this.spawnType(type, { x: wx + 0.5, y: wy + 1, z: wz + 0.5 });
    }
  }

  fireArrow(origin, targetPos) {
    const arrowGroup = new THREE.Group();
    const shaft = new THREE.Mesh(this.arrowShaftGeo, this.arrowShaftMat);
    const tip = new THREE.Mesh(this.arrowTipGeo, this.arrowTipMat);
    tip.position.z = 0.38;
    const fletch = new THREE.Mesh(this.arrowFletchGeo, this.arrowFletchMat);
    fletch.position.z = -0.34;
    arrowGroup.add(shaft, tip, fletch);
    arrowGroup.position.copy(origin);
    this.scene.add(arrowGroup);

    const dx = targetPos.x - origin.x;
    const dy = (targetPos.y + 1.15) - origin.y;
    const dz = targetPos.z - origin.z;
    const horizDist = Math.hypot(dx, dz) || 1;
    const speed = 22;
    const flightTime = horizDist / speed;
    const gravity = 16;

    // Ballistic arc compensation + subtle skeleton inaccuracy
    const spread = 0.04;
    const vx = (dx / flightTime) + (Math.random() - 0.5) * speed * spread;
    const vz = (dz / flightTime) + (Math.random() - 0.5) * speed * spread;
    const vy = (dy + 0.5 * gravity * flightTime * flightTime) / flightTime + (Math.random() - 0.5) * 0.6;

    this.arrows.push({
      mesh: arrowGroup,
      vx, vy, vz,
      stuck: false,
      age: 0
    });
    this.callbacks.onArrowShoot?.();
  }

  spawnExplosionEffect(pos) {
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xffcc66,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    const sphere = new THREE.Mesh(this.blastSphereGeo, sphereMat);
    sphere.position.copy(pos);
    sphere.scale.setScalar(0.5);
    this.scene.add(sphere);

    const particles = [];
    for (let i = 0; i < 26; i++) {
      const isFire = i < 10;
      const mat = new THREE.MeshBasicMaterial({
        color: isFire ? (i % 2 === 0 ? 0xff7711 : 0xffdd44) : (i % 2 === 0 ? 0x555555 : 0x888888),
        transparent: true,
        opacity: 0.92
      });
      const mesh = new THREE.Mesh(this.smokeGeo, mat);
      mesh.position.copy(pos);
      const a = Math.random() * Math.PI * 2;
      const el = (Math.random() - 0.2) * Math.PI * 0.65;
      const spd = 4 + Math.random() * 9;
      this.scene.add(mesh);
      particles.push({
        mesh,
        vx: Math.cos(a) * Math.cos(el) * spd,
        vy: Math.sin(el) * spd + 3.5,
        vz: Math.sin(a) * Math.cos(el) * spd
      });
    }

    this.explosionEffects.push({ sphere, particles, age: 0, maxAge: 1.1 });
  }

  updateArrowsAndEffects(dt, playerPos, gamemode) {
    // 1. Update ballistic arrows
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      a.age += dt;
      if (a.age > 8.0) {
        this.scene.remove(a.mesh);
        this.arrows.splice(i, 1);
        continue;
      }
      if (a.stuck) continue;

      a.vy -= 16 * dt;
      const nx = a.mesh.position.x + a.vx * dt;
      const ny = a.mesh.position.y + a.vy * dt;
      const nz = a.mesh.position.z + a.vz * dt;

      // Orient arrow along velocity vector
      a.mesh.lookAt(nx, ny, nz);
      a.mesh.position.set(nx, ny, nz);

      // Hit block?
      const hitBlock = this.getBlockAtWorldPos(Math.floor(nx), Math.floor(ny), Math.floor(nz));
      if (!isPassThroughBlock(hitBlock)) {
        a.stuck = true;
        continue;
      }

      // Hit player?
      if (gamemode === 'survival' && playerPos) {
        const dx = nx - playerPos.x;
        const dz = nz - playerPos.z;
        if (dx * dx + dz * dz < 0.42 * 0.42 && ny >= playerPos.y && ny <= playerPos.y + 1.8) {
          const horiz = Math.hypot(a.vx, a.vz) || 1;
          this.callbacks.onPlayerHit?.(4, { x: (a.vx / horiz) * 5.5, y: 3.2, z: (a.vz / horiz) * 5.5 });
          this.scene.remove(a.mesh);
          this.arrows.splice(i, 1);
        }
      }
    }

    // 2. Update Creeper explosion shockwave & smoke/fire particles
    for (let i = this.explosionEffects.length - 1; i >= 0; i--) {
      const fx = this.explosionEffects[i];
      fx.age += dt;
      const t = fx.age / fx.maxAge;
      if (t >= 1) {
        this.scene.remove(fx.sphere);
        fx.sphere.material.dispose();
        for (const p of fx.particles) {
          this.scene.remove(p.mesh);
          p.mesh.material.dispose();
        }
        this.explosionEffects.splice(i, 1);
        continue;
      }

      const blastT = Math.min(1, fx.age / 0.28);
      fx.sphere.scale.setScalar(0.5 + blastT * 3.4);
      fx.sphere.material.opacity = Math.max(0, 0.85 * (1 - blastT));

      for (const p of fx.particles) {
        p.vy -= 10 * dt;
        p.vx *= Math.exp(-2.2 * dt);
        p.vz *= Math.exp(-2.2 * dt);
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += 4 * dt;
        p.mesh.rotation.y += 3 * dt;
        p.mesh.material.opacity = Math.max(0, 0.92 * (1 - t));
      }
    }
  }

  update(dt, playerPos, { daylight = 1.0, gamemode = 'survival', maxMobs = 10 } = {}) {
    this.updateArrowsAndEffects(dt, playerPos, gamemode);

    const passiveCap = Math.ceil(maxMobs * 0.6);
    const hostileCap = Math.max(0, maxMobs - passiveCap);
    let passiveCount = 0;
    for (let i = 0; i < this.mobs.length; i++) if (!this.mobs[i].hostile) passiveCount++;
    const hostileCount = this.mobs.length - passiveCount;

    if (this.mobs.length < maxMobs && passiveCount < passiveCap && Math.random() < 0.025) {
      this.spawnNear(playerPos, 1, false);
    }
    // Hostile mobs spawn at night!
    if (this.mobs.length < maxMobs && daylight < 0.45 && hostileCount < hostileCap && Math.random() < 0.035) {
      this.spawnNear(playerPos, 1, true);
    }

    for (let i = this.mobs.length - 1; i >= 0; i--) {
      const m = this.mobs[i];
      const dxp = playerPos.x - m.group.position.x;
      const dyp = playerPos.y - m.group.position.y;
      const dzp = playerPos.z - m.group.position.z;
      const distSq = dxp * dxp + dzp * dzp;

      if (distSq > 64 * 64) {
        this.scene.remove(m.group);
        this.mobs.splice(i, 1);
        continue;
      }

      const dist = Math.sqrt(distSq);

      // Zombies & Skeletons burn in direct sunlight
      if ((m.type === 'zombie' || m.type === 'skeleton') && daylight > 0.72) {
        m.sunBurnTimer += dt;
        if (m.sunBurnTimer >= 1.5) {
          m.sunBurnTimer = 0;
          m.hp -= 3;
          m.hurtTimer = 0.25;
          if (m.hp <= 0) {
            this.scene.remove(m.group);
            this.mobs.splice(i, 1);
            continue;
          }
        }
      }

      if (m.hurtTimer > 0) {
        m.hurtTimer -= dt;
        m.bodyMesh.material = m.hurtTimer > 0 ? this.mats.hurtMat : this.getBodyMat(m.type);
      }

      if (m.attackCooldown > 0) m.attackCooldown -= dt;

      // --- HOSTILE AI (throttled 5 Hz line-of-sight check for Chromebook CPU efficiency) ---
      let canSeePlayer = false;
      if (m.hostile && gamemode === 'survival' && dist < 22) {
        m.losTimer -= dt;
        if (m.losTimer <= 0) {
          m.losTimer = 0.2;
          m.cachedCanSee = this.hasLineOfSight(
            m.group.position.x, m.group.position.y + 1.45, m.group.position.z,
            playerPos.x, playerPos.y + 1.25, playerPos.z
          );
        }
        canSeePlayer = m.cachedCanSee;
      } else {
        m.cachedCanSee = false;
      }

      if (canSeePlayer) {
        const targetYaw = Math.atan2(dxp, dzp);
        m.yaw = targetYaw;

        if (m.type === 'creeper') {
          if (dist < 3.2 || (m.fuseStarted && dist < 5.5)) {
            if (!m.fuseStarted) {
              m.fuseStarted = true;
              this.callbacks.onCreeperFuse?.();
            }
            m.fuseTimer += dt;
            m.moving = false;
            m.vx = 0;
            m.vz = 0;

            // Classic Creeper swelling & accelerating white flash!
            const p = m.fuseTimer / 1.5;
            const pulse = 1 + p * 0.26 + Math.sin(m.fuseTimer * 35) * 0.05;
            m.group.scale.set(pulse, 1 + p * 0.16, pulse);
            const flash = Math.floor(m.fuseTimer * (8 + p * 16)) % 2 === 0;
            m.bodyMesh.material = flash ? this.mats.flashWhiteMat : this.mats.creeperBodyMat;

            if (m.fuseTimer >= 1.5) {
              const expPos = m.group.position.clone();
              expPos.y += 0.8;
              this.scene.remove(m.group);
              this.mobs.splice(i, 1);
              this.spawnExplosionEffect(expPos);
              this.callbacks.onCreeperExplode?.(expPos, 3.0);
              continue;
            }
          } else {
            // Player escaped blast range — cancel fuse
            if (m.fuseStarted) {
              m.fuseStarted = false;
              m.fuseTimer = 0;
              m.group.scale.set(1, 1, 1);
              m.bodyMesh.material = this.mats.creeperBodyMat;
            }
            m.moving = true;
            if (m.hurtTimer <= 0) {
              m.vx = Math.sin(m.yaw) * 2.7;
              m.vz = Math.cos(m.yaw) * 2.7;
            }
          }
        } else if (m.type === 'zombie') {
          m.moving = dist > 1.3;
          if (m.hurtTimer <= 0) {
            const spd = m.moving ? 2.85 : 0;
            m.vx = Math.sin(m.yaw) * spd;
            m.vz = Math.cos(m.yaw) * spd;
          }
          if (dist < 1.8 && Math.abs(dyp) < 1.8 && m.attackCooldown <= 0) {
            m.attackCooldown = 1.1;
            const inv = 1 / (dist || 1);
            this.callbacks.onPlayerHit?.(3, { x: dxp * inv * 5.0, y: 3.4, z: dzp * inv * 5.0 });
          }
        } else if (m.type === 'skeleton') {
          // Keep medium distance (7..14 blocks) and shoot real ballistic arrows!
          if (dist > 13) {
            m.moving = true;
            if (m.hurtTimer <= 0) {
              m.vx = Math.sin(m.yaw) * 2.5;
              m.vz = Math.cos(m.yaw) * 2.5;
            }
          } else if (dist < 5.5) {
            m.moving = true;
            if (m.hurtTimer <= 0) {
              m.vx = -Math.sin(m.yaw) * 2.0;
              m.vz = -Math.cos(m.yaw) * 2.0;
            }
          } else {
            m.moving = false;
            if (m.hurtTimer <= 0) {
              m.vx = 0;
              m.vz = 0;
            }
          }

          if (dist < 18 && m.attackCooldown <= 0) {
            m.attackCooldown = 2.2;
            const origin = new THREE.Vector3(m.group.position.x, m.group.position.y + 1.45, m.group.position.z);
            this.fireArrow(origin, playerPos);
          }
        }
      } else {
        // Out of sight, out of mind: cancel creeper fuse if player breaks line-of-sight
        if (m.type === 'creeper' && m.fuseStarted) {
          m.fuseStarted = false;
          m.fuseTimer = 0;
          m.group.scale.set(1, 1, 1);
          m.bodyMesh.material = this.mats.creeperBodyMat;
        }
        // Passive / idle wandering AI
        m.aiTimer -= dt;
        if (m.aiTimer <= 0) {
          m.aiTimer = 1.5 + Math.random() * 3.0;
          m.moving = Math.random() > 0.35;
          m.yaw += (Math.random() - 0.5) * 2.5;
        }
        if (m.hurtTimer <= 0) {
          const speed = m.moving ? 1.8 : 0;
          m.vx = Math.sin(m.yaw) * speed;
          m.vz = Math.cos(m.yaw) * speed;
        }
      }

      m.group.rotation.y = m.yaw;

      const curBx = Math.floor(m.group.position.x);
      const curBz = Math.floor(m.group.position.z);
      const feetBlock = this.getBlockAtWorldPos(curBx, Math.floor(m.group.position.y + 0.15), curBz);
      const bodyBlock = this.getBlockAtWorldPos(curBx, Math.floor(m.group.position.y + 0.55), curBz);
      const inWater = feetBlock === 7 || bodyBlock === 7;

      if (inWater) {
        // Real Minecraft water physics: sink into the water, slow down, and bob with head above surface
        m.vx *= 0.45;
        m.vz *= 0.45;
        m.vy -= 7.5 * dt;
        if (bodyBlock === 7) {
          m.vy = Math.min(m.vy + 16 * dt, 1.4);
        }
        m.vy *= Math.exp(-3.2 * dt);
      } else {
        m.vy -= 22 * dt;
      }

      const nextX = m.group.position.x + m.vx * dt;
      const nextZ = m.group.position.z + m.vz * dt;
      const footY = Math.floor(m.group.position.y + 0.15);
      const blockAhead = this.getBlockAtWorldPos(Math.floor(nextX), footY, Math.floor(nextZ));
      const blockHead = this.getBlockAtWorldPos(Math.floor(nextX), footY + 1, Math.floor(nextZ));

      if (!isPassThroughBlock(blockAhead)) {
        if (isPassThroughBlock(blockHead) && (m.vy <= 0 || inWater)) {
          m.vy = inWater ? 5.6 : 7.0;
        } else if (!m.hostile) {
          m.yaw += Math.PI * 0.7;
        }
      } else {
        m.group.position.x = nextX;
        m.group.position.z = nextZ;
      }

      m.group.position.y += m.vy * dt;
      const bx = Math.floor(m.group.position.x);
      const by = Math.floor(m.group.position.y);
      const bz = Math.floor(m.group.position.z);
      const ground = this.getBlockAtWorldPos(bx, by, bz);

      if (!isPassThroughBlock(ground) && m.vy < 0) {
        m.group.position.y = by + 1;
        m.vy = 0;
      }

      if (m.moving) {
        m.walkPhase += dt * 8;
        const swing = Math.sin(m.walkPhase) * 0.5;
        for (let l = 0; l < m.legs.length; l++) {
          m.legs[l].rotation.x = (l % 2 === 0 ? 1 : -1) * swing;
        }
      } else {
        for (let l = 0; l < m.legs.length; l++) m.legs[l].rotation.x = 0;
      }
    }
  }

  tryHitMob(camera, onKill, damage = 4) {
    camera.getWorldPosition(this.rayOrigin);
    camera.getWorldDirection(this.rayDir);

    let closestMob = null;
    let closestDist = 4.2;

    for (let i = 0; i < this.mobs.length; i++) {
      const m = this.mobs[i];
      if (m.hurtTimer > 0) continue;

      const cx = m.group.position.x;
      const cy = m.group.position.y + (m.hostile ? 0.95 : 0.55);
      const cz = m.group.position.z;

      const toX = cx - this.rayOrigin.x;
      const toY = cy - this.rayOrigin.y;
      const toZ = cz - this.rayOrigin.z;

      const proj = toX * this.rayDir.x + toY * this.rayDir.y + toZ * this.rayDir.z;
      if (proj < 0 || proj > closestDist) continue;

      const perpSq = (toX * toX + toY * toY + toZ * toZ) - proj * proj;
      if (perpSq < 0.65) {
        closestDist = proj;
        closestMob = m;
      }
    }

    if (!closestMob) return false;

    closestMob.hp -= damage;
    closestMob.hurtTimer = 0.45;
    closestMob.vx = this.rayDir.x * 7.5;
    closestMob.vz = this.rayDir.z * 7.5;
    closestMob.vy = 4.5;
    closestMob.moving = true;
    closestMob.aiTimer = 2.0;

    if (closestMob.hp <= 0) {
      const idx = this.mobs.indexOf(closestMob);
      if (idx !== -1) {
        this.scene.remove(closestMob.group);
        this.mobs.splice(idx, 1);
      }
      onKill?.(closestMob.type, closestMob.group.position);
    }
    return true;
  }
}
