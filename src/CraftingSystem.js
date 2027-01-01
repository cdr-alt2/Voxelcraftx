export const ITEMS = {
  1:  { name: 'Grass', color: '#4da33b', type: 'block' },
  2:  { name: 'Dirt', color: '#865934', type: 'block' },
  3:  { name: 'Stone', color: '#787878', type: 'block' },
  4:  { name: 'Sand', color: '#e6d08e', type: 'block' },
  5:  { name: 'Wood', color: '#6b4423', type: 'block' },
  6:  { name: 'Leaves', color: '#2b8236', type: 'block' },
  8:  { name: 'Bedrock', color: '#2e2e2e', type: 'block' },
  9:  { name: 'Coal Ore', color: '#1c1c1c', type: 'block' },
  10: { name: 'Iron Ore', color: '#d8af93', type: 'block' },
  11: { name: 'Diamond Ore', color: '#4ee2ec', type: 'block' },
  12: { name: 'Oak Planks', color: '#b88c56', type: 'block' },
  13: { name: 'Sticks', color: '#8f6938', type: 'item' },
  20: { name: 'Wooden Pickaxe', color: '#b88c56', type: 'pickaxe', speed: 2.2, damage: 5 },
  21: { name: 'Stone Pickaxe', color: '#8f8f8f', type: 'pickaxe', speed: 3.6, damage: 6 },
  22: { name: 'Iron Pickaxe', color: '#d8d8d8', type: 'pickaxe', speed: 5.5, damage: 7 },
  23: { name: 'Diamond Pickaxe', color: '#4ee2ec', type: 'pickaxe', speed: 8.5, damage: 8 },
  24: { name: 'Wooden Axe', color: '#a37846', type: 'axe', speed: 2.4, damage: 6 },
  25: { name: 'Stone Axe', color: '#7a7a7a', type: 'axe', speed: 4.0, damage: 8 },
  26: { name: 'Iron Sword', color: '#e6e6e6', type: 'sword', speed: 1.5, damage: 10 },
  27: { name: 'Diamond Sword', color: '#38e8f5', type: 'sword', speed: 1.5, damage: 14 }
};

export const RECIPES = new Array(
  { outId: 12, outCount: 4, label: '4x Oak Planks', cost: new Array({ id: 5, count: 1 }) },
  { outId: 13, outCount: 4, label: '4x Sticks', cost: new Array({ id: 12, count: 2 }) },
  { outId: 20, outCount: 1, label: 'Wooden Pickaxe', cost: new Array({ id: 12, count: 3 }, { id: 13, count: 2 }) },
  { outId: 21, outCount: 1, label: 'Stone Pickaxe', cost: new Array({ id: 3, count: 3 }, { id: 13, count: 2 }) },
  { outId: 22, outCount: 1, label: 'Iron Pickaxe', cost: new Array({ id: 10, count: 3 }, { id: 13, count: 2 }) },
  { outId: 23, outCount: 1, label: 'Diamond Pickaxe', cost: new Array({ id: 11, count: 3 }, { id: 13, count: 2 }) },
  { outId: 24, outCount: 1, label: 'Wooden Axe', cost: new Array({ id: 12, count: 3 }, { id: 13, count: 2 }) },
  { outId: 25, outCount: 1, label: 'Stone Axe', cost: new Array({ id: 3, count: 3 }, { id: 13, count: 2 }) },
  { outId: 26, outCount: 1, label: 'Iron Sword', cost: new Array({ id: 10, count: 2 }, { id: 13, count: 1 }) },
  { outId: 27, outCount: 1, label: 'Diamond Sword', cost: new Array({ id: 11, count: 2 }, { id: 13, count: 1 }) }
);

export class CraftingUI {
  constructor(ui, callbacks) {
    this.ui = ui;
    this.callbacks = callbacks;
    this.isOpen = false;

    this.injectUI();
    this.bindKeys();
  }

