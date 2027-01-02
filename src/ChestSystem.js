import {
  ITEMS,
  ensureMinecraftGuiStyles,
  getSharedCursorAndTooltip,
  renderSlotVisual,
  renderCursorVisual,
  handleStandardSlotInteraction,
  quickMoveSlot
} from './CraftingSystem.js';

export const CHEST_BLOCK_ID = 36;

function emptySlot() {
  return { id: 0, name: 'Empty', color: 'transparent', count: 0 };
}

function setSlotData(slot, id, count) {
  if (!id || count <= 0) {
    slot.id = 0;
    slot.name = 'Empty';
    slot.color = 'transparent';
    slot.count = 0;
  } else {
    const info = ITEMS[id] || { name: `Item #${id}`, color: '#888' };
    slot.id = id;
    slot.name = info.name;
    slot.color = info.color;
    slot.count = count;
  }
}

function createEmptyChestSlots() {
  return Array.from({ length: 27 }, () => emptySlot());
}

export class ChestUI {
  constructor(ui, callbacks = {}) {
    this.ui = ui;
    this.callbacks = callbacks;
    this.isOpen = false;
    this.activeKey = null;
    this.chests = new Map();
    this.cursor = emptySlot();
    this.hoveredSlotAction = null;

    ensureMinecraftGuiStyles();
    const { cursorEl, tooltipEl } = getSharedCursorAndTooltip();
    this.cursorEl = cursorEl;
    this.tooltipEl = tooltipEl;

    this.injectUI();
    this.setupListeners();
  }

  getChest(key) {
    if (!this.chests.has(key)) {
      this.chests.set(key, createEmptyChestSlots());
    }
    return this.chests.get(key);
  }

  clear() {
    this.close();
    this.chests.clear();
  }

  serialize() {
    const out = {};
    for (const [key, slots] of this.chests.entries()) {
      const hasItems = slots.some((s) => s.id > 0 && s.count > 0);
      if (hasItems) {
        out[key] = slots.map((s) => ({ id: s.id, count: s.count }));
      }
    }
    return out;
  }

  deserialize(data) {
    this.chests.clear();
    if (!data || typeof data !== 'object') return;
    for (const [key, arr] of Object.entries(data)) {
      const slots = createEmptyChestSlots();
      if (Array.isArray(arr)) {
        for (let i = 0; i < Math.min(27, arr.length); i++) {
          setSlotData(slots[i], arr[i]?.id || 0, arr[i]?.count || 0);
        }
      }
      this.chests.set(key, slots);
    }
  }

  removeChest(x, y, z) {
    const key = `${x},${y},${z}`;
    const slots = this.chests.get(key);
    if (!slots) return [];
    const drops = [];
    for (const s of slots) {
      if (s.id > 0 && s.count > 0) drops.push({ id: s.id, count: s.count });
    }
    this.chests.delete(key);
    if (this.activeKey === key) this.close();
    return drops;
  }

  injectUI() {
    this.backdrop = document.createElement('div');
    this.backdrop.className = 'mc-gui-backdrop';
    this.backdrop.innerHTML = `<div class="mc-gui-window" id="mcChestWindow"></div>`;
    document.body.appendChild(this.backdrop);

    this.windowEl = this.backdrop.querySelector('#mcChestWindow');
    this.backdrop.addEventListener('contextmenu', (e) => e.preventDefault());
    this.backdrop.addEventListener('mousedown', (e) => {
      if (e.target === this.backdrop) this.close();
    });
  }

