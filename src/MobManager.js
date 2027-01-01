import * as THREE from 'three';

export class MobManager {
  constructor(scene, getBlockAtWorldPos) {
    this.scene = scene;
    this.getBlockAtWorldPos = getBlockAtWorldPos;
    this.mobs = new Array();

    this.bodyGeo = new THREE.BoxGeometry(0.75, 0.55, 1.05);
    this.headGeo = new THREE.BoxGeometry(0.48, 0.48, 0.48);
    this.legGeo = new THREE.BoxGeometry(0.2, 0.35, 0.2);

    this.pigMat = new THREE.MeshBasicMaterial({ color: 0xf4a4b4 });
    this.pigSnoutMat = new THREE.MeshBasicMaterial({ color: 0xd97b8e });
    this.sheepMat = new THREE.MeshBasicMaterial({ color: 0xf0f0f0 });
    this.sheepFaceMat = new THREE.MeshBasicMaterial({ color: 0xc9a88e });
    this.hurtMat = new THREE.MeshBasicMaterial({ color: 0xff4444 });
    this.rayOrigin = new THREE.Vector3();
    this.rayDir = new THREE.Vector3();
  }

  createMobMesh(type) {
    const group = new THREE.Group();
    const isPig = type === 'pig';
    const bodyMat = isPig ? this.pigMat : this.sheepMat;
    const headMat = isPig ? this.pigSnoutMat : this.sheepFaceMat;

    const body = new THREE.Mesh(this.bodyGeo, bodyMat);
    body.position.y = 0.55;
    group.add(body);

    const head = new THREE.Mesh(this.headGeo, headMat);
    head.position.set(0, 0.72, 0.62);
    group.add(head);

    const legs = new Array();
    const offsets = new Array(
      new Array(-0.22, 0.175, 0.35),
      new Array(0.22, 0.175, 0.35),
      new Array(-0.22, 0.175, -0.35),
      new Array(0.22, 0.175, -0.35)
    );
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(this.legGeo, headMat);
      leg.position.set(offsets[i][0], offsets[i][1], offsets[i][2]);
      group.add(leg);
      legs.push(leg);
    }

    return { group, legs };
  }

  spawnNear(playerPos, count = 8) {
    for (let i = 0; i < count; i++) {
      if (this.mobs.length >= 14) break;
      const angle = Math.random() * Math.PI * 2;
      const dist = 10 + Math.random() * 24;
      const wx = Math.floor(playerPos.x + Math.cos(angle) * dist);
      const wz = Math.floor(playerPos.z + Math.sin(angle) * dist);

      let wy = 62;
      while (wy > 18 && this.getBlockAtWorldPos(wx, wy, wz) === 0) wy--;
      const surface = this.getBlockAtWorldPos(wx, wy, wz);
      if (surface !== 1 && surface !== 4) continue;

      const type = Math.random() > 0.5 ? 'pig' : 'sheep';
      const { group, legs } = this.createMobMesh(type);
      group.position.set(wx + 0.5, wy + 1, wz + 0.5);
      this.scene.add(group);

      this.mobs.push({
        type,
        group,
        legs,
        vx: 0,
        vy: 0,
        vz: 0,
        yaw: Math.random() * Math.PI * 2,
        aiTimer: Math.random() * 3,
        moving: false,
        walkPhase: 0,
        hp: 10,
        hurtTimer: 0
      });
    }
  }

  update(dt, playerPos) {
    if (this.mobs.length < 8 && Math.random() < 0.03) {
      this.spawnNear(playerPos, 2);
    }

    for (let i = this.mobs.length - 1; i >= 0; i--) {
      const m = this.mobs[i];
      const dxp = m.group.position.x - playerPos.x;
      const dzp = m.group.position.z - playerPos.z;
      if (dxp * dxp + dzp * dzp > 64 * 64) {
        this.scene.remove(m.group);
        this.mobs.splice(i, 1);
        continue;
      }

      if (m.hurtTimer > 0) {
        m.hurtTimer -= dt;
        const mat = m.hurtTimer > 0 ? this.hurtMat : (m.type === 'pig' ? this.pigMat : this.sheepMat);
        m.group.children[0].material = mat;
      }

      m.aiTimer -= dt;
      if (m.aiTimer <= 0) {
        m.aiTimer = 1.5 + Math.random() * 3.0;
        m.moving = Math.random() > 0.35;
        m.yaw += (Math.random() - 0.5) * 2.5;
      }

      m.group.rotation.y = m.yaw;
      if (m.hurtTimer <= 0) {
        const speed = m.moving ? 1.8 : 0;
        m.vx = Math.sin(m.yaw) * speed;
        m.vz = Math.cos(m.yaw) * speed;
      }
      m.vy -= 22 * dt;

      const nextX = m.group.position.x + m.vx * dt;
      const nextZ = m.group.position.z + m.vz * dt;
      const footY = Math.floor(m.group.position.y + 0.1);
      const blockAhead = this.getBlockAtWorldPos(Math.floor(nextX), footY, Math.floor(nextZ));
      const blockHead = this.getBlockAtWorldPos(Math.floor(nextX), footY + 1, Math.floor(nextZ));

      if (blockAhead > 0 && blockAhead !== 7) {
        if (blockHead === 0 && m.vy <= 0) {
          m.vy = 6.8;
        } else {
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

      if (ground > 0 && ground !== 7 && m.vy < 0) {
        m.group.position.y = by + 1;
        m.vy = 0;
      } else if (ground === 7) {
        m.vy = Math.max(m.vy, 1.5);
      }

      if (m.moving) {
        m.walkPhase += dt * 8;
        const swing = Math.sin(m.walkPhase) * 0.5;
        m.legs[0].rotation.x = swing;
        m.legs[1].rotation.x = -swing;
        m.legs[2].rotation.x = -swing;
        m.legs[3].rotation.x = swing;
      } else {
        for (let l = 0; l < 4; l++) m.legs[l].rotation.x = 0;
      }
    }
  }

  tryHitMob(camera, onKill) {
    camera.getWorldPosition(this.rayOrigin);
    camera.getWorldDirection(this.rayDir);

    let closestMob = null;
    let closestDist = 4.2;

    for (let i = 0; i < this.mobs.length; i++) {
      const m = this.mobs[i];
      if (m.hurtTimer > 0) continue;

      const cx = m.group.position.x;
      const cy = m.group.position.y + 0.55;
      const cz = m.group.position.z;

      const toX = cx - this.rayOrigin.x;
      const toY = cy - this.rayOrigin.y;
      const toZ = cz - this.rayOrigin.z;

      const proj = toX * this.rayDir.x + toY * this.rayDir.y + toZ * this.rayDir.z;
      if (proj < 0 || proj > closestDist) continue;

      const perpSq = (toX * toX + toY * toY + toZ * toZ) - proj * proj;
      if (perpSq < 0.55) {
        closestDist = proj;
        closestMob = m;
      }
    }

    if (!closestMob) return false;

    closestMob.hp -= 4;
    closestMob.hurtTimer = 0.5;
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
