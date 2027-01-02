import {
  ITEMS,
  ensureMinecraftGuiStyles,
  getSharedCursorAndTooltip,
  renderSlotVisual,
  renderCursorVisual,
  handleStandardSlotInteraction,
  quickMoveSlot
} from './CraftingSystem.js';

export const FURNACE_BLOCK_ID = 13;

export const SMELT_RECIPES = {
  201: { outputId: 203, cookTime: 4.0 }, // Raw Porkchop -> Cooked Porkchop
  202: { outputId: 204, cookTime: 4.0 }, // Raw Mutton -> Cooked Mutton
  208: { outputId: 209, cookTime: 4.0 }, // Raw Beef -> Steak
  10:  { outputId: 110, cookTime: 4.0 }, // Iron Ore -> Iron Ingot
  29:  { outputId: 118, cookTime: 4.0 }, // Gold Ore -> Gold Ingot
  11:  { outputId: 111, cookTime: 4.0 }, // Diamond Ore -> Diamond
  9:   { outputId: 112, cookTime: 4.0 }, // Coal Ore -> Coal
  14:  { outputId: 3,   cookTime: 4.0 }, // Cobblestone -> Stone
  4:   { outputId: 25,  cookTime: 4.0 }  // Sand -> Glass
};

// Burn duration in seconds per fuel item
export const FUEL_VALUES = {
  112: 32, // Coal (8 items)
  9:   24, // Coal Ore (6 items)
  5:   12, // Oak Log (3 items)
  16:  12, // Spruce Log
  18:  12, // Birch Log
  20:  12, // Acacia Log
  15:  8,  // Oak Planks (2 items)
  101: 8,  // Oak Planks legacy
  30:  8,  // Spruce Planks
  31:  8,  // Birch Planks
  32:  8,  // Acacia Planks
  102: 4   // Stick (1 item)
};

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

function createEmptyFurnace() {
  return {
    input: emptySlot(),
    fuel: emptySlot(),
    output: emptySlot(),
    burnTime: 0,
    maxBurnTime: 0,
    cookProgress: 0,
    cookTime: 4.0
  };
}

let furnaceStylesInjected = false;
function ensureFurnaceStyles() {
  if (furnaceStylesInjected) return;
  furnaceStylesInjected = true;
  const style = document.createElement('style');
  style.textContent = `
    .mc-furnace-top {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 2px 0 6px;
    }
    .mc-furnace-grid {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
    }
    .mc-furnace-left {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }
    .mc-flame-box {
      position: relative;
      width: 22px;
      height: 22px;
    }
    .mc-flame-bg, .mc-flame-lit {
      position: absolute;
      inset: 0;
    }
    .mc-flame-lit {
      overflow: hidden;
      clip-path: inset(100% 0 0 0);
    }
    .mc-arrow-box {
      position: relative;
      width: 34px;
      height: 24px;
    }
    .mc-arrow-bg, .mc-arrow-lit {
      position: absolute;
      inset: 0;
    }
    .mc-arrow-lit {
      overflow: hidden;
      clip-path: inset(0 100% 0 0);
    }
  `;
  document.head.appendChild(style);
}

const FLAME_BG_SVG = `<svg width="22" height="22" viewBox="0 0 14 14" shape-rendering="crispEdges"><path d="M6 1h2v2h1v2h2v2h1v4h-1v1H9v1H5v-1H3v-1H2V7h1V5h2V3h1V1z" fill="#8b8b8b"/></svg>`;
const FLAME_LIT_SVG = `<svg width="22" height="22" viewBox="0 0 14 14" shape-rendering="crispEdges"><path d="M6 1h2v2h1v2h2v2h1v4h-1v1H9v1H5v-1H3v-1H2V7h1V5h2V3h1V1z" fill="#ff5500"/><path d="M6 4h2v2h1v2h1v3H9v1H5v-1H4V8h1V6h1V4z" fill="#ffaa00"/><path d="M6 8h2v3H6V8z" fill="#ffff55"/></svg>`;
const ARROW_BG_SVG = `<svg width="34" height="24" viewBox="0 0 26 20"><path d="M0 7h15V2l11 8-11 8v-5H0V7z" fill="#8b8b8b"/></svg>`;
const ARROW_LIT_SVG = `<svg width="34" height="24" viewBox="0 0 26 20"><path d="M0 7h15V2l11 8-11 8v-5H0V7z" fill="#ffffff"/></svg>`;

