import * as THREE from 'three';

export class DayNightCycle {
  constructor(scene, options = {}) {
    this.scene = scene;
    // Length of a full day + night cycle in seconds (default: 4 minutes)
    this.cycleDuration = options.cycleDuration ?? 240;
    // 0.0 = dawn, 0.25 = noon, 0.5 = dusk, 0.75 = midnight
    this.timeOfDay = options.startTime ?? 0.22;
    this.orbitRadius = options.orbitRadius ?? 140;

    this.pivot = new THREE.Group();
    this.scene.add(this.pivot);

    // Sun mesh (+Y local when angle = 0)
    const sunGeo = new THREE.BoxGeometry(16, 16, 16);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xfff078, fog: false });
    this.sunMesh = new THREE.Mesh(sunGeo, sunMat);
    this.sunMesh.position.set(0, this.orbitRadius, 0);
    this.pivot.add(this.sunMesh);

    // Moon mesh (-Y local when angle = 0 -> always opposite the sun)
    const moonGeo = new THREE.BoxGeometry(12, 12, 12);
    const moonMat = new THREE.MeshBasicMaterial({ color: 0xdce8ff, fog: false });
    this.moonMesh = new THREE.Mesh(moonGeo, moonMat);
    this.moonMesh.position.set(0, -this.orbitRadius, 0);
    this.pivot.add(this.moonMesh);

    // Scene lighting for day/night contrast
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

    this._tmpSky = new THREE.Color();
    this._tmpAmb = new THREE.Color();
    this._tmpSunCol = new THREE.Color();
    this._sunWorldPos = new THREE.Vector3();
  }

  getDaylightFactor() {
    // 1.0 at noon (timeOfDay = 0.25), 0.0 at midnight (timeOfDay = 0.75)
    const sunHeight = Math.sin((this.timeOfDay - 0.25) * Math.PI * 2);
    return THREE.MathUtils.clamp(sunHeight * 0.5 + 0.5, 0, 1);
  }

  getSunsetFactor() {
    // Peaks near sunrise (~0.0–0.12) and sunset (~0.38–0.5)
    const sunHeight = Math.sin((this.timeOfDay - 0.25) * Math.PI * 2);
    return Math.exp(-Math.pow((sunHeight - 0.1) / 0.28, 2));
  }

  update(dt, playerPos, { fogEnabled = true, renderDistance = 5, eyesUnderwater = false } = {}) {
    this.timeOfDay = (this.timeOfDay + dt / this.cycleDuration) % 1;

    if (playerPos) {
      this.pivot.position.set(playerPos.x, 16, playerPos.z);
    }

    // Rotate sun and moon in a full circle; because moon is at -orbitRadius,
    // it stays 180 degrees opposite the sun at all times.
    const angle = (this.timeOfDay - 0.25) * Math.PI * 2;
    this.pivot.rotation.z = angle;

    const daylight = this.getDaylightFactor();
    const sunset = this.getSunsetFactor();

    if (eyesUnderwater) {
      this._tmpSky.copy(this.waterFog);
      if (this.scene.background) this.scene.background.copy(this._tmpSky);
      if (this.scene.fog) {
        this.scene.fog.color.copy(this._tmpSky);
        this.scene.fog.near = 1;
        this.scene.fog.far = 18;
      }
    } else {
      this._tmpSky.copy(this.nightSky).lerp(this.daySky, daylight);
      this._tmpSky.lerp(this.sunsetSky, sunset * 0.65);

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

    // Ambient and directional lighting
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
  }
}