export const ITEMS = {
  1: { id: 1, name: 'Grass Block', color: '#5da130', isBlock: true, category: 'blocks' },
  2: { id: 2, name: 'Dirt', color: '#8b5a2b', isBlock: true, category: 'blocks' },
  3: { id: 3, name: 'Stone', color: '#7d7d7d', isBlock: true, category: 'blocks' },
  4: { id: 4, name: 'Sand', color: '#e2cf8b', isBlock: true, category: 'blocks' },
  5: { id: 5, name: 'Oak Log', color: '#6e4726', isBlock: true, category: 'blocks' },
  6: { id: 6, name: 'Oak Leaves', color: '#3b7a2a', isBlock: true, category: 'blocks' },
  8: { id: 8, name: 'Bedrock', color: '#333333', isBlock: true, category: 'blocks' },
  9: { id: 9, name: 'Coal Ore', color: '#595959', isBlock: true, category: 'blocks' },
  10: { id: 10, name: 'Iron Ore', color: '#9e8b7e', isBlock: true, category: 'blocks' },
  11: { id: 11, name: 'Diamond Ore', color: '#58b8c9', isBlock: true, category: 'blocks' },
  12: { id: 12, name: 'Crafting Table', color: '#b57b3c', isBlock: true, category: 'blocks' },

  // Tools & crafting intermediates (IDs 100+)
  101: { id: 101, name: 'Oak Planks', color: '#c48b4b', isBlock: false, category: 'materials' },
  102: { id: 102, name: 'Stick', color: '#9c6b36', isBlock: false, category: 'materials' },
  103: { id: 103, name: 'Wooden Pickaxe', color: '#b88246', isBlock: false, category: 'tools', toolType: 'pickaxe', tier: 1, speed: 2.2 },
  104: { id: 104, name: 'Stone Pickaxe', color: '#8f8f8f', isBlock: false, category: 'tools', toolType: 'pickaxe', tier: 2, speed: 3.6 },
  105: { id: 105, name: 'Iron Pickaxe', color: '#d8d8d8', isBlock: false, category: 'tools', toolType: 'pickaxe', tier: 3, speed: 5.0 },
  106: { id: 106, name: 'Wooden Axe', color: '#b88246', isBlock: false, category: 'tools', toolType: 'axe', tier: 1, speed: 2.2 },
  107: { id: 107, name: 'Stone Axe', color: '#8f8f8f', isBlock: false, category: 'tools', toolType: 'axe', tier: 2, speed: 3.6 },
  108: { id: 108, name: 'Wooden Shovel', color: '#b88246', isBlock: false, category: 'tools', toolType: 'shovel', tier: 1, speed: 2.2 },
  109: { id: 109, name: 'Stone Shovel', color: '#8f8f8f', isBlock: false, category: 'tools', toolType: 'shovel', tier: 2, speed: 3.6 }
};