export class FurnaceUI {
  constructor(ui, callbacks = {}) {
    this.ui = ui;
    this.callbacks = callbacks;
    this.isOpen = false;
    this.activeKey = null;
    this.furnaces = new Map();
    this.cursor = emptySlot();
    this.hoveredSlotAction = null;

    ensureMinecraftGuiStyles();
    ensureFurnaceStyles();
    const { cursorEl, tooltipEl } = getSharedCursorAndTooltip();
    this.cursorEl = cursorEl;
    this.tooltipEl = tooltipEl;

    this.injectUI();
    this.setupListeners();
  }

  getFurnace(key) {
    if (!this.furnaces.has(key)) {
      this.furnaces.set(key, createEmptyFurnace());
    }
    return this.furnaces.get(key);
  }

  clear() {
    this.close();
    this.furnaces.clear();
  }

  serialize() {
    const out = {};
    for (const [key, f] of this.furnaces.entries()) {
      if (f.input.count > 0 || f.fuel.count > 0 || f.output.count > 0 || f.burnTime > 0) {
        out[key] = {
          input: { id: f.input.id, count: f.input.count },
          fuel: { id: f.fuel.id, count: f.fuel.count },
          output: { id: f.output.id, count: f.output.count },
          burnTime: f.burnTime,
          maxBurnTime: f.maxBurnTime,
          cookProgress: f.cookProgress,
          cookTime: f.cookTime
        };
      }
    }
    return out;
  }

  deserialize(data) {
    this.furnaces.clear();
    if (!data || typeof data !== 'object') return;
    for (const [key, f] of Object.entries(data)) {
      const slotState = createEmptyFurnace();
      setSlotData(slotState.input, f.input?.id || 0, f.input?.count || 0);
      setSlotData(slotState.fuel, f.fuel?.id || 0, f.fuel?.count || 0);
      setSlotData(slotState.output, f.output?.id || 0, f.output?.count || 0);
      slotState.burnTime = f.burnTime || 0;
      slotState.maxBurnTime = f.maxBurnTime || 0;
      slotState.cookProgress = f.cookProgress || 0;
      slotState.cookTime = f.cookTime || 4.0;
      this.furnaces.set(key, slotState);
    }
  }

  removeFurnace(x, y, z) {
    const key = `${x},${y},${z}`;
    const f = this.furnaces.get(key);
    if (!f) return [];
    const drops = [];
    if (f.input.id > 0 && f.input.count > 0) drops.push({ id: f.input.id, count: f.input.count });
    if (f.fuel.id > 0 && f.fuel.count > 0) drops.push({ id: f.fuel.id, count: f.fuel.count });
    if (f.output.id > 0 && f.output.count > 0) drops.push({ id: f.output.id, count: f.output.count });
    this.furnaces.delete(key);
    if (this.activeKey === key) this.close();
    return drops;
  }

  injectUI() {
    this.backdrop = document.createElement('div');
    this.backdrop.className = 'mc-gui-backdrop';
    this.backdrop.innerHTML = `<div class="mc-gui-window" id="mcFurnaceWindow"></div>`;
    document.body.appendChild(this.backdrop);

    this.windowEl = this.backdrop.querySelector('#mcFurnaceWindow');
    this.backdrop.addEventListener('contextmenu', (e) => e.preventDefault());
    this.backdrop.addEventListener('mousedown', (e) => {
      if (e.target === this.backdrop) this.close();
    });
  }

