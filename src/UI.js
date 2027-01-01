import { renderHeartsAndHunger } from './StatusIcons.js';

export class UI {
  constructor(config, callbacks) {
    this.health = 20;
    this.hunger = 20;
    this.config = config;
    this.callbacks = callbacks;
    this.selectedSlot = 0;
    this.xpProgress = 0.35;
    this.xpLevel = 1;
    renderHeartsAndHunger(this.health, this.hunger);

    this.hotbar = new Array(
      { id: 0, name: 'Empty', color: 'transparent', count: 0 },
      { id: 0, name: 'Empty', color: 'transparent', count: 0 },
      { id: 0, name: 'Empty', color: 'transparent', count: 0 },
      { id: 0, name: 'Empty', color: 'transparent', count: 0 },
      { id: 0, name: 'Empty', color: 'transparent', count: 0 },
      { id: 0, name: 'Empty', color: 'transparent', count: 0 },
      { id: 0, name: 'Empty', color: 'transparent', count: 0 },
      { id: 0, name: 'Empty', color: 'transparent', count: 0 },
      { id: 0, name: 'Empty', color: 'transparent', count: 0 }
    );

    this.optionsModal = document.getElementById('optionsModal');
    this.syncInitialControls();
    this.renderHotbar();
    this.setupEventListeners();
  }

  damage(amount) {
    this.health = Math.max(0, this.health - amount);
    renderHeartsAndHunger(this.health, this.hunger);
    if (this.health === 0) this.callbacks.onPlayerDeath?.();
  }

  healAll() {
    this.health = 20;
    this.hunger = 20;
    renderHeartsAndHunger(this.health, this.hunger);
  }

  syncInitialControls() {
    const sens = this.config.mouseSensitivity || 1.0;
    document.getElementById('renderDistanceSlider').value = this.config.renderDistance;
    document.getElementById('renderDistanceValue').textContent = this.config.renderDistance;
    document.getElementById('resolutionScaleSlider').value = this.config.resolutionScale;
    document.getElementById('resolutionScaleValue').textContent = this.config.resolutionScale;
    document.getElementById('fovSlider').value = this.config.fov;
    document.getElementById('fovValue').textContent = this.config.fov;
    document.getElementById('sensitivitySlider').value = sens;
    document.getElementById('sensitivityValue').textContent = sens;
    document.getElementById('fpsCapSelect').value = this.config.fpsCap;

    const fogBtn = document.getElementById('fogToggle');
    fogBtn.classList.toggle('active', this.config.fogEnabled);
    fogBtn.textContent = `Fog: ${this.config.fogEnabled ? 'ON' : 'OFF'}`;

    const aoBtn = document.getElementById('aoToggle');
    aoBtn.classList.toggle('active', this.config.aoEnabled);
    aoBtn.textContent = `AO: ${this.config.aoEnabled ? 'ON' : 'OFF'}`;
  }

    renderHotbar() {
    const container = document.getElementById('mcHotbar');
    container.innerHTML = '';
    this.hotbar.forEach((slot, idx) => {
      const div = document.createElement('div');
      div.className = `mc-slot ${idx === this.selectedSlot ? 'selected' : ''}`;
      if (slot.id > 0 && slot.count > 0) {
        const icon = document.createElement('div');
        icon.className = 'mc-block-icon';
        icon.style.background = slot.color;
        const count = document.createElement('span');
        count.className = 'mc-slot-count';
        count.textContent = slot.count;
        div.appendChild(icon);
        div.appendChild(count);
      }
      container.appendChild(div);
    });
    const current = this.hotbar[this.selectedSlot];
    document.getElementById('mcItemLabel').textContent = current && current.count > 0 ? current.name : '';
  }

  getSelectedBlockId() {
    const slot = this.hotbar[this.selectedSlot];
    return slot && slot.count > 0 ? slot.id : 0;
  }