  injectUI() {
    const style = document.createElement('style');
    style.textContent = `
      .mc-craft-modal {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 440px;
        max-width: 92vw;
        max-height: 80vh;
        overflow-y: auto;
        background: #c6c6c6;
        border: 3px solid #000;
        box-shadow: inset 3px 3px 0 #fff, inset -3px -3px 0 #555;
        padding: 16px;
        z-index: 1800;
        font-family: monospace;
        color: #222;
        display: none;
      }
      .mc-craft-modal.visible { display: block; }
      .mc-recipe-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: #8b8b8b;
        border: 2px solid #373737;
        padding: 8px 10px;
        margin-bottom: 6px;
        color: #fff;
        text-shadow: 1px 1px 0 #000;
      }
      .mc-recipe-row.craftable { background: #4a6b48; cursor: pointer; }
      .mc-recipe-row.craftable:hover { background: #5a8257; border-color: #fff; }
      .mc-recipe-left { display: flex; align-items: center; gap: 10px; }
      .mc-recipe-swatch { width: 20px; height: 20px; border: 1px solid #000; }
      .mc-recipe-cost { font-size: 12px; color: #ddd; }
    `;
    document.head.appendChild(style);

    this.modal = document.createElement('div');
    this.modal.className = 'mc-craft-modal';
    this.modal.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <strong style="font-size:16px">Crafting [E]</strong>
        <button id="closeCraftBtn" style="cursor:pointer;font-family:monospace;padding:3px 8px">X</button>
      </div>
      <div id="mcRecipeList"></div>
    `;
    document.body.appendChild(this.modal);

    document.getElementById('closeCraftBtn').addEventListener('click', () => this.close());
  }

  bindKeys() {
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.code === 'KeyE') {
        e.preventDefault();
        if (this.isOpen) this.close();
        else if (!this.callbacks.isBlocked?.()) this.open();
      } else if (e.key === 'Escape' && this.isOpen) {
        e.preventDefault();
        this.close();
      }
    });
  }

  open() {
    this.isOpen = true;
    this.modal.classList.add('visible');
    if (document.pointerLockElement) document.exitPointerLock();
    this.callbacks.onStateChange?.(true);
    this.render();
  }

  close() {
    this.isOpen = false;
    this.modal.classList.remove('visible');
    this.callbacks.onStateChange?.(false);
  }

  countItem(itemId) {
    let total = 0;
    for (let i = 0; i < this.ui.hotbar.length; i++) {
      if (this.ui.hotbar[i].id === itemId) total += this.ui.hotbar[i].count;
    }
    return total;
  }

  canCraft(recipe) {
    for (let i = 0; i < recipe.cost.length; i++) {
      if (this.countItem(recipe.cost[i].id) < recipe.cost[i].count) return false;
    }
    return true;
  }

  craft(recipe) {
    if (!this.canCraft(recipe)) return;
    for (let i = 0; i < recipe.cost.length; i++) {
      let needed = recipe.cost[i].count;
      for (let s = 0; s < this.ui.hotbar.length && needed > 0; s++) {
        const slot = this.ui.hotbar[s];
        if (slot.id === recipe.cost[i].id) {
          const take = Math.min(slot.count, needed);
          slot.count -= take;
          needed -= take;
          if (slot.count === 0) {
            slot.id = 0;
            slot.name = 'Empty';
            slot.color = 'transparent';
          }
        }
      }
    }
    for (let n = 0; n < recipe.outCount; n++) {
      this.ui.addBlockToInventory(recipe.outId);
    }
    this.callbacks.onCraftSuccess?.();
    this.render();
  }

  render() {
    const list = document.getElementById('mcRecipeList');
    list.innerHTML = '';

    RECIPES.forEach((recipe) => {
      const ok = this.canCraft(recipe);
      const outItem = ITEMS[recipe.outId];
      const costText = recipe.cost.map((c) => `${c.count} ${ITEMS[c.id]?.name || 'Item'}`).join(' + ');

      const row = document.createElement('div');
      row.className = `mc-recipe-row ${ok ? 'craftable' : ''}`;
      row.innerHTML = `
        <div class="mc-recipe-left">
          <div class="mc-recipe-swatch" style="background:${outItem.color}"></div>
          <div>
            <div style="font-weight:bold">${recipe.label}</div>
            <div class="mc-recipe-cost">${costText}</div>
          </div>
        </div>
        <div style="font-size:12px">${ok ? '[Click to Craft]' : 'Missing'}</div>
      `;
      if (ok) row.addEventListener('click', () => this.craft(recipe));
      list.appendChild(row);
    });
  }
}
