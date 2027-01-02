export class CommandConsole {
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.isOpen = false;
    this.history = new Array();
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
        width: 440px;
        max-width: 85vw;
        display: flex;
        flex-direction: column;
        gap: 3px;
        pointer-events: none;
        z-index: 1002;
        font-family: monospace;
        font-size: 13px;
      }
      .mc-chat-msg {
        background: rgba(0, 0, 0, 0.55);
        color: #ffffff;
        padding: 4px 8px;
        text-shadow: 1px 1px 0 #000;
        transition: opacity 0.4s;
      }
      .mc-chat-msg.error { color: #ff5555; }
      .mc-chat-msg.system { color: #aaaaaa; font-style: italic; }
      .mc-chat-input-wrap {
        position: fixed;
        bottom: 12px;
        left: 12px;
        right: 12px;
        display: none;
        z-index: 1005;
        pointer-events: auto;
      }
      .mc-chat-input-wrap.open { display: block; }
      .mc-chat-input {
        width: 100%;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.82);
        border: 1px solid rgba(255, 255, 255, 0.4);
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
    this.inputWrap.innerHTML = `<input type="text" class="mc-chat-input" id="mcChatInput" placeholder="Type a message or command (/host, /join, /gamemode, /tp, /help)..." autocomplete="off" />`;

    document.body.appendChild(this.logEl);
    document.body.appendChild(this.inputWrap);
    this.inputEl = document.getElementById('mcChatInput');
  }

  log(text, type = 'normal') {
    const div = document.createElement('div');
    div.className = `mc-chat-msg ${type}`;
    div.textContent = text;
    this.logEl.appendChild(div);

    while (this.logEl.children.length > 8) {
      this.logEl.removeChild(this.logEl.firstChild);
    }

    setTimeout(() => {
      if (!this.isOpen) div.style.opacity = '0';
    }, 6500);
    setTimeout(() => {
      if (div.parentNode) div.parentNode.removeChild(div);
    }, 7200);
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

  setupListeners() {
    window.addEventListener('keydown', (e) => {
      if (this.isOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.close();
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
      this.log('Commands: /host, /join, /gamemode, /tp, /give, /weather <clear|rain>, /time <day|night>, /summon <zombie|skeleton|creeper>, /clear, /heal, /kill', 'system');
    } else if (cmd === 'weather') {
      const mode = (parts[1] || '').toLowerCase();
      if (mode !== 'clear' && mode !== 'rain') {
        this.log('Usage: /weather <clear|rain>', 'error');
        return;
      }
      this.callbacks.onWeatherChange?.(mode);
      this.log(`Changing weather to ${mode}`, 'system');
    } else if (cmd === 'time') {
      const t = (parts[1] || '').toLowerCase();
      if (t !== 'day' && t !== 'night') {
        this.log('Usage: /time <day|night>', 'error');
        return;
      }
      this.callbacks.onTimeChange?.(t);
      this.log(`Set time to ${t}`, 'system');
    } else if (cmd === 'summon') {
      const mob = (parts[1] || '').toLowerCase();
      if (!['zombie', 'skeleton', 'creeper', 'pig', 'sheep', 'cow'].includes(mob)) {
        this.log('Usage: /summon <zombie|skeleton|creeper|pig|sheep|cow>', 'error');
        return;
      }
      this.callbacks.onSummon?.(mob);
      this.log(`Summoned ${mob}`, 'system');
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
      this.log(`Set own game mode to ${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode`, 'system');
    } else if (cmd === 'tp' || cmd === 'teleport') {
      if (parts.length < 4) {
        this.log('Usage: /tp <x> <y> <z> (supports ~ relative)', 'error');
        return;
      }
      const pos = this.callbacks.getPlayerPos();
      const parseCoord = (token, current) => {
        if (token === '~') return current;
        if (token.startsWith('~')) return current + (parseFloat(token.slice(1)) || 0);
        return parseFloat(token);
      };
      const tx = parseCoord(parts[1], pos.x);
      const ty = parseCoord(parts[2], pos.y);
      const tz = parseCoord(parts[3], pos.z);
      if (Number.isNaN(tx) || Number.isNaN(ty) || Number.isNaN(tz)) {
        this.log('Invalid coordinates.', 'error');
        return;
      }
      this.callbacks.onTeleport?.(tx, ty, tz);
      this.log(`Teleported Player to ${tx.toFixed(1)}, ${ty.toFixed(1)}, ${tz.toFixed(1)}`, 'system');
    } else if (cmd === 'give') {
      const blockName = (parts[1] || '').toLowerCase();
      const count = Math.min(64, Math.max(1, parseInt(parts[2], 10) || 64));
      const map = {
        grass: 1, grass_block: 1,
        dirt: 2,
        stone: 3,
        sand: 4,
        wood: 5, oak_log: 5, log: 5,
        leaves: 6, oak_leaves: 6,
        bedrock: 8,
        coal_ore: 9,
        iron_ore: 10,
        diamond_ore: 11,
        crafting_table: 12, table: 12,
        furnace: 13,
        cobble: 14, cobblestone: 14,
        torch: 33, torches: 33,
        chest: 36,
        door: 41, oak_door: 41,
        planks: 15, oak_planks: 15,
        stick: 102, sticks: 102,
        iron: 110, iron_ingot: 110,
        diamond: 111,
        coal: 112,
        porkchop: 201, raw_porkchop: 201,
        mutton: 202, raw_mutton: 202,
        cooked_porkchop: 203,
        cooked_mutton: 204
      };
      const id = map[blockName];
      if (!id) {
        this.log(`Unknown item "${blockName}". Try: wood, stone, crafting_table, furnace, coal_ore, iron_ore, diamond_ore, porkchop, mutton`, 'error');
        return;
      }
      this.callbacks.onGive?.(id, count);
      this.log(`Gave ${count} [${blockName}] to Player`, 'system');
    } else if (cmd === 'clear') {
      this.callbacks.onClear?.();
      this.log('Cleared the inventory of Player', 'system');
    } else if (cmd === 'heal') {
      this.callbacks.onHeal?.();
      this.log('Restored health and hunger', 'system');
    } else if (cmd === 'kill') {
      this.callbacks.onRespawn?.();
      this.log('Player fell out of the world', 'system');
    } else {
      this.log(`Unknown command: /${cmd}. Type /help for a list of commands.`, 'error');
    }
  }
}