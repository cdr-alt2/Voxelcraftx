import * as THREE from 'three';

function createSunTexture() {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 16;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffdf5e';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#fff59e';
  ctx.fillRect(2, 2, 12, 12);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(4, 4, 8, 8);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMoonTexture() {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 16;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cfd9e8';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#edf3ff';
  ctx.fillRect(1, 1, 14, 14);
  // Classic Minecraft moon craters
  ctx.fillStyle = '#9aa8bd';
  ctx.fillRect(3, 3, 4, 3);
  ctx.fillRect(10, 5, 3, 4);
  ctx.fillRect(5, 10, 4, 3);
  ctx.fillStyle = '#b4c1d4';
  ctx.fillRect(8, 2, 2, 2);
  ctx.fillRect(2, 8, 2, 3);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class DayNightCycle {
  constructor(scene, options = {}) {
    this.scene = scene;
    // 10 minutes day + 10 minutes night = 1200 seconds full cycle (classic Minecraft 20-min cycle)
    this.cycleDuration = options.cycleDuration ?? 1200;
    // 0.0 = dawn, 0.25 = noon, 0.5 = dusk, 0.75 = midnight
    this.timeOfDay = options.startTime ?? 0.18;
    this.orbitRadius = options.orbitRadius ?? 145;

    this.pivot = new THREE.Group();
    this.scene.add(this.pivot);

    // Sun mesh (+Y local)
    const sunGeo = new THREE.BoxGeometry(18, 18, 18);
    const sunMat = new THREE.MeshBasicMaterial({ map: createSunTexture(), fog: false });
    this.sunMesh = new THREE.Mesh(sunGeo, sunMat);
    this.sunMesh.position.set(0, this.orbitRadius, 0);
    this.pivot.add(this.sunMesh);

    // Moon mesh (-Y local -> always 180 degrees opposite the sun)
    const moonGeo = new THREE.BoxGeometry(14, 14, 14);
    const moonMat = new THREE.MeshBasicMaterial({ map: createMoonTexture(), fog: false });
    this.moonMesh = new THREE.Mesh(moonGeo, moonMat);
    this.moonMesh.position.set(0, -this.orbitRadius, 0);
    this.pivot.add(this.moonMesh);

    // Scene lighting
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4d6, 0.9);
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Color palettes
    this.daySky = new THREE.Color(0x87CEEB);
    this.sunsetSky = new THREE.Color(0xe87a4d);
    this.nightSky = new THREE.Color(0x0b132b);
    this.waterFog = new THREE.Color(0x1b4f8a);
    this.ambientDay = new THREE.Color(0xdbeeff);
    this.ambientNight = new THREE.Color(0x283866);
    this.sunDayColor = new THREE.Color(0xfff3cc);
    this.sunSunsetColor = new THREE.Color(0xff9457);
    this.sunNightColor = new THREE.Color(0x5b78b8);

    // Terrain tint colors (since chunks use MeshBasicMaterial for Chromebook performance)
    this.terrainDay = new THREE.Color(0xffffff);
    this.terrainSunset = new THREE.Color(0xffc9a3);
    this.terrainNight = new THREE.Color(0x3a4a6e);
    this.rainSky = new THREE.Color(0x5a6878);
    this.rainTerrain = new THREE.Color(0xb0b8c4);

    this._tmpSky = new THREE.Color();
    this._tmpAmb = new THREE.Color();
    this._tmpSunCol = new THREE.Color();
    this._tmpTerrainTint = new THREE.Color();
    this._sunWorldPos = new THREE.Vector3();
  }

  getDaylightFactor() {
    // 1.0 at noon (0.25), 0.0 at midnight (0.75)
    const sunHeight = Math.sin(this.timeOfDay * Math.PI * 2);
    return THREE.MathUtils.clamp(sunHeight * 0.65 + 0.5, 0, 1);
  }

  getSunsetFactor() {
    // Peaks near sunrise (0.0) and sunset (0.5)
    const sunHeight = Math.sin(this.timeOfDay * Math.PI * 2);
    return Math.exp(-Math.pow((sunHeight - 0.05) / 0.25, 2));
  }

  update(dt, playerPos, { fogEnabled = true, renderDistance = 5, eyesUnderwater = false, rainIntensity = 0 } = {}) {
    this.timeOfDay = (this.timeOfDay + dt / this.cycleDuration) % 1;

    if (playerPos) {
      this.pivot.position.set(playerPos.x, 64, playerPos.z);
    }

    // Rotate sun and moon in a full circle; sun is at top when timeOfDay = 0.25 (noon),
    // moon is at top when timeOfDay = 0.75 (midnight), always 180 deg opposite.
    const angle = (this.timeOfDay - 0.25) * Math.PI * 2;
    this.pivot.rotation.z = -angle;

    const daylight = this.getDaylightFactor();
    const sunset = this.getSunsetFactor();

    if (eyesUnderwater) {
      this._tmpSky.copy(this.waterFog);
      if (this.scene.background) this.scene.background.copy(this._tmpSky);
      if (!this.scene.fog) {
        this.scene.fog = new THREE.Fog(this._tmpSky.getHex(), 1, 18);
      } else {
        this.scene.fog.color.copy(this._tmpSky);
        this.scene.fog.near = 1;
        this.scene.fog.far = 18;
      }
    } else {
      this._tmpSky.copy(this.nightSky).lerp(this.daySky, daylight);
      this._tmpSky.lerp(this.sunsetSky, sunset * 0.65 * (1 - rainIntensity * 0.8));
      if (rainIntensity > 0.01) {
        this._tmpSky.lerp(this.rainSky, rainIntensity * 0.65 * (0.35 + 0.65 * daylight));
      }

      if (this.scene.background) {
        this.scene.background.copy(this._tmpSky);
      }
      if (fogEnabled) {
        if (!this.scene.fog) {
          this.scene.fog = new THREE.Fog(this._tmpSky.getHex(), renderDistance * 8, renderDistance * 16);
        }
        this.scene.fog.color.copy(this._tmpSky);
        this.scene.fog.near = renderDistance * 8;
        this.scene.fog.far = renderDistance * 16;
      } else {
        this.scene.fog = null;
      }
    }

    this._tmpAmb.copy(this.ambientNight).lerp(this.ambientDay, daylight);
    this.ambientLight.color.copy(this._tmpAmb);
    this.ambientLight.intensity = THREE.MathUtils.lerp(0.32, 0.95, daylight);

    this.sunMesh.getWorldPosition(this._sunWorldPos);
    this.sunLight.position.copy(this._sunWorldPos);
    if (playerPos) {
      this.sunLight.target.position.set(playerPos.x, playerPos.y, playerPos.z);
      this.sunLight.target.updateMatrixWorld();
    }

    this._tmpSunCol.copy(this.sunNightColor).lerp(this.sunDayColor, daylight);
    this._tmpSunCol.lerp(this.sunSunsetColor, sunset * 0.6);
    this.sunLight.color.copy(this._tmpSunCol);
    this.sunLight.intensity = THREE.MathUtils.lerp(0.2, 1.0, daylight);

    this._tmpTerrainTint.copy(this.terrainNight).lerp(this.terrainDay, daylight);
    this._tmpTerrainTint.lerp(this.terrainSunset, sunset * 0.28 * (1 - rainIntensity));
    if (rainIntensity > 0.01) {
      this._tmpTerrainTint.lerp(this.rainTerrain, rainIntensity * 0.35 * daylight);
    }

    return { daylight, sunset, terrainTint: this._tmpTerrainTint };
  }
}
