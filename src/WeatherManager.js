import * as THREE from 'three';
import { MIN_Y, MAX_Y } from './WorldGen.js';

const MAX_RAIN_DURATION = 600; // 1 day = 10 minutes = 600 seconds max

export class WeatherManager {
  constructor(scene, getBlockAtWorldPos) {
    this.scene = scene;
    this.getBlockAtWorldPos = getBlockAtWorldPos;
    this.isRaining = false;
    this.rainIntensity = 0; // Smooth 0..1 transition
    this.timer = 240 + Math.random() * 360; // 4-10 min clear weather before first rain

    // Single-draw-call rain streaks
    this.dropCount = 520;
    this.radius = 17;
    this.heightSpan = 20;
    this.enabled = true;

    this.positions = new Float32Array(this.dropCount * 6);
    this.drops = new Array(this.dropCount);

    for (let i = 0; i < this.dropCount; i++) {
      this.drops[i] = {
        rx: (Math.random() - 0.5) * this.radius * 2,
        ry: Math.random() * this.heightSpan - 4,
        rz: (Math.random() - 0.5) * this.radius * 2,
        speed: 19 + Math.random() * 7,
        hidden: false
      };
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xaad0ff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });

    this.rainMesh = new THREE.LineSegments(geo, mat);
    this.rainMesh.frustumCulled = false;
    this.rainMesh.visible = false;
    this.scene.add(this.rainMesh);
  }

  setWeather(mode, durationSec = null) {
    if (mode === 'rain') {
      this.isRaining = true;
      const dur = durationSec !== null ? Math.min(MAX_RAIN_DURATION, Math.max(10, durationSec)) : (180 + Math.random() * 420);
      this.timer = Math.min(MAX_RAIN_DURATION, dur);
    } else {
      this.isRaining = false;
      this.timer = durationSec !== null ? Math.max(10, durationSec) : (300 + Math.random() * 420);
    }
  }

  isUnderRoof(wx, wy, wz) {
    const bx = Math.floor(wx);
    const bz = Math.floor(wz);
    const startY = Math.max(MIN_Y + 1, Math.floor(wy));
    const maxCheck = Math.min(MAX_Y, startY + 22);
    for (let y = startY; y < maxCheck; y += 2) {
      const id = this.getBlockAtWorldPos(bx, y, bz);
      if (id > 0 && id !== 7 && id !== 28 && id !== 33 && (id < 37 || id > 40) && id !== 43 && id !== 44) {
        return true;
      }
    }
    return false;
  }

  update(dt, playerPos) {
    if (!this.enabled) {
      this.rainIntensity = 0;
      this.rainMesh.visible = false;
      return 0;
    }

    this.timer -= dt;
    if (this.timer <= 0) {
      if (this.isRaining) {
        this.setWeather('clear');
      } else {
        this.setWeather('rain');
      }
    }

    const target = this.isRaining ? 1 : 0;
    this.rainIntensity += (target - this.rainIntensity) * Math.min(1, dt * 1.5);

    if (this.rainIntensity < 0.02 || !playerPos) {
      this.rainMesh.visible = false;
      return this.rainIntensity;
    }

    this.rainMesh.visible = true;
    this.rainMesh.material.opacity = 0.55 * this.rainIntensity;

    const posAttr = this.rainMesh.geometry.attributes.position;
    const arr = posAttr.array;

    for (let i = 0; i < this.dropCount; i++) {
      const d = this.drops[i];
      d.ry -= d.speed * dt;
      if (d.ry < -4) {
        d.ry = this.heightSpan - 4 + Math.random() * 3;
        d.rx = (Math.random() - 0.5) * this.radius * 2;
        d.rz = (Math.random() - 0.5) * this.radius * 2;
        // Only check roof occlusion once when the drop spawns (~95% less CPU!)
        d.hidden = this.isUnderRoof(playerPos.x + d.rx, playerPos.y + 2, playerPos.z + d.rz);
      }

      const idx = i * 6;
      if (d.hidden) {
        arr[idx] = arr[idx + 1] = arr[idx + 2] = 0;
        arr[idx + 3] = arr[idx + 4] = arr[idx + 5] = 0;
      } else {
        const wx = playerPos.x + d.rx;
        const wy = playerPos.y + d.ry;
        const wz = playerPos.z + d.rz;
        arr[idx] = wx;
        arr[idx + 1] = wy + 0.65;
        arr[idx + 2] = wz;
        arr[idx + 3] = wx - 0.06;
        arr[idx + 4] = wy;
        arr[idx + 5] = wz;
      }
    }
    posAttr.needsUpdate = true;
    return this.rainIntensity;
  }
}