  bindSlotEvents(el, slot, onInteract) {
    el.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isRight = e.button === 2;
      onInteract(isRight, e.shiftKey);
      this.ui.renderHotbar();
      this.render();
    });

    el.addEventListener('mouseenter', () => {
      this.hoveredSlotAction = () => {
        onInteract(true, false);
        this.ui.renderHotbar();
        this.render();
      };
      if (slot && slot.id > 0 && slot.count > 0) {
        this.tooltipEl.textContent = slot.name;
        this.tooltipEl.style.display = 'block';
      } else {
        this.tooltipEl.style.display = 'none';
      }
    });

    el.addEventListener('mouseleave', () => {
      this.hoveredSlotAction = null;
      this.tooltipEl.style.display = 'none';
    });
  }

  render() {
    if (!this.activeKey) return;
    const chestSlots = this.getChest(this.activeKey);
    this.windowEl.innerHTML = '';
    this.hoveredSlotAction = null;
    this.tooltipEl.style.display = 'none';

    // Chest Section (3x9 = 27 slots)
    const chestSec = document.createElement('div');
    chestSec.className = 'mc-inv-section';

    const title = document.createElement('div');
    title.className = 'mc-gui-label';
    title.textContent = 'Chest';
    chestSec.appendChild(title);

    const chestGrid = document.createElement('div');
    chestGrid.className = 'mc-gui-grid-9';
    for (let i = 0; i < 27; i++) {
      const slot = chestSlots[i];
      const el = document.createElement('div');
      el.className = 'mc-gui-slot';
      renderSlotVisual(el, slot);
      this.bindSlotEvents(el, slot, (isRight, isShift) => {
        if (isShift && !isRight) {
          quickMoveSlot(slot, [this.ui.hotbar, this.ui.inventory]);
        } else {
          handleStandardSlotInteraction(slot, this.cursor, isRight);
        }
      });
      chestGrid.appendChild(el);
    }
    chestSec.appendChild(chestGrid);
    this.windowEl.appendChild(chestSec);

    // Player Inventory Section (3x9 + 1x9)
    const invSec = document.createElement('div');
    invSec.className = 'mc-inv-section';

    const invLbl = document.createElement('div');
    invLbl.className = 'mc-gui-label';
    invLbl.textContent = 'Inventory';
    invSec.appendChild(invLbl);

    const buildPlayerGrid = (slotsArr) => {
      const g = document.createElement('div');
      g.className = 'mc-gui-grid-9';
      for (let i = 0; i < slotsArr.length; i++) {
        const slot = slotsArr[i];
        const el = document.createElement('div');
        el.className = 'mc-gui-slot';
        renderSlotVisual(el, slot);
        this.bindSlotEvents(el, slot, (isRight, isShift) => {
          if (isShift && !isRight) {
            quickMoveSlot(slot, [chestSlots]);
          } else {
            handleStandardSlotInteraction(slot, this.cursor, isRight);
          }
        });
        g.appendChild(el);
      }
      return g;
    };

    invSec.appendChild(buildPlayerGrid(this.ui.inventory));
    const gap = document.createElement('div');
    gap.className = 'mc-hotbar-gap';
    invSec.appendChild(gap);
    invSec.appendChild(buildPlayerGrid(this.ui.hotbar));
    this.windowEl.appendChild(invSec);

    const hint = document.createElement('div');
    hint.className = 'mc-gui-footer-hint';
    hint.textContent = 'Click: Pick/Place | [F] or Right-Click: Split / Place 1 | Shift+Click: Quick Move | [E]: Close';
    this.windowEl.appendChild(hint);

    renderCursorVisual(this.cursorEl, this.cursor);
  }

  open(x, y, z) {
    if (this.callbacks.isBlocked?.()) return;
    this.activeKey = `${x},${y},${z}`;
    this.getChest(this.activeKey);
    this.isOpen = true;
    this.backdrop.classList.add('open');
    this.render();
    if (document.pointerLockElement) document.exitPointerLock();
    this.callbacks.onStateChange?.(true);
  }

  close() {
    if (!this.isOpen) return;
    if (this.cursor.id > 0 && this.cursor.count > 0) {
      this.ui.addBlockToInventory(this.cursor.id, this.cursor.count);
      setSlotData(this.cursor, 0, 0);
      this.ui.renderHotbar();
    }
    this.isOpen = false;
    this.activeKey = null;
    this.backdrop.classList.remove('open');
    this.cursorEl.style.display = 'none';
    this.tooltipEl.style.display = 'none';
    this.hoveredSlotAction = null;
    this.callbacks.onStateChange?.(false);
  }

  setupListeners() {
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (e.key === 'Escape' || e.code === 'KeyE') {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.close();
      } else if (e.code === 'KeyF' && !e.repeat && this.hoveredSlotAction) {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.hoveredSlotAction();
      }
    }, true);
  }
}
