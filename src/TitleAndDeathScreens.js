export class ScreenManager {
  constructor(saveManager, callbacks) {
    this.saveManager = saveManager;
    this.callbacks = callbacks;
    this.selectedWorldId = null;

    this.injectUI();
    this.bindEvents();
  }

  injectUI() {
    const style = document.createElement('style');
    style.textContent = `
      .mc-screen {
        position: fixed;
        inset: 0;
        z-index: 2000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: monospace;
        color: #fff;
        background-color: #261a12;
        background-image:
          linear-gradient(rgba(0,0,0,0.58), rgba(0,0,0,0.58)),
          repeating-conic-gradient(#3b281c 0% 25%, #2e1f15 0% 50%);
        background-size: 32px 32px;
      }
      .mc-screen.hidden { display: none; }
      .mc-logo-wrap { position: relative; margin-bottom: 36px; text-align: center; }
      .mc-logo {
        font-size: 46px;
        font-weight: bold;
        letter-spacing: 3px;
        color: #d8d8d8;
        text-shadow: 0 4px 0 #3f3f3f, 0 7px 0 #1a1a1a;
      }
      .mc-splash {
        position: absolute;
        right: -24px;
        bottom: -14px;
        color: #ffff55;
        font-size: 14px;
        font-weight: bold;
        text-shadow: 2px 2px 0 #3f3f00;
        transform: rotate(-14deg);
        animation: mcPulse 1.1s infinite alternate ease-in-out;
      }
      @keyframes mcPulse {
        from { transform: rotate(-14deg) scale(0.95); }
        to { transform: rotate(-14deg) scale(1.06); }
      }
      .mc-btn {
        width: 320px;
        padding: 12px;
        margin: 6px 0;
        background: #6e6e6e;
        border: 2px solid #000;
        box-shadow: inset 2px 2px 0 #a8a8a8, inset -2px -2px 0 #424242;
        color: #fff;
        font-family: monospace;
        font-size: 15px;
        font-weight: bold;
        text-shadow: 2px 2px 0 #222;
        cursor: pointer;
      }
      .mc-btn:hover:not(:disabled) {
        background: #7b88a8;
        box-shadow: inset 2px 2px 0 #bdc6de, inset -2px -2px 0 #4a546e;
      }
      .mc-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .mc-btn-sm { width: 154px; padding: 9px; font-size: 13px; }
      .mc-world-list {
        width: 440px;
        max-width: 90vw;
        height: 230px;
        overflow-y: auto;
        background: rgba(0, 0, 0, 0.65);
        border: 2px solid #555;
        padding: 8px;
        margin-bottom: 14px;
      }
      .mc-world-item {
        padding: 10px;
        border: 2px solid transparent;
        cursor: pointer;
        margin-bottom: 6px;
        background: rgba(255, 255, 255, 0.04);
      }
      .mc-world-item.selected {
        border-color: #fff;
        background: rgba(255, 255, 255, 0.14);
      }
      .mc-world-name { font-size: 15px; font-weight: bold; color: #fff; }
      .mc-world-meta { font-size: 12px; color: #aaa; margin-top: 3px; }
      .mc-row { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
      .mc-input-box {
        width: 310px;
        padding: 10px;
        margin: 6px 0 12px;
        background: #000;
        border: 2px solid #888;
        color: #fff;
        font-family: monospace;
        font-size: 14px;
      }
      .mc-death-screen {
        position: fixed;
        inset: 0;
        z-index: 2100;
        background: rgba(130, 12, 12, 0.68);
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: monospace;
        color: #fff;
      }
      .mc-death-screen.visible { display: flex; }
      .mc-death-title {
        font-size: 46px;
        font-weight: bold;
        text-shadow: 3px 3px 0 #3a0000;
        margin-bottom: 10px;
      }
    `;
    document.head.appendChild(style);

    this.titleScreen = document.createElement('div');
    this.titleScreen.className = 'mc-screen';
    this.titleScreen.innerHTML = `
      <div class="mc-logo-wrap">
        <div class="mc-logo">VOXELCRAFT</div>
        <div class="mc-splash">Chromebook Edition!</div>
      </div>
      <button class="mc-btn" id="btnSingleplayer">Singleplayer</button>
      <button class="mc-btn" id="btnTitleMultiplayer">Multiplayer (Join / Host Room)</button>
      <button class="mc-btn" id="btnTitleOptions">Options...</button>
    `;

    this.worldSelectScreen = document.createElement('div');
    this.worldSelectScreen.className = 'mc-screen hidden';
    this.worldSelectScreen.innerHTML = `
      <h2 style="margin-bottom:12px">Select World</h2>
      <div class="mc-world-list" id="mcWorldList"></div>
      <div class="mc-row">
        <button class="mc-btn mc-btn-sm" id="btnPlayWorld" disabled>Play Selected</button>
        <button class="mc-btn mc-btn-sm" id="btnNewWorldScreen">Create New World</button>
      </div>
      <div class="mc-row">
        <button class="mc-btn mc-btn-sm" id="btnDeleteWorld" disabled>Delete</button>
        <button class="mc-btn mc-btn-sm" id="btnBackToTitle">Cancel</button>
      </div>
    `;

    this.createWorldScreen = document.createElement('div');
    this.createWorldScreen.className = 'mc-screen hidden';
    this.createWorldScreen.innerHTML = `
      <h2 style="margin-bottom:14px">Create New World</h2>
      <div style="font-size:12px;color:#bbb">World Name</div>
      <input type="text" class="mc-input-box" id="newWorldName" value="New World" maxlength="28" />
      <div style="font-size:12px;color:#bbb">Seed (Leave blank for random)</div>
      <input type="text" class="mc-input-box" id="newWorldSeed" placeholder="e.g. 1337" maxlength="16" />
      <button class="mc-btn" id="btnToggleCreateMode">Game Mode: Survival</button>
      <div class="mc-row" style="margin-top:12px">
        <button class="mc-btn mc-btn-sm" id="btnConfirmCreate">Create World</button>
        <button class="mc-btn mc-btn-sm" id="btnCancelCreate">Cancel</button>
      </div>
    `;

    this.deathScreen = document.createElement('div');
    this.deathScreen.className = 'mc-death-screen';
    this.deathScreen.innerHTML = `
      <div class="mc-death-title">You Died!</div>
      <div style="margin-bottom:28px;font-size:15px;text-shadow:1px 1px 0 #000" id="mcDeathScore">Score: 0</div>
      <button class="mc-btn" id="btnRespawn">Respawn</button>
      <button class="mc-btn" id="btnDeathTitle">Title Screen</button>
    `;

    document.body.appendChild(this.titleScreen);
    document.body.appendChild(this.worldSelectScreen);
    document.body.appendChild(this.createWorldScreen);
    document.body.appendChild(this.deathScreen);

    const optionsModal = document.getElementById('optionsModal');
    if (optionsModal) {
      const quitBtn = document.createElement('button');
      quitBtn.className = 'resume-button';
      quitBtn.style.background = '#555';
      quitBtn.style.marginTop = '8px';
      quitBtn.textContent = 'Save & Quit to Title';
      quitBtn.addEventListener('click', () => this.callbacks.onSaveAndQuit?.());
      optionsModal.appendChild(quitBtn);
    }
  }

    bindEvents() {
    let createMode = 'survival';

    document.getElementById('btnSingleplayer').addEventListener('click', async () => {
      this.titleScreen.classList.add('hidden');
      this.worldSelectScreen.classList.remove('hidden');
      await this.refreshWorldList();
    });

    document.getElementById('btnTitleMultiplayer').addEventListener('click', () => {
      this.callbacks.onOpenMultiplayer?.();
    });

    document.getElementById('btnTitleOptions').addEventListener('click', () => {
      this.callbacks.onOpenOptions?.();
    });

    document.getElementById('btnBackToTitle').addEventListener('click', () => {
      this.worldSelectScreen.classList.add('hidden');
      this.titleScreen.classList.remove('hidden');
    });

    document.getElementById('btnNewWorldScreen').addEventListener('click', () => {
      this.worldSelectScreen.classList.add('hidden');
      this.createWorldScreen.classList.remove('hidden');
    });

    document.getElementById('btnCancelCreate').addEventListener('click', () => {
      this.createWorldScreen.classList.add('hidden');
      this.worldSelectScreen.classList.remove('hidden');
    });

    const modeBtn = document.getElementById('btnToggleCreateMode');
    modeBtn.addEventListener('click', () => {
      createMode = createMode === 'survival' ? 'creative' : 'survival';
      modeBtn.textContent = `Game Mode: ${createMode.charAt(0).toUpperCase() + createMode.slice(1)}`;
    });

    document.getElementById('btnConfirmCreate').addEventListener('click', async () => {
      const name = document.getElementById('newWorldName').value.trim() || 'New World';
      const rawSeed = document.getElementById('newWorldSeed').value.trim();
      const seed = rawSeed ? (parseInt(rawSeed, 10) || rawSeed.split('').reduce((a, c) => a + c.charCodeAt(0), 0)) : Math.floor(Math.random() * 999999);

      const worldData = {
        id: 'world_' + Date.now(),
        name,
        seed,
        gamemode: createMode,
        lastPlayed: Date.now(),
        player: null,
        hotbar: null,
        modifiedChunks: {}
      };
      await this.saveManager.saveWorld(worldData);
      this.createWorldScreen.classList.add('hidden');
      this.callbacks.onStartWorld?.(worldData);
    });

    document.getElementById('btnPlayWorld').addEventListener('click', async () => {
      if (!this.selectedWorldId) return;
      const worldData = await this.saveManager.loadWorld(this.selectedWorldId);
      if (worldData) {
        this.worldSelectScreen.classList.add('hidden');
        this.callbacks.onStartWorld?.(worldData);
      }
    });

    document.getElementById('btnDeleteWorld').addEventListener('click', async () => {
      if (!this.selectedWorldId) return;
      await this.saveManager.deleteWorld(this.selectedWorldId);
      this.selectedWorldId = null;
      await this.refreshWorldList();
    });

    document.getElementById('btnRespawn').addEventListener('click', () => {
      this.deathScreen.classList.remove('visible');
      this.callbacks.onRespawn?.();
    });

    document.getElementById('btnDeathTitle').addEventListener('click', () => {
      this.deathScreen.classList.remove('visible');
      this.callbacks.onSaveAndQuit?.();
    });
  }

  async refreshWorldList() {
    const listEl = document.getElementById('mcWorldList');
    const worlds = await this.saveManager.listWorlds();
    listEl.innerHTML = '';

    if (worlds.length === 0) {
      listEl.innerHTML = '<div style="padding:20px;text-align:center;color:#888">No saved worlds yet. Click "Create New World"!</div>';
    }

    worlds.forEach((w) => {
      const div = document.createElement('div');
      div.className = `mc-world-item ${w.id === this.selectedWorldId ? 'selected' : ''}`;
      const dateStr = new Date(w.lastPlayed).toLocaleString();
      div.innerHTML = `
        <div class="mc-world-name">${w.name}</div>
        <div class="mc-world-meta">${w.gamemode.toUpperCase()} | Seed: ${w.seed} | ${dateStr}</div>
      `;
      div.addEventListener('click', () => {
        this.selectedWorldId = w.id;
        document.getElementById('btnPlayWorld').disabled = false;
        document.getElementById('btnDeleteWorld').disabled = false;
        for (const child of listEl.children) child.classList.remove('selected');
        div.classList.add('selected');
      });
      listEl.appendChild(div);
    });
  }

  showDeathScreen(xpLevel) {
    if (document.pointerLockElement) document.exitPointerLock();
    document.getElementById('mcDeathScore').textContent = `Score: ${xpLevel * 100}`;
    this.deathScreen.classList.add('visible');
  }

  showTitleScreen() {
    if (document.pointerLockElement) document.exitPointerLock();
    this.titleScreen.classList.remove('hidden');
  }

  hideAllMenus() {
    this.titleScreen.classList.add('hidden');
    this.worldSelectScreen.classList.add('hidden');
    this.createWorldScreen.classList.add('hidden');
    this.deathScreen.classList.remove('visible');
  }
}