export const RECIPES = [
  // Pocket / 2x2 recipes
  {
    id: 'oak_planks',
    label: 'Oak Planks (x4)',
    outputId: 101,
    outputCount: 4,
    requiresTable: false,
    ingredients: [{ id: 5, count: 1 }]
  },
  {
    id: 'sticks',
    label: 'Sticks (x4)',
    outputId: 102,
    outputCount: 4,
    requiresTable: false,
    ingredients: [{ id: 101, count: 2 }]
  },
  {
    id: 'crafting_table',
    label: 'Crafting Table',
    outputId: 12,
    outputCount: 1,
    requiresTable: false,
    ingredients: [{ id: 101, count: 4 }]
  },

  // Crafting Table recipes
  {
    id: 'wood_pickaxe',
    label: 'Wooden Pickaxe',
    outputId: 103,
    outputCount: 1,
    requiresTable: true,
    ingredients: [
      { id: 101, count: 3 },
      { id: 102, count: 2 }
    ]
  },
  {
    id: 'stone_pickaxe',
    label: 'Stone Pickaxe',
    outputId: 104,
    outputCount: 1,
    requiresTable: true,
    ingredients: [
      { id: 3, count: 3 },
      { id: 102, count: 2 }
    ]
  },
  {
    id: 'iron_pickaxe',
    label: 'Iron Pickaxe',
    outputId: 105,
    outputCount: 1,
    requiresTable: true,
    ingredients: [
      { id: 10, count: 3 },
      { id: 102, count: 2 }
    ]
  },
  {
    id: 'wood_axe',
    label: 'Wooden Axe',
    outputId: 106,
    outputCount: 1,
    requiresTable: true,
    ingredients: [
      { id: 101, count: 3 },
      { id: 102, count: 2 }
    ]
  },
  {
    id: 'stone_axe',
    label: 'Stone Axe',
    outputId: 107,
    outputCount: 1,
    requiresTable: true,
    ingredients: [
      { id: 3, count: 3 },
      { id: 102, count: 2 }
    ]
  },
  {
    id: 'wood_shovel',
    label: 'Wooden Shovel',
    outputId: 108,
    outputCount: 1,
    requiresTable: true,
    ingredients: [
      { id: 101, count: 1 },
      { id: 102, count: 2 }
    ]
  },
  {
    id: 'stone_shovel',
    label: 'Stone Shovel',
    outputId: 109,
    outputCount: 1,
    requiresTable: true,
    ingredients: [
      { id: 3, count: 1 },
      { id: 102, count: 2 }
    ]
  }
];

export class CraftingUI {
  constructor(ui, callbacks = {}) {
    this.ui = ui;
    this.callbacks = callbacks;
    this.isOpen = false;
    this.tableMode = false;

    this.injectUI();
    this.setupListeners();
  }

