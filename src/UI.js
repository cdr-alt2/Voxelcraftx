import { renderHeartsAndHunger } from './StatusIcons.js';
import { ITEMS } from './CraftingSystem.js';
import { getItemIconUrl } from './ItemIcons.js';

function createEmptySlot() {
  return { id: 0, name: 'Empty', color: 'transparent', count: 0 };
}

export class UI {
  constructor(config, callbacks) {
    this.health = 20;
    this.hunger = 20;
    this.saturation = 5.0;
    this.exhaustion = 0.0;
    this.regenTimer = 0;
    this.starveTimer = 0;
    this.config = config;
    this.callbacks = callbacks;
    this.selectedSlot = 0;
    this.xpProgress = 0.35;
    this.xpLevel = 1;
    renderHeartsAndHunger(this.health, this.hunger);

    this.hotbar = Array.from({ length: 9 }, () => createEmptySlot());
    this.inventory = Array.from({ length: 27 }, () => createEmptySlot());
    this.armor = Array.from({ length: 4 }, () => createEmptySlot());

    this.optionsModal = document.getElementById('optionsModal');
    this.perfHudEl = document.getElementById('perfHud');
    this.syncInitialControls();
    this.renderHotbar();
    this.setupEventListeners();
  }

  getArmorDefense() {
    let total = 0;
    for (const slot of this.armor) {
      if (slot && slot.id > 0 && slot.count > 0) {
        total += ITEMS[slot.id]?.defense || 0;
      }
    }
    return Math.min(20, total);
  }

  addExhaustion(amount) {
    if (amount <= 0) return;
    this.exhaustion += amount;
    let changed = false;
    while (this.exhaustion >= 4.0) {
      this.exhaustion -= 4.0;
      if (this.saturation > 0) {
        this.saturation = Math.max(0, this.saturation - 1.0);
      } else if (this.hunger > 0) {
        this.hunger = Math.max(0, this.hunger - 1);
        changed = true;
      }
    }
    if (changed) renderHeartsAndHunger(this.health, this.hunger);
  }

  damage(amount, fromStarvation = false) {
    if (amount <= 0) {
      renderHeartsAndHunger(this.health, this.hunger);
      return;
    }
    const defense = fromStarvation ? 0 : this.getArmorDefense();
    const reduced = Math.max(1, Math.round(amount * (1 - defense * 0.03)));
    this.health = Math.max(0, this.health - reduced);
    if (!fromStarvation) {
      // Taking damage adds exhaustion proportional to damage so hunger/saturation depletes
      this.addExhaustion(reduced * 1.2);
    }
    renderHeartsAndHunger(this.health, this.hunger);
    if (this.health === 0) this.callbacks.onPlayerDeath?.();
  }

  eat(hungerGain, saturationGain = 0) {
    if (this.hunger >= 20 && this.health >= 20) return false;
    this.hunger = Math.min(20, this.hunger + hungerGain);
    const sat = saturationGain || hungerGain * 0.6;
    this.saturation = Math.min(this.hunger, this.saturation + sat);
    renderHeartsAndHunger(this.health, this.hunger);
    return true;
  }

  updateSurvival(dt, isSprinting, distanceMoved, gamemode) {
    if (gamemode !== 'survival') return;

    // Sprinting drains saturation then hunger via exhaustion
    if (isSprinting && distanceMoved > 0) {
      this.addExhaustion(distanceMoved * 0.14);
    }

    // Natural health regeneration when hunger >= 18 (real Minecraft)
    if (this.hunger >= 18 && this.health < 20 && this.health > 0) {
      this.regenTimer += dt;
      if (this.regenTimer >= 3.5) {
        this.regenTimer = 0;
        this.health = Math.min(20, this.health + 1);
        this.addExhaustion(3.0);
        renderHeartsAndHunger(this.health, this.hunger);
      }
    } else {
      this.regenTimer = 0;
    }

    // Starvation damage when hunger === 0
    if (this.hunger === 0 && this.health > 1) {
      this.starveTimer += dt;
      if (this.starveTimer >= 4.0) {
        this.starveTimer = 0;
        this.damage(1, true);
      }
    } else {
      this.starveTimer = 0;
    }
  }