  addBlockToInventory(blockId) {
    const names = { 1: 'Grass', 2: 'Dirt', 3: 'Stone', 4: 'Sand', 5: 'Wood', 6: 'Leaves', 8: 'Bedrock', 9: 'Coal Ore', 10: 'Iron Ore', 11: 'Diamond Ore' };
    const colors = { 1: '#4da33b', 2: '#865934', 3: '#787878', 4: '#e6d08e', 5: '#6b4423', 6: '#2b8236', 8: '#2e2e2e', 9: '#1c1c1c', 10: '#d8af93', 11: '#4ee2ec' };

    this.xpProgress += 0.08;
    if (this.xpProgress >= 1) {
      this.xpProgress -= 1;
      this.xpLevel++;
      document.getElementById('mcXpLevel').textContent = this.xpLevel;
    }
    document.getElementById('mcXpFill').style.width = `${Math.round(this.xpProgress * 100)}%`;

    let slot = this.hotbar.find(s => s.id === blockId && s.count < 64);
    if (!slot) slot = this.hotbar.find(s => s.id === 0 || s.count === 0);
    if (slot) {
      slot.id = blockId;
      slot.name = names[blockId] || 'Block';
      slot.color = colors[blockId] || '#888';
      slot.count++;
      this.renderHotbar();
    }
  }

  consumeSelectedBlock() {
    const slot = this.hotbar[this.selectedSlot];
    if (slot && slot.count > 0) {
      slot.count--;
      if (slot.count === 0) slot.id = 0;
      this.renderHotbar();
    }
  }

  setupEventListeners() {
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.key === 'o' || e.key === 'O' || e.key === 'Escape') {
        e.preventDefault();
        this.toggleOptionsModal();
      }
      if (e.code >= 'Digit1' && e.code <= 'Digit9') {
        this.selectedSlot = parseInt(e.code.replace('Digit', ''), 10) - 1;
        this.renderHotbar();
      }
    });

    window.addEventListener('wheel', (e) => {
      if (this.optionsModal.classList.contains('visible')) return;
      this.selectedSlot = (this.selectedSlot + (e.deltaY > 0 ? 1 : -1) + 9) % 9;
      this.renderHotbar();
    });

    const bindSlider = (id, valId, cb) => {
      const el = document.getElementById(id);
      const valEl = document.getElementById(valId);
      if (!el || !valEl) return;
      el.addEventListener('input', () => {
        const v = parseFloat(el.value);
        valEl.textContent = v;
        if (cb) cb(v);
      });
    };

    bindSlider('renderDistanceSlider', 'renderDistanceValue', this.callbacks.onRenderDistanceChange);
    bindSlider('resolutionScaleSlider', 'resolutionScaleValue', this.callbacks.onResolutionScaleChange);
    bindSlider('fovSlider', 'fovValue', this.callbacks.onFovChange);
    bindSlider('sensitivitySlider', 'sensitivityValue', (v) => {
      this.config.mouseSensitivity = v;
      localStorage.setItem('mouseSensitivity', v.toString());
    });

    document.getElementById('fpsCapSelect').addEventListener('change', (e) => {
      this.callbacks.onFpsCapChange?.(parseInt(e.target.value, 10));
    });

    const fogBtn = document.getElementById('fogToggle');
    fogBtn.addEventListener('click', () => {
      const active = !fogBtn.classList.contains('active');
      fogBtn.classList.toggle('active', active);
      fogBtn.textContent = `Fog: ${active ? 'ON' : 'OFF'}`;
      this.callbacks.onFogToggle?.(active);
    });

    const aoBtn = document.getElementById('aoToggle');
    aoBtn.addEventListener('click', () => {
      const active = !aoBtn.classList.contains('active');
      aoBtn.classList.toggle('active', active);
      aoBtn.textContent = `AO: ${active ? 'ON' : 'OFF'}`;
      this.callbacks.onAoToggle?.(active);
    });

    document.getElementById('resumeButton').addEventListener('click', () => this.closeOptionsModal());
  }

  toggleOptionsModal() {
    this.optionsModal.classList.contains('visible') ? this.closeOptionsModal() : this.openOptionsModal();
  }

  openOptionsModal() {
    this.optionsModal.classList.add('visible');
    if (document.pointerLockElement) document.exitPointerLock();
    this.callbacks.onMenuStateChange?.(true);
  }

  closeOptionsModal() {
    this.optionsModal.classList.remove('visible');
    this.callbacks.onMenuStateChange?.(false);
  }

  updateStats({ fps, frameTime, calls, triangles, chunks, pos, flyMode }) {
    document.getElementById('fps').textContent = Math.round(fps);
    document.getElementById('frameTime').textContent = frameTime.toFixed(1);
    document.getElementById('calls').textContent = calls;
    document.getElementById('triangles').textContent = triangles;
    document.getElementById('chunks').textContent = chunks;
    document.getElementById('pos').textContent = `${Math.round(pos.x)}, ${Math.round(pos.y)}, ${Math.round(pos.z)}`;
    document.getElementById('flyMode').textContent = flyMode;
  }
}