  injectUI() {
    const style = document.createElement('style');
    style.textContent = `
      .mc-craft-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.65);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 1800;
        font-family: monospace;
      }
      .mc-craft-backdrop.open { display: flex; }
      .mc-craft-panel {
        width: 460px;
        max-width: 92vw;
        max-height: 82vh;
        overflow-y: auto;
        background: #2b2b2b;
        border: 2px solid #9e9e9e;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.7);
        padding: 16px;
        color: #fff;
      }
      .mc-craft-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
        border-bottom: 1px solid #555;
        padding-bottom: 8px;
      }
      .mc-craft-title { font-size: 16px; font-weight: bold; }
      .mc-craft-close {
        background: #444;
        color: #fff;
        border: 1px solid #888;
        padding: 4px 10px;
        cursor: pointer;
        font-family: monospace;
      }
      .mc-craft-list { display: flex; flex-direction: column; gap: 8px; }
      .mc-craft-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #1c1c1c;
        border: 1px solid #484848;
        padding: 8px 10px;
        gap: 10px;
      }
      .mc-craft-info { display: flex; align-items: center; gap: 10px; }
      .mc-craft-swatch {
        width: 24px;
        height: 24px;
        border: 1px solid #fff;
        flex-shrink: 0;
      }
      .mc-craft-name { font-size: 14px; font-weight: bold; }
      .mc-craft-ing { font-size: 11px; color: #bdbdbd; margin-top: 2px; }
      .mc-craft-btn {
        background: #3d7a2c;
        color: #fff;
        border: 1px solid #76c95d;
        padding: 6px 12px;
        cursor: pointer;
        font-family: monospace;
      }
      .mc-craft-btn:disabled {
        background: #3a3a3a;
        border-color: #555;
        color: #888;
        cursor: not-allowed;
      }
    `;
    document.head.appendChild(style);

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'mc-craft-backdrop';
    this.backdrop.innerHTML = `
      <div class="mc-craft-panel">
        <div class="mc-craft-header">
          <span class="mc-craft-title" id="mcCraftTitle">Crafting</span>
          <button type="button" class="mc-craft-close" id="mcCraftClose">Close (E)</button>
        </div>
        <div class="mc-craft-list" id="mcCraftList"></div>
      </div>
    `;
    document.body.appendChild(this.backdrop);

    this.titleEl = this.backdrop.querySelector('#mcCraftTitle');
    this.listEl = this.backdrop.querySelector('#mcCraftList');
    this.backdrop.querySelector('#mcCraftClose').addEventListener('click', () => this.close());
    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });
  }

  countItem(itemId) {
    if (!Array.isArray(this.ui?.hotbar)) return 0;
    return this.ui.hotbar.reduce((sum, slot) => (slot && slot.id === itemId ? sum + (slot.count || 0) : sum), 0);
  }

  consumeItem(itemId, needed) {
    let remaining = needed;
    for (const slot of this.ui.hotbar) {
      if (!slot || slot.id !== itemId || remaining <= 0) continue;
      const take = Math.min(slot.count || 0, remaining);
      slot.count -= take;
      remaining -= take;
      if (slot.count <= 0) {
        slot.id = 0;
        slot.name = 'Empty';
        slot.color = 'transparent';
        slot.count = 0;
      }
    }
    this.ui.renderHotbar();
  }

  canCraft(recipe) {
    if (recipe.requiresTable && !this.tableMode) return false;
    return recipe.ingredients.every((ing) => this.countItem(ing.id) >= ing.count);
  }

  craftRecipe(recipe) {
    if (!this.canCraft(recipe)) return;
    for (const ing of recipe.ingredients) {
      this.consumeItem(ing.id, ing.count);
    }
    for (let i = 0; i < recipe.outputCount; i++) {
      this.ui.addBlockToInventory?.(recipe.outputId);
    }
    this.ui.renderHotbar();
    this.callbacks.onCraftSuccess?.(recipe);
    this.renderRecipes();
  }

  renderRecipes() {
    this.titleEl.textContent = this.tableMode ? 'Crafting Table (All Recipes)' : 'Pocket Crafting (2x2)';
    this.listEl.innerHTML = '';

    const visible = RECIPES.filter((r) => this.tableMode || !r.requiresTable);
    for (const recipe of visible) {
      const item = ITEMS[recipe.outputId] || { name: 'Item', color: '#888' };
      const row = document.createElement('div');
      row.className = 'mc-craft-row';

      const ingText = recipe.ingredients
        .map((ing) => `${ITEMS[ing.id]?.name || `#${ing.id}`} x${ing.count}`)
        .join(', ');

      const info = document.createElement('div');
      info.className = 'mc-craft-info';
      info.innerHTML = `
        <div class="mc-craft-swatch" style="background:${item.color}"></div>
        <div>
          <div class="mc-craft-name">${recipe.label}</div>
          <div class="mc-craft-ing">Needs: ${ingText}</div>
        </div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mc-craft-btn';
      btn.textContent = 'Craft';
      btn.disabled = !this.canCraft(recipe);
      btn.addEventListener('click', () => this.craftRecipe(recipe));

      row.appendChild(info);
      row.appendChild(btn);
      this.listEl.appendChild(row);
    }
  }

  open(useTable = false) {
    if (this.callbacks.isBlocked?.()) return;
    this.tableMode = Boolean(useTable);
    this.isOpen = true;
    this.backdrop.classList.add('open');
    this.renderRecipes();
    if (document.pointerLockElement) document.exitPointerLock();
    this.callbacks.onStateChange?.(true);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.tableMode = false;
    this.backdrop.classList.remove('open');
    this.callbacks.onStateChange?.(false);
  }

  setupListeners() {
    window.addEventListener('keydown', (e) => {
      if (this.isOpen) {
        if (e.key === 'Escape' || e.code === 'KeyE') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.close();
        }
        return;
      }

      if (!this.callbacks.isBlocked?.() && e.code === 'KeyE') {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.open(false);
      }
    }, true);
  }
}