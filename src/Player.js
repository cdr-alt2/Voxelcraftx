import * as THREE from 'three';

export class Player {
  constructor(camera, domElement, config, getBlockAtWorldPos) {
    this.camera = camera;
    this.domElement = domElement;
    this.config = config;
    this.getBlockAtWorldPos = getBlockAtWorldPos;

    this.position = new THREE.Vector3(8, 36, 8);
    this.velocity = new THREE.Vector3(0, 0, 0);

    this.yaw = 0;
    this.pitch = 0;
    this.keys = {};
    this.gamemode = 'survival';
    this.flyMode = false;
    this.lastSpaceTime = 0;
    this.grounded = false;
    this.inWater = false;
    this.eyesUnderwater = false;
    this.menuOpen = false;

    this.fallDistance = 0;
    this.onFallDamage = null;
    this.canSprint = true;
    this.isSprinting = false;

    this.setupEventListeners();
  }

  setupEventListeners() {
    this.domElement.addEventListener('click', () => {
      if (!document.pointerLockElement && !this.menuOpen) {
        this.domElement.requestPointerLock();
      }
    });

    document.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement !== this.domElement) return;
      const sensitivity = this.config.mouseSensitivity || 1.0;
      this.yaw -= e.movementX * 0.002 * sensitivity;
      this.pitch -= e.movementY * 0.002 * sensitivity;
      this.pitch = Math.max(-Math.PI / 2 + 0.01, Math.min(Math.PI / 2 - 0.01, this.pitch));