  healAll() {
    this.health = 20;
    this.hunger = 20;
    this.saturation = 5.0;
    this.exhaustion = 0.0;
    renderHeartsAndHunger(this.health, this.hunger);
  }

  setPerfHudVisible(visible) {
    this.config.showPerfHud = Boolean(visible);
    this.config.save();
    if (this.perfHudEl) this.perfHudEl.classList.toggle('hidden', !this.config.showPerfHud);
    const btn = document.getElementById('perfHudToggle');
    if (btn) {
      btn.classList.toggle('active', this.config.showPerfHud);
      btn.textContent = `Perf HUD [F3]: ${this.config.showPerfHud ? 'ON' : 'OFF'}`;
    }
  }

  syncInitialControls() {
    const sens = this.config.mouseSensitivity || 1.0;
    document.getElementById('renderDistanceSlider').value = this.config.renderDistance;
    document.getElementById('renderDistanceValue').textContent = this.config.renderDistance;
    document.getElementById('resolutionScaleSlider').value = this.config.resolutionScale;
    document.getElementById('resolutionScaleValue').textContent = this.config.resolutionScale;
    document.getElementById('chunkUpdatesSlider').value = this.config.chunkUpdatesPerFrame;
    document.getElementById('chunkUpdatesValue').textContent = this.config.chunkUpdatesPerFrame;
    document.getElementById('maxMobsSlider').value = this.config.maxMobs;
    document.getElementById('maxMobsValue').textContent = this.config.maxMobs;
    document.getElementById('fovSlider').value = this.config.fov;
    document.getElementById('fovValue').textContent = this.config.fov;
    document.getElementById('sensitivitySlider').value = sens;
    document.getElementById('sensitivityValue').textContent = sens;
    document.getElementById('fpsCapSelect').value = this.config.fpsCap;

    if (this.perfHudEl) this.perfHudEl.classList.toggle('hidden', !this.config.showPerfHud);

    const setToggle = (id, active, text) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle('active', active);
      el.textContent = text;
    };