  update(dt) {
    let activeChanged = false;

    for (const [key, f] of this.furnaces.entries()) {
      if (f.burnTime > 0) {
        f.burnTime = Math.max(0, f.burnTime - dt);
      }

      const recipe = f.input.count > 0 ? SMELT_RECIPES[f.input.id] : null;
      const canOutput = recipe && (
        f.output.count === 0 ||
        (f.output.id === recipe.outputId && f.output.count < 64)
      );

      if (recipe && canOutput) {
        f.cookTime = recipe.cookTime;

        if (f.burnTime <= 0 && f.fuel.count > 0 && FUEL_VALUES[f.fuel.id]) {
          f.maxBurnTime = FUEL_VALUES[f.fuel.id];
          f.burnTime = f.maxBurnTime;
          f.fuel.count--;
          if (f.fuel.count <= 0) setSlotData(f.fuel, 0, 0);
          if (key === this.activeKey) activeChanged = true;
        }

        if (f.burnTime > 0) {
          f.cookProgress += dt;
          if (f.cookProgress >= f.cookTime) {
            f.cookProgress -= f.cookTime;
            f.input.count--;
            if (f.input.count <= 0) setSlotData(f.input, 0, 0);

            setSlotData(f.output, recipe.outputId, f.output.count + 1);
            if (key === this.activeKey) {
              activeChanged = true;
              this.callbacks.onSmeltComplete?.(recipe.outputId);
            }
          }
        } else {
          f.cookProgress = Math.max(0, f.cookProgress - dt * 2);
        }
      } else {
        f.cookProgress = 0;
      }
    }

    if (this.isOpen && this.activeKey) {
      if (activeChanged) {
        this.render();
      } else {
        this.updateProgressVisuals();
      }
    }
  }

