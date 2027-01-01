export class Config {
  constructor() {
    // Load saved settings or use defaults
    this.renderDistance = parseInt(localStorage.getItem('renderDistance')) || 4;
    this.resolutionScale = parseFloat(localStorage.getItem('resolutionScale')) || 0.85;
    this.fov = parseInt(localStorage.getItem('fov')) || 75;
    this.fogEnabled = localStorage.getItem('fogEnabled') === 'false' ? false : true;
    this.aoEnabled = localStorage.getItem('aoEnabled') === 'false' ? false : true;
    this.fpsCap = parseInt(localStorage.getItem('fpsCap')) || 60;
    
    // Validate ranges
    this.renderDistance = Math.max(2, Math.min(12, this.renderDistance));
    this.resolutionScale = Math.max(0.5, Math.min(1.0, this.resolutionScale));
    this.fov = Math.max(60, Math.min(110, this.fov));
  }
  
  save() {
    localStorage.setItem('renderDistance', this.renderDistance.toString());
    localStorage.setItem('resolutionScale', this.resolutionScale.toString());
    localStorage.setItem('fov', this.fov.toString());
    localStorage.setItem('fogEnabled', this.fogEnabled.toString());
    localStorage.setItem('aoEnabled', this.aoEnabled.toString());
    localStorage.setItem('fpsCap', this.fpsCap.toString());
  }
  
  setRenderDistance(value) {
    this.renderDistance = Math.max(2, Math.min(12, value));
    this.save();
  }
  
  setResolutionScale(value) {
    this.resolutionScale = Math.max(0.5, Math.min(1.0, value));
    this.save();
  }
  
  setFov(value) {
    this.fov = Math.max(60, Math.min(110, value));
    this.save();
  }
  
  toggleFog() {
    this.fogEnabled = !this.fogEnabled;
    this.save();
  }
  
  toggleAo() {
    this.aoEnabled = !this.aoEnabled;
    this.save();
  }
  
  setFpsCap(value) {
    this.fpsCap = value;
    this.save();
  }
}