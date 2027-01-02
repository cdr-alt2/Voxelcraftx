import { ITEMS } from './CraftingSystem.js';

const ITEM_ALIASES = {
  grass: 1, grass_block: 1,
  dirt: 2,
  stone: 3,
  sand: 4,
  wood: 5, log: 5, oak_log: 5,
  leaves: 6, oak_leaves: 6,
  water: 7,
  bedrock: 8,
  coal_ore: 9,
  iron_ore: 10,
  diamond_ore: 11,
  table: 12, crafting_table: 12,
  furnace: 13,
  cobble: 14, cobblestone: 14,
  planks: 15, oak_planks: 15,
  spruce_log: 16, spruce_leaves: 17,
  birch_log: 18, birch_leaves: 19,
  acacia_log: 20, acacia_leaves: 21,
  snow: 22, snowy_grass: 22,
  sandstone: 23,
  gravel: 24,
  glass: 25,
  hay: 26, hay_bale: 26,
  farmland: 27,
  wheat_crops: 28,
  gold_ore: 29,
  spruce_planks: 30, birch_planks: 31, acacia_planks: 32,
  torch: 33, torches: 33,
  path: 34, grass_path: 34,
  pumpkin: 35,
  chest: 36,
  door: 41, oak_door: 41,
  stick: 102, sticks: 102,
  iron: 110, iron_ingot: 110,
  diamond: 111,
  coal: 112,
  gold: 118, gold_ingot: 118,
  porkchop: 201, raw_porkchop: 201,
  mutton: 202, raw_mutton: 202,
  cooked_porkchop: 203,
  cooked_mutton: 204,
  wheat: 205,
  bread: 206,
  apple: 207,
  beef: 208, raw_beef: 208,
  steak: 209
};

function buildItemLookup() {
  const lookup = { ...ITEM_ALIASES };
  for (const [idStr, meta] of Object.entries(ITEMS)) {
    const id = parseInt(idStr, 10);
    const slug = meta.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    if (!(slug in lookup)) lookup[slug] = id;
  }
  return lookup;
}

const ITEM_LOOKUP = buildItemLookup();

const ALL_COMMANDS = [
  'help', 'gamemode', 'gm', 'time', 'weather', 'tp', 'teleport', 'spawn',
  'give', 'kit', 'summon', 'kill', 'setblock', 'fill', 'fly', 'heal',
  'feed', 'xp', 'clear', 'seed', 'pos', 'host', 'join'
];

const KITS = {
  starter: [[103, 1], [106, 1], [114, 1], [206, 8], [33, 16]],
  iron: [[105, 1], [121, 1], [123, 1], [116, 1], [125, 1], [126, 1], [127, 1], [128, 1], [203, 16]],
  diamond: [[113, 1], [122, 1], [124, 1], [117, 1], [129, 1], [130, 1], [131, 1], [132, 1], [209, 16]],
  food: [[203, 16], [204, 16], [209, 16], [206, 16], [207, 16]],
  builder: [[15, 64], [14, 64], [25, 32], [33, 32], [41, 6], [12, 1], [13, 1], [36, 2]]
};

export class CommandConsole {
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.isOpen = false;
    this.history = [];
    this.historyIdx = -1;