  updateProgressVisuals() {
    if (!this.activeKey || !this.flameLitEl || !this.arrowLitEl) return;
    const f = this.getFurnace(this.activeKey);
    const burnFrac = f.maxBurnTime > 0 ? Math.min(1, f.burnTime / f.maxBurnTime) : 0;
    const cookFrac = f.cookTime > 0 ? Math.min(1, f.cookProgress / f.cookTime) : 0;
    this.flameLitEl.style.clipPath = `inset(${((1 - burnFrac) * 100).toFixed(1)}% 0 0 0)`;
    this.arrowLitEl.style.clipPath = `inset(0 ${((1 - cookFrac) * 100).toFixed(1)}% 0 0)`;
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

  handleOutputInteract(outputSlot, isShift) {
    if (outputSlot.id <= 0 || outputSlot.count <= 0) return;
    if (isShift) {
      quickMoveSlot(outputSlot, [this.ui.hotbar, this.ui.inventory]);
      this.callbacks.onTakeOutput?.();
    } else if (this.cursor.id === 0 || this.cursor.count === 0) {
      setSlotData(this.cursor, outputSlot.id, outputSlot.count);
      setSlotData(outputSlot, 0, 0);
      this.callbacks.onTakeOutput?.();
    } else if (this.cursor.id === outputSlot.id && this.cursor.count < 64) {
      const move = Math.min(64 - this.cursor.count, outputSlot.count);
      this.cursor.count += move;
      outputSlot.count -= move;
      if (outputSlot.count <= 0) setSlotData(outputSlot, 0, 0);
      this.callbacks.onTakeOutput?.();
    }
  }

  render() {
    if (!this.activeKey) return;
    const f = this.getFurnace(this.activeKey);
    this.windowEl.innerHTML = '';
    this.hoveredSlotAction = null;
    this.tooltipEl.style.display = 'none';

    const top = document.createElement('div');
    top.className = 'mc-furnace-top';

    const title = document.createElement('div');
    title.className = 'mc-gui-label';
    title.textContent = 'Furnace';
    top.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'mc-furnace-grid';

    // Left column: Input -> Flame -> Fuel
    const leftCol = document.createElement('div');
    leftCol.className = 'mc-furnace-left';

    const inputEl = document.createElement('div');
    inputEl.className = 'mc-gui-slot';
    renderSlotVisual(inputEl, f.input);
    this.bindSlotEvents(inputEl, f.input, (isRight, isShift) => {
      if (isShift && !isRight) {
        quickMoveSlot(f.input, [this.ui.hotbar, this.ui.inventory]);
      } else {
        handleStandardSlotInteraction(f.input, this.cursor, isRight);
      }
    });
    leftCol.appendChild(inputEl);

    const flameBox = document.createElement('div');
    flameBox.className = 'mc-flame-box';
    flameBox.innerHTML = `<div class="mc-flame-bg">${FLAME_BG_SVG}</div><div class="mc-flame-lit">${FLAME_LIT_SVG}</div>`;
    this.flameLitEl = flameBox.querySelector('.mc-flame-lit');
    leftCol.appendChild(flameBox);

    const fuelEl = document.createElement('div');
    fuelEl.className = 'mc-gui-slot';
    renderSlotVisual(fuelEl, f.fuel);
    this.bindSlotEvents(fuelEl, f.fuel, (isRight, isShift) => {
      if (isShift && !isRight) {
        quickMoveSlot(f.fuel, [this.ui.hotbar, this.ui.inventory]);
      } else {
        handleStandardSlotInteraction(f.fuel, this.cursor, isRight);
      }
    });
    leftCol.appendChild(fuelEl);
    grid.appendChild(leftCol);

    // Progress Arrow
    const arrowBox = document.createElement('div');
    arrowBox.className = 'mc-arrow-box';
    arrowBox.innerHTML = `<div class="mc-arrow-bg">${ARROW_BG_SVG}</div><div class="mc-arrow-lit">${ARROW_LIT_SVG}</div>`;
    this.arrowLitEl = arrowBox.querySelector('.mc-arrow-lit');
    grid.appendChild(arrowBox);

    // Output Slot (take only)
    const outEl = document.createElement('div');
    outEl.className = 'mc-gui-slot output-big';
    renderSlotVisual(outEl, f.output);
    this.bindSlotEvents(outEl, f.output, (_isRight, isShift) => {
      this.handleOutputInteract(f.output, isShift);
    });
    grid.appendChild(outEl);

    top.appendChild(grid);
    this.windowEl.appendChild(top);

    // Inventory + Hotbar
    const invWrap = document.createElement('div');
    invWrap.className = 'mc-inv-section';

    const invLbl = document.createElement('div');
    invLbl.className = 'mc-gui-label';
    invLbl.textContent = 'Inventory';
    invWrap.appendChild(invLbl);

    const buildRowGrid = (slotsArray, isHotbar) => {
      const g = document.createElement('div');
      g.className = 'mc-gui-grid-9';
      for (let i = 0; i < slotsArray.length; i++) {
        const slot = slotsArray[i];
        const el = document.createElement('div');
        el.className = 'mc-gui-slot';
        renderSlotVisual(el, slot);
        this.bindSlotEvents(el, slot, (isRight, isShift) => {
          if (isShift && !isRight) {
            if (SMELT_RECIPES[slot.id]) {
              quickMoveSlot(slot, [[f.input]]);
            } else if (FUEL_VALUES[slot.id]) {
              quickMoveSlot(slot, [[f.fuel]]);
            } else {
              quickMoveSlot(slot, [isHotbar ? this.ui.inventory : this.ui.hotbar]);
            }
          } else {
            handleStandardSlotInteraction(slot, this.cursor, isRight);
          }
        });
        g.appendChild(el);
      }
      return g;
    };

    invWrap.appendChild(buildRowGrid(this.ui.inventory, false));
    const gap = document.createElement('div');
    gap.className = 'mc-hotbar-gap';
    invWrap.appendChild(gap);
    invWrap.appendChild(buildRowGrid(this.ui.hotbar, true));

    this.windowEl.appendChild(invWrap);

    const hint = document.createElement('div');
    hint.className = 'mc-gui-footer-hint';
    hint.textContent = 'Click: Pick/Place | [F] or Right-Click: Split / Place 1 | Shift+Click: Quick Load | [E]: Close';
    this.windowEl.appendChild(hint);

    this.updateProgressVisuals();
    renderCursorVisual(this.cursorEl, this.cursor);
  }

  open(x, y, z) {
    if (this.callbacks.isBlocked?.()) return;
    this.activeKey = `${x},${y},${z}`;
    this.getFurnace(this.activeKey);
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
