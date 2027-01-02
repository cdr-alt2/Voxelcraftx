export class Config {
  constructor() {
    // Load saved settings or use defaults
    this.renderDistance = parseInt(localStorage.getItem('renderDistance'), 10) || 4;
    this.resolutionScale = parseFloat(localStorage.getItem('resolutionScale')) || 0.85;
    this.fov = parseInt(localStorage.getItem('fov'), 10) || 75;
    this.fogEnabled = localStorage.getItem('fogEnabled') === 'false' ? false : true;
    this.aoEnabled = localStorage.getItem('aoEnabled') === 'false' ? false : true;
    this.fpsCap = localStorage.getItem('fpsCap') !== null ? parseInt(localStorage.getItem('fpsCap'), 10) : 60;
    this.mouseSensitivity = parseFloat(localStorage.getItem('mouseSensitivity')) || 1.0;

    // Performance & visual settings
    this.showPerfHud = localStorage.getItem('showPerfHud') === 'false' ? false : true;
    this.fancyLeaves = localStorage.getItem('fancyLeaves') === 'false' ? false : true;
    this.cloudsEnabled = localStorage.getItem('cloudsEnabled') === 'false' ? false : true;
    this.weatherEnabled = localStorage.getItem('weatherEnabled') === 'false' ? false : true;
    this.chunkUpdatesPerFrame = parseInt(localStorage.getItem('chunkUpdatesPerFrame'), 10) || 2;
    this.maxMobs = localStorage.getItem('maxMobs') !== null ? parseInt(localStorage.getItem('maxMobs'), 10) : 10;

    // Validate ranges
    this.renderDistance = Math.max(2, Math.min(12, this.renderDistance));
    this.resolutionScale = Math.max(0.4, Math.min(1.0, this.resolutionScale));
    this.fov = Math.max(60, Math.min(110, this.fov));
    this.chunkUpdatesPerFrame = Math.max(1, Math.min(6, this.chunkUpdatesPerFrame));
    this.maxMobs = Math.max(0, Math.min(20, this.maxMobs));
  }

  save() {
    localStorage.setItem('renderDistance', this.renderDistance.toString());
    localStorage.setItem('resolutionScale', this.resolutionScale.toString());
    localStorage.setItem('fov', this.fov.toString());
    localStorage.setItem('fogEnabled', this.fogEnabled.toString());
    localStorage.setItem('aoEnabled', this.aoEnabled.toString());
    localStorage.setItem('fpsCap', this.fpsCap.toString());
    localStorage.setItem('mouseSensitivity', this.mouseSensitivity.toString());
    localStorage.setItem('showPerfHud', this.showPerfHud.toString());
    localStorage.setItem('fancyLeaves', this.fancyLeaves.toString());
    localStorage.setItem('cloudsEnabled', this.cloudsEnabled.toString());
    localStorage.setItem('weatherEnabled', this.weatherEnabled.toString());
    localStorage.setItem('chunkUpdatesPerFrame', this.chunkUpdatesPerFrame.toString());
    localStorage.setItem('maxMobs', this.maxMobs.toString());
  }

  setRenderDistance(value) {
    this.renderDistance = Math.max(2, Math.min(12, value));
    this.save();
  }

  setResolutionScale(value) {
    this.resolutionScale = Math.max(0.4, Math.min(1.0, value));
    this.save();
  }

  setFov(value) {
    this.fov = Math.max(60, Math.min(110, value));
    this.save();
  }

  setFpsCap(value) {
    this.fpsCap = value;
    this.save();
  }

  setChunkUpdatesPerFrame(value) {
    this.chunkUpdatesPerFrame = Math.max(1, Math.min(6, value));
    this.save();
  }

  setMaxMobs(value) {
    this.maxMobs = Math.max(0, Math.min(20, value));
    this.save();
  }
}