    setToggle('perfHudToggle', this.config.showPerfHud, `Perf HUD [F3]: ${this.config.showPerfHud ? 'ON' : 'OFF'}`);
    setToggle('leavesToggle', this.config.fancyLeaves, `Leaves: ${this.config.fancyLeaves ? 'Fancy' : 'Fast'}`);
    setToggle('cloudsToggle', this.config.cloudsEnabled, `Clouds: ${this.config.cloudsEnabled ? 'ON' : 'OFF'}`);
    setToggle('weatherToggle', this.config.weatherEnabled, `Rain FX: ${this.config.weatherEnabled ? 'ON' : 'OFF'}`);
    setToggle('fogToggle', this.config.fogEnabled, `Fog: ${this.config.fogEnabled ? 'ON' : 'OFF'}`);
    setToggle('aoToggle', this.config.aoEnabled, `Smooth AO: ${this.config.aoEnabled ? 'ON' : 'OFF'}`);
  }

    renderHotbar() {
    const container = document.getElementById('mcHotbar');
    container.innerHTML = '';
    this.hotbar.forEach((slot, idx) => {
      const div = document.createElement('div');
      div.className = `mc-slot ${idx === this.selectedSlot ? 'selected' : ''}`;
      if (slot.id > 0 && slot.count > 0) {
        const icon = document.createElement('img');
        icon.className = 'mc-item-img';
        icon.src = getItemIconUrl(slot.id);
        icon.alt = slot.name || '';
        icon.draggable = false;
        div.appendChild(icon);
        if (slot.count > 1) {
          const count = document.createElement('span');
          count.className = 'mc-slot-count';
          count.textContent = slot.count;
          div.appendChild(count);
        }
      }
      div.addEventListener('click', () => {
        this.selectedSlot = idx;
        this.renderHotbar();
      });
      div.style.pointerEvents = 'auto';
      container.appendChild(div);
    });
    const current = this.hotbar[this.selectedSlot];
    document.getElementById('mcItemLabel').textContent = current && current.count > 0 ? current.name : '';
  }

  getSelectedBlockId() {
    const slot = this.hotbar[this.selectedSlot];
    return slot && slot.count > 0 ? slot.id : 0;
  }

  addXp(amount) {
    if (amount <= 0) return;
    this.xpProgress += amount;
    while (this.xpProgress >= 1) {
      this.xpProgress -= 1;
      this.xpLevel++;
      document.getElementById('mcXpLevel').textContent = this.xpLevel;
    }
    document.getElementById('mcXpFill').style.width = `${Math.round(this.xpProgress * 100)}%`;
  }

  addBlockToInventory(blockId, amount = 1) {
    const info = ITEMS[blockId] || { name: 'Block', color: '#888' };
    let remaining = amount;

    const allSlots = [...this.hotbar, ...this.inventory];
    // 1. Stack into existing matching slots first
    for (const slot of allSlots) {
      if (remaining <= 0) break;
      if (slot.id === blockId && slot.count < 64) {
        const add = Math.min(64 - slot.count, remaining);
        slot.count += add;
        slot.name = info.name;
        slot.color = info.color;
        remaining -= add;
      }
    }
    // 2. Fill empty slots
    for (const slot of allSlots) {
      if (remaining <= 0) break;
      if (slot.id === 0 || slot.count === 0) {
        const add = Math.min(64, remaining);
        slot.id = blockId;
        slot.name = info.name;
        slot.color = info.color;
        slot.count = add;
        remaining -= add;
      }
    }
    this.renderHotbar();
    return amount - remaining;
  }

  clearAllSlots() {
    for (let i = 0; i < this.hotbar.length; i++) this.hotbar[i] = createEmptySlot();
    for (let i = 0; i < this.inventory.length; i++) this.inventory[i] = createEmptySlot();
    this.renderHotbar();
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
      if (e.code === 'F3') {
        e.preventDefault();
        this.setPerfHudVisible(!this.config.showPerfHud);
        return;
      }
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
    bindSlider('chunkUpdatesSlider', 'chunkUpdatesValue', (v) => this.callbacks.onChunkUpdatesChange?.(Math.round(v)));
    bindSlider('maxMobsSlider', 'maxMobsValue', (v) => this.callbacks.onMaxMobsChange?.(Math.round(v)));
    bindSlider('fovSlider', 'fovValue', this.callbacks.onFovChange);
    bindSlider('sensitivitySlider', 'sensitivityValue', (v) => {
      this.config.mouseSensitivity = v;
      localStorage.setItem('mouseSensitivity', v.toString());
    });

    document.getElementById('fpsCapSelect').addEventListener('change', (e) => {
      this.callbacks.onFpsCapChange?.(parseInt(e.target.value, 10));
    });

    const bindToggle = (id, labelFn, cb) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const active = !btn.classList.contains('active');
        btn.classList.toggle('active', active);
        btn.textContent = labelFn(active);
        cb?.(active);
      });
    };

    bindToggle('perfHudToggle', (a) => `Perf HUD [F3]: ${a ? 'ON' : 'OFF'}`, (a) => this.setPerfHudVisible(a));
    bindToggle('leavesToggle', (a) => `Leaves: ${a ? 'Fancy' : 'Fast'}`, this.callbacks.onFancyLeavesToggle);
    bindToggle('cloudsToggle', (a) => `Clouds: ${a ? 'ON' : 'OFF'}`, this.callbacks.onCloudsToggle);
    bindToggle('weatherToggle', (a) => `Rain FX: ${a ? 'ON' : 'OFF'}`, this.callbacks.onWeatherToggle);
    bindToggle('fogToggle', (a) => `Fog: ${a ? 'ON' : 'OFF'}`, this.callbacks.onFogToggle);
    bindToggle('aoToggle', (a) => `Smooth AO: ${a ? 'ON' : 'OFF'}`, this.callbacks.onAoToggle);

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
    if (!this.config.showPerfHud) return;
    document.getElementById('fps').textContent = Math.round(fps);
    document.getElementById('frameTime').textContent = frameTime.toFixed(1);
    document.getElementById('calls').textContent = calls;
    document.getElementById('triangles').textContent = triangles;
    document.getElementById('chunks').textContent = chunks;
    document.getElementById('pos').textContent = `${Math.round(pos.x)}, ${Math.round(pos.y)}, ${Math.round(pos.z)}`;
    document.getElementById('flyMode').textContent = flyMode;
  }
}