      this.camera.rotation.order = 'YXZ';
      this.camera.rotation.y = this.yaw;
      this.camera.rotation.x = this.pitch;
    });

    window.addEventListener('keydown', (e) => {
      if (this.menuOpen) return;
      this.keys[e.code] = true;

      if (e.code === 'Space' && !e.repeat && this.gamemode === 'creative') {
        const now = performance.now();
        if (now - this.lastSpaceTime < 280) {
          this.flyMode = !this.flyMode;
          this.velocity.y = 0;
          this.fallDistance = 0;
          this.lastSpaceTime = 0;
        } else {
          this.lastSpaceTime = now;
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });
  }

  // Exact AABB check matching the player's collision box (used before placing blocks too!)
  overlapsBlock(bx, by, bz) {
    const r = 0.3;
    const h = 1.7;
    return (
      this.position.x + r > bx &&
      this.position.x - r < bx + 1 &&
      this.position.y + h > by &&
      this.position.y < by + 1 &&
      this.position.z + r > bz &&
      this.position.z - r < bz + 1
    );
  }

  update(dt) {
    const feetBlock = this.getBlockAtWorldPos(
      Math.floor(this.position.x),
      Math.floor(this.position.y + 0.15),
      Math.floor(this.position.z)
    );
    const waistBlock = this.getBlockAtWorldPos(
      Math.floor(this.position.x),
      Math.floor(this.position.y + 0.85),
      Math.floor(this.position.z)
    );
    const eyeBlock = this.getBlockAtWorldPos(
      Math.floor(this.position.x),
      Math.floor(this.position.y + 1.55),
      Math.floor(this.position.z)
    );

    this.inWater = feetBlock === 7 || waistBlock === 7;
    this.eyesUnderwater = eyeBlock === 7;

    if (this.flyMode || this.inWater || this.gamemode !== 'survival') {
      this.fallDistance = 0;
    }

    const wantsSprint = Boolean(this.keys['ShiftLeft'] && this.keys['KeyW'] && this.canSprint && !this.flyMode && !this.inWater);
    this.isSprinting = wantsSprint;
    const sprint = wantsSprint ? 1.55 : 1.0;
    const targetSpeed = (this.flyMode ? 15 : this.inWater ? 4.2 : 5.6) * sprint;

    let forward = 0;
    let strafe = 0;
    if (this.keys['KeyW']) forward += 1;
    if (this.keys['KeyS']) forward -= 1;
    if (this.keys['KeyD']) strafe += 1;
    if (this.keys['KeyA']) strafe -= 1;

    if (forward !== 0 && strafe !== 0) {
      forward *= 0.7071;
      strafe *= 0.7071;
    }

    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);

    const wishVx = (-sin * forward + cos * strafe) * targetSpeed;
    const wishVz = (-cos * forward - sin * strafe) * targetSpeed;

    const accel = this.flyMode ? 8.0 : this.inWater ? 6.0 : this.grounded ? 14.0 : 2.5;
    const blend = 1 - Math.exp(-accel * dt);
    this.velocity.x += (wishVx - this.velocity.x) * blend;
    this.velocity.z += (wishVz - this.velocity.z) * blend;

    if (this.flyMode) {
      let wishVy = 0;
      if (this.keys['Space']) wishVy = targetSpeed;
      else if (this.keys['ShiftLeft']) wishVy = -targetSpeed;
      this.velocity.y += (wishVy - this.velocity.y) * blend;

      this.position.x += this.velocity.x * dt;
      this.position.y += this.velocity.y * dt;
      this.position.z += this.velocity.z * dt;
    } else if (this.inWater) {
      this.velocity.y -= 5.0 * dt;
      if (this.keys['Space']) {
        this.velocity.y = Math.min(this.velocity.y + 24 * dt, 6.2);
      }
      this.velocity.y *= Math.exp(-2.2 * dt);
      this.moveAndCollide(dt, true);
    } else {
      const prevY = this.position.y;
      this.velocity.y -= 24 * dt;
      if (this.keys['Space'] && this.grounded) {
        this.velocity.y = 8.4;
        this.grounded = false;
      }
      this.moveAndCollide(dt, false);

      if (!this.grounded && this.position.y < prevY) {
        this.fallDistance += prevY - this.position.y;
      }
    }

    this.camera.position.set(this.position.x, this.position.y + 1.55, this.position.z);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
  }

  moveAndCollide(dt, inWater) {
    // Anti-stuck safeguard: if overlapping a block, nudge player upward out of it
    if (this.collides()) {
      this.position.y += 6 * dt;
      return;
    }

    let hitWall = false;

    this.position.x += this.velocity.x * dt;
    if (this.collides()) {
      this.position.x -= this.velocity.x * dt;
      this.velocity.x = 0;
      hitWall = true;
    }

    this.grounded = false;
    this.position.y += this.velocity.y * dt;
    if (this.collides()) {
      if (this.velocity.y < 0) {
        this.grounded = true;
        if (this.gamemode === 'survival' && this.fallDistance > 3.2) {
          const dmg = Math.floor(this.fallDistance - 3);
          if (dmg > 0) this.onFallDamage?.(dmg);
        }
        this.fallDistance = 0;
      }
      this.position.y -= this.velocity.y * dt;
      this.velocity.y = 0;
    }

    this.position.z += this.velocity.z * dt;
    if (this.collides()) {
      this.position.z -= this.velocity.z * dt;
      this.velocity.z = 0;
      hitWall = true;
    }

    if (inWater && hitWall && this.keys['Space']) {
      this.velocity.y = 7.4;
    }
  }

  collides() {
    if (this.gamemode === 'spectator') return false;

    const r = 0.3;
    const h = 1.7;
    const minX = Math.floor(this.position.x - r);
    const maxX = Math.floor(this.position.x + r);
    const minY = Math.floor(this.position.y);
    const maxY = Math.floor(this.position.y + h);
    const minZ = Math.floor(this.position.z - r);
    const maxZ = Math.floor(this.position.z + r);

    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          const id = this.getBlockAtWorldPos(x, y, z);
          if (id > 0 && id !== 7 && id !== 28 && id !== 33 && (id < 37 || id > 40) && id !== 43 && id !== 44) return true;
        }
      }
    }
    return false;
  }
}