    this.injectUI();
    this.setupListeners();
  }

  injectUI() {
    const style = document.createElement('style');
    style.textContent = `
      .mc-chat-log {
        position: fixed;
        bottom: 95px;
        left: 12px;
        width: 480px;
        max-width: 88vw;
        display: flex;
        flex-direction: column;
        gap: 3px;
        pointer-events: none;
        z-index: 1002;
        font-family: monospace;
        font-size: 13px;
      }
      .mc-chat-msg {
        background: rgba(0, 0, 0, 0.58);
        color: #ffffff;
        padding: 4px 8px;
        text-shadow: 1px 1px 0 #000;
        transition: opacity 0.4s;
      }
      .mc-chat-msg.error { color: #ff6b6b; }
      .mc-chat-msg.system { color: #cfcfcf; font-style: italic; }
      .mc-chat-msg.success { color: #8dff7a; }
      .mc-chat-input-wrap {
        position: fixed;
        bottom: 12px;
        left: 12px;
        right: 12px;
        display: none;
        z-index: 2400;
        pointer-events: auto;
      }
      .mc-chat-input-wrap.open { display: block; }
      .mc-chat-input {
        width: 100%;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.86);
        border: 1px solid rgba(255, 255, 255, 0.45);
        color: #ffffff;
        font-family: monospace;
        font-size: 14px;
        padding: 8px 10px;
        outline: none;
      }
    `;
    document.head.appendChild(style);

    this.logEl = document.createElement('div');
    this.logEl.className = 'mc-chat-log';

    this.inputWrap = document.createElement('div');
    this.inputWrap.className = 'mc-chat-input-wrap';
    this.inputWrap.innerHTML = `<input type="text" class="mc-chat-input" id="mcChatInput" placeholder="Chat or command (/help, /give, /kit, /tp, /time, /weather, /summon, /fill) — Tab to autocomplete" autocomplete="off" />`;

    document.body.appendChild(this.logEl);
    document.body.appendChild(this.inputWrap);
    this.inputEl = document.getElementById('mcChatInput');
  }

  log(text, type = 'normal') {
    const div = document.createElement('div');
    div.className = `mc-chat-msg ${type}`;
    div.textContent = text;
    this.logEl.appendChild(div);

    while (this.logEl.children.length > 10) {
      this.logEl.removeChild(this.logEl.firstChild);
    }

    setTimeout(() => {
      if (!this.isOpen) div.style.opacity = '0';
    }, 7500);
    setTimeout(() => {
      if (div.parentNode) div.parentNode.removeChild(div);
    }, 8200);
  }

  open(prefill = '') {
    if (this.isOpen) return;
    this.isOpen = true;
    this.inputWrap.classList.add('open');
    this.inputEl.value = prefill;
    for (const child of this.logEl.children) child.style.opacity = '1';

    if (document.pointerLockElement) document.exitPointerLock();
    this.callbacks.onOpenStateChange?.(true);
    setTimeout(() => {
      this.inputEl.focus();
      this.inputEl.setSelectionRange(this.inputEl.value.length, this.inputEl.value.length);
    }, 15);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.inputWrap.classList.remove('open');
    this.inputEl.blur();
    this.callbacks.onOpenStateChange?.(false);
  }

  handleAutocomplete() {
    const val = this.inputEl.value;
    if (!val.startsWith('/')) return;
    const parts = val.slice(1).split(/\s+/);
    if (parts.length === 1) {
      const prefix = parts[0].toLowerCase();
      const match = ALL_COMMANDS.find((c) => c.startsWith(prefix));
      if (match) this.inputEl.value = `/${match} `;
    } else if (parts[0].toLowerCase() === 'give' && parts.length === 2) {
      const prefix = parts[1].toLowerCase();
      const match = Object.keys(ITEM_LOOKUP).find((k) => k.startsWith(prefix));
      if (match) this.inputEl.value = `/give ${match} `;
    } else if (parts[0].toLowerCase() === 'kit' && parts.length === 2) {
      const prefix = parts[1].toLowerCase();
      const match = Object.keys(KITS).find((k) => k.startsWith(prefix));
      if (match) this.inputEl.value = `/kit ${match}`;
    } else if (parts[0].toLowerCase() === 'summon' && parts.length === 2) {
      const prefix = parts[1].toLowerCase();
      const match = ['zombie', 'skeleton', 'creeper', 'pig', 'sheep', 'cow'].find((m) => m.startsWith(prefix));
      if (match) this.inputEl.value = `/summon ${match} `;
    }
  }

  setupListeners() {
    window.addEventListener('keydown', (e) => {
      if (this.isOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.close();
        } else if (e.key === 'Tab') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.handleAutocomplete();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          e.stopImmediatePropagation();
          const raw = this.inputEl.value.trim();
          if (raw) {
            this.history.push(raw);
            this.historyIdx = this.history.length;
            this.execute(raw);
          }
          this.close();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (this.historyIdx > 0) {
            this.historyIdx--;
            this.inputEl.value = this.history[this.historyIdx];
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (this.historyIdx < this.history.length - 1) {
            this.historyIdx++;
            this.inputEl.value = this.history[this.historyIdx];
          } else {
            this.historyIdx = this.history.length;
            this.inputEl.value = '';
          }
        }
        return;
      }

      if (!this.callbacks.isMenuOpen?.()) {
        if (e.code === 'Slash' || e.key === '/') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.open('/');
        } else if (e.code === 'KeyT' || e.key === 't' || e.key === 'T') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.open('');
        }
      }
    }, true);
  }

  resolveItemId(token) {
    if (!token) return 0;
    const raw = token.toLowerCase();
    if (raw === 'air') return 0;
    if (/^\d+$/.test(raw)) {
      const n = parseInt(raw, 10);
      return ITEMS[n] ? n : 0;
    }
    return ITEM_LOOKUP[raw] || 0;
  }

  parseCoord(token, current) {
    if (!token) return NaN;
    if (token === '~') return current;
    if (token.startsWith('~')) return current + (parseFloat(token.slice(1)) || 0);
    return parseFloat(token);
  }

  execute(raw) {
    if (!raw.startsWith('/')) {
      const sender = this.callbacks.getUsername?.() || 'Player';
      this.log(`<${sender}> ${raw}`);
      this.callbacks.onSendChat?.(raw);
      return;
    }

    const parts = raw.slice(1).trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();

    if (cmd === 'help') {
      const topic = (parts[1] || '').toLowerCase();
      if (topic === 'world') {
        this.log('World: /time <day|noon|sunset|night|midnight>, /weather <clear|rain> [sec], /setblock <x y z block>, /fill <x1 y1 z1 x2 y2 z2 block>, /seed, /pos', 'system');
      } else if (topic === 'player') {
        this.log('Player: /gamemode <survival|creative|spectator>, /fly, /tp <x y z|spawn>, /spawn, /heal, /feed, /xp <add|set> <lvl>, /clear, /kill [self|mobs|hostiles]', 'system');
      } else if (topic === 'items') {
        this.log('Items/Mobs: /give <item|id> [count], /kit <starter|iron|diamond|food|builder>, /summon <zombie|skeleton|creeper|pig|sheep|cow> [count]', 'system');
      } else {
        this.log('Commands: /gamemode, /fly, /tp, /spawn, /give, /kit, /summon, /kill, /time, /weather, /setblock, /fill, /heal, /feed, /xp, /clear, /seed, /pos, /host, /join', 'system');
        this.log('Tip: Type /help world, /help player, or /help items for details. Press Tab to autocomplete!', 'system');
      }
    } else if (cmd === 'weather') {
      const mode = (parts[1] || '').toLowerCase();
      const dur = parts[2] ? parseInt(parts[2], 10) : null;
      if (mode !== 'clear' && mode !== 'rain') {
        this.log('Usage: /weather <clear|rain> [seconds]', 'error');
        return;
      }
      this.callbacks.onWeatherChange?.(mode, Number.isFinite(dur) ? dur : null);
      this.log(`Weather set to ${mode}${Number.isFinite(dur) ? ` (${dur}s)` : ''}`, 'success');
    } else if (cmd === 'time') {
      const sub = (parts[1] || '').toLowerCase();
      const arg = (sub === 'set' || sub === 'add') ? (parts[2] || '').toLowerCase() : sub;
      const presets = { day: 0.12, noon: 0.25, sunset: 0.48, dusk: 0.48, night: 0.68, midnight: 0.75, dawn: 0.02 };
      if (sub === 'add') {
        const delta = parseFloat(arg);
        if (Number.isNaN(delta)) {
          this.log('Usage: /time add <0.0-1.0 or ticks>', 'error');
          return;
        }
        const frac = Math.abs(delta) > 1 ? delta / 24000 : delta;
        this.callbacks.onTimeAdd?.(frac);
        this.log(`Advanced time by ${delta}`, 'success');
        return;
      }
      if (arg in presets) {
        this.callbacks.onTimeSet?.(presets[arg]);
        this.log(`Set time to ${arg}`, 'success');
        return;
      }
      const num = parseFloat(arg);
      if (!Number.isNaN(num)) {
        const frac = num > 1 ? (num % 24000) / 24000 : Math.max(0, Math.min(1, num));
        this.callbacks.onTimeSet?.(frac);
        this.log(`Set time to ${num}`, 'success');
        return;
      }
      this.log('Usage: /time <day|noon|sunset|night|midnight|dawn> or /time add <amount>', 'error');
    } else if (cmd === 'summon') {
      const mob = (parts[1] || '').toLowerCase();
      const count = Math.min(10, Math.max(1, parseInt(parts[2], 10) || 1));
      if (!['zombie', 'skeleton', 'creeper', 'pig', 'sheep', 'cow'].includes(mob)) {
        this.log('Usage: /summon <zombie|skeleton|creeper|pig|sheep|cow> [1-10]', 'error');
        return;
      }
      for (let i = 0; i < count; i++) this.callbacks.onSummon?.(mob);
      this.log(`Summoned ${count}x ${mob}`, 'success');
    } else if (cmd === 'kit') {
      const kitName = (parts[1] || '').toLowerCase();
      const items = KITS[kitName];
      if (!items) {
        this.log(`Available kits: ${Object.keys(KITS).join(', ')}`, 'error');
        return;
      }
      for (const [id, count] of items) this.callbacks.onGive?.(id, count);
      this.log(`Equipped kit [${kitName}]`, 'success');
    } else if (cmd === 'fly') {
      const flying = this.callbacks.onToggleFly?.();
      this.log(`Flight mode: ${flying ? 'ON' : 'OFF'}`, 'success');
    } else if (cmd === 'spawn') {
      this.callbacks.onSpawnTeleport?.();
      this.log('Teleported to world spawn', 'success');
    } else if (cmd === 'seed') {
      const seed = this.callbacks.getSeed?.();
      this.log(`World Seed: ${seed ?? 'Unknown'}`, 'system');
    } else if (cmd === 'pos' || cmd === 'locate') {
      const info = this.callbacks.getPosInfo?.();
      if (info) this.log(info, 'system');
    } else if (cmd === 'feed') {
      this.callbacks.onFeed?.();
      this.log('Restored hunger and saturation', 'success');
    } else if (cmd === 'xp') {
      const mode = (parts[1] || '').toLowerCase();
      const amt = parseInt(parts[2], 10);
      if ((mode !== 'add' && mode !== 'set') || Number.isNaN(amt)) {
        this.log('Usage: /xp <add|set> <levels>', 'error');
        return;
      }
      this.callbacks.onXp?.(mode, amt);
      this.log(`${mode === 'add' ? 'Added' : 'Set'} XP level (${amt})`, 'success');
    } else if (cmd === 'setblock') {
      if (parts.length < 5) {
        this.log('Usage: /setblock <x> <y> <z> <block|air>', 'error');
        return;
      }
      const pos = this.callbacks.getPlayerPos();
      const tx = Math.floor(this.parseCoord(parts[1], pos.x));
      const ty = Math.floor(this.parseCoord(parts[2], pos.y));
      const tz = Math.floor(this.parseCoord(parts[3], pos.z));
      const blockToken = parts[4].toLowerCase();
      const id = blockToken === 'air' ? 0 : this.resolveItemId(blockToken);
      if (Number.isNaN(tx) || Number.isNaN(ty) || Number.isNaN(tz) || (blockToken !== 'air' && (!id || !ITEMS[id]?.isBlock))) {
        this.log('Invalid coordinates or block name.', 'error');
        return;
      }
      this.callbacks.onSetBlock?.(tx, ty, tz, id);
      this.log(`Placed ${blockToken} at ${tx}, ${ty}, ${tz}`, 'success');
    } else if (cmd === 'fill') {
      if (parts.length < 8) {
        this.log('Usage: /fill <x1> <y1> <z1> <x2> <y2> <z2> <block|air>', 'error');
        return;
      }
      const pos = this.callbacks.getPlayerPos();
      const x1 = Math.floor(this.parseCoord(parts[1], pos.x));
      const y1 = Math.floor(this.parseCoord(parts[2], pos.y));
      const z1 = Math.floor(this.parseCoord(parts[3], pos.z));
      const x2 = Math.floor(this.parseCoord(parts[4], pos.x));
      const y2 = Math.floor(this.parseCoord(parts[5], pos.y));
      const z2 = Math.floor(this.parseCoord(parts[6], pos.z));
      const blockToken = parts[7].toLowerCase();
      const id = blockToken === 'air' ? 0 : this.resolveItemId(blockToken);
      if ([x1, y1, z1, x2, y2, z2].some(Number.isNaN) || (blockToken !== 'air' && (!id || !ITEMS[id]?.isBlock))) {
        this.log('Invalid fill coordinates or block name.', 'error');
        return;
      }
      const count = this.callbacks.onFill?.(x1, y1, z1, x2, y2, z2, id) || 0;
      this.log(`Filled ${count} blocks with ${blockToken}`, 'success');
    } else if (cmd === 'host') {
      this.callbacks.onHostRoom?.(parts[1] || '');
    } else if (cmd === 'join') {
      const code = parts[1];
      const url = parts[2];
      const name = parts[3];
      if (!code || !url) {
        this.log('Usage: /join <CODE> <ws://or-wss://url> [name]', 'error');
        return;
      }
      this.callbacks.onJoinRoom?.({ room: code.toUpperCase(), url, name });
    } else if (cmd === 'gamemode' || cmd === 'gm') {
      const modeArg = (parts[1] || '').toLowerCase();
      let mode = null;
      if (modeArg === 'creative' || modeArg === 'c' || modeArg === '1') mode = 'creative';
      else if (modeArg === 'survival' || modeArg === 's' || modeArg === '0') mode = 'survival';
      else if (modeArg === 'spectator' || modeArg === 'sp' || modeArg === '3') mode = 'spectator';

      if (!mode) {
        this.log('Usage: /gamemode <survival|creative|spectator>', 'error');
        return;
      }
      this.callbacks.onGamemodeChange?.(mode);
      this.log(`Set own game mode to ${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode`, 'success');
    } else if (cmd === 'tp' || cmd === 'teleport') {
      if ((parts[1] || '').toLowerCase() === 'spawn') {
        this.callbacks.onSpawnTeleport?.();
        this.log('Teleported to world spawn', 'success');
        return;
      }
      if (parts.length < 4) {
        this.log('Usage: /tp <x> <y> <z> (supports ~ relative) or /tp spawn', 'error');
        return;
      }
      const pos = this.callbacks.getPlayerPos();
      const tx = this.parseCoord(parts[1], pos.x);
      const ty = this.parseCoord(parts[2], pos.y);
      const tz = this.parseCoord(parts[3], pos.z);
      if (Number.isNaN(tx) || Number.isNaN(ty) || Number.isNaN(tz)) {
        this.log('Invalid coordinates.', 'error');
        return;
      }
      this.callbacks.onTeleport?.(tx, ty, tz);
      this.log(`Teleported Player to ${tx.toFixed(1)}, ${ty.toFixed(1)}, ${tz.toFixed(1)}`, 'success');
    } else if (cmd === 'give') {
      const blockName = (parts[1] || '').toLowerCase();
      const count = Math.min(64, Math.max(1, parseInt(parts[2], 10) || 1));
      const id = this.resolveItemId(blockName);
      if (!id) {
        this.log(`Unknown item "${blockName}". Press Tab after /give to autocomplete!`, 'error');
        return;
      }
      this.callbacks.onGive?.(id, count);
      this.log(`Gave ${count}x ${ITEMS[id].name}`, 'success');
    } else if (cmd === 'clear') {
      this.callbacks.onClear?.();
      this.log('Cleared inventory', 'system');
    } else if (cmd === 'heal') {
      this.callbacks.onHeal?.();
      this.log('Restored health, hunger, and saturation', 'success');
    } else if (cmd === 'kill') {
      const target = (parts[1] || 'self').toLowerCase();
      if (target === 'mobs' || target === 'hostiles' || target === 'all') {
        const killed = this.callbacks.onKillMobs?.(target) || 0;
        this.log(`Removed ${killed} ${target === 'hostiles' ? 'hostile ' : ''}mobs`, 'success');
      } else {
        this.callbacks.onRespawn?.();
        this.log('Player fell out of the world', 'system');
      }
    } else {
      this.log(`Unknown command: /${cmd}. Type /help for a list of commands.`, 'error');
    }
  }
}
