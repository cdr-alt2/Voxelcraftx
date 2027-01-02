export function generateJoinCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'VOX-';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export class MultiplayerUI {
  constructor(callbacks = {}) {
    this.callbacks = callbacks;
    this.isOpen = false;
    this.injectUI();
    this.bindEvents();
  }

  injectUI() {
    const style = document.createElement('style');
    style.textContent = `
      .mc-mp-btn {
        position: fixed;
        top: 12px;
        right: 12px;
        z-index: 1500;
        background: #4a6b48;
        color: #fff;
        border: 2px solid #000;
        box-shadow: inset 2px 2px 0 #7da879, inset -2px -2px 0 #293d28;
        font-family: monospace;
        font-size: 12px;
        font-weight: bold;
        padding: 6px 10px;
        cursor: pointer;
      }
      .mc-mp-btn:hover { background: #5a8257; }
      .mc-mp-modal {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 390px;
        max-width: 92vw;
        background: #c6c6c6;
        border: 3px solid #000;
        box-shadow: inset 3px 3px 0 #fff, inset -3px -3px 0 #555;
        padding: 14px;
        z-index: 2200;
        font-family: monospace;
        color: #222;
        display: none;
      }
      .mc-mp-modal.open { display: block; }
      .mc-mp-row { margin-bottom: 10px; }
      .mc-mp-label { display: block; font-size: 12px; font-weight: bold; margin-bottom: 4px; }
      .mc-mp-input {
        width: 100%;
        box-sizing: border-box;
        padding: 6px 8px;
        font-family: monospace;
        font-size: 13px;
        border: 2px solid #373737;
        background: #fff;
        color: #111;
      }
      .mc-mp-actions { display: flex; gap: 8px; flex-wrap: wrap; }
      .mc-mp-action-btn {
        padding: 7px 10px;
        font-family: monospace;
        font-size: 12px;
        font-weight: bold;
        cursor: pointer;
        border: 2px solid #000;
        background: #8b8b8b;
        color: #fff;
        text-shadow: 1px 1px 0 #000;
      }
      .mc-mp-action-btn.primary { background: #4a6b48; }
      .mc-mp-status {
        margin-top: 10px;
        font-size: 12px;
        background: #222;
        color: #eee;
        padding: 6px 8px;
        word-break: break-word;
      }
    `;
    document.head.appendChild(style);

    const savedUrl = localStorage.getItem('voxelcraftx_relay_url') || 'ws://localhost:8080';
    const savedName = localStorage.getItem('voxelcraftx_username') || `Player_${Math.floor(100 + Math.random() * 900)}`;

    this.toggleBtn = document.createElement('button');
    this.toggleBtn.className = 'mc-mp-btn';
    this.toggleBtn.textContent = 'Multiplayer';
    document.body.appendChild(this.toggleBtn);

    this.modal = document.createElement('div');
    this.modal.className = 'mc-mp-modal';
    this.modal.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <strong style="font-size:15px">Multiplayer Room Code</strong>
        <button id="mpCloseBtn" style="cursor:pointer;font-family:monospace;padding:2px 7px">X</button>
      </div>
      <div class="mc-mp-row">
        <label class="mc-mp-label" for="mpRelayUrl">Relay Server (ws:// or wss://)</label>
        <input id="mpRelayUrl" class="mc-mp-input" type="text" value="${savedUrl}" />
      </div>
      <div class="mc-mp-row">
        <label class="mc-mp-label" for="mpUsername">Username</label>
        <input id="mpUsername" class="mc-mp-input" type="text" maxlength="16" value="${savedName}" />
      </div>
      <div class="mc-mp-row">
        <label class="mc-mp-label" for="mpRoomCode">Join Code</label>
        <div style="display:flex;gap:6px">
          <input id="mpRoomCode" class="mc-mp-input" type="text" maxlength="16" placeholder="e.g. VOX-4829" style="text-transform:uppercase" />
          <button id="mpGenCodeBtn" class="mc-mp-action-btn" type="button">New Code</button>
        </div>
      </div>
      <div class="mc-mp-actions">
        <button id="mpHostBtn" class="mc-mp-action-btn primary" type="button">Host World</button>
        <button id="mpJoinBtn" class="mc-mp-action-btn primary" type="button">Join Code</button>
        <button id="mpLeaveBtn" class="mc-mp-action-btn" type="button">Disconnect</button>
      </div>
      <div id="mpStatusBox" class="mc-mp-status">Status: Offline</div>
    `;
    document.body.appendChild(this.modal);

    this.urlInput = this.modal.querySelector('#mpRelayUrl');
    this.nameInput = this.modal.querySelector('#mpUsername');
    this.codeInput = this.modal.querySelector('#mpRoomCode');
    this.statusBox = this.modal.querySelector('#mpStatusBox');
  }

  setStatus(text) {
    this.statusBox.textContent = `Status: ${text}`;
  }

  open() {
    this.isOpen = true;
    this.modal.classList.add('open');
    if (document.pointerLockElement) document.exitPointerLock();
    this.callbacks.onOpenChange?.(true);
  }

  close() {
    this.isOpen = false;
    this.modal.classList.remove('open');
    this.callbacks.onOpenChange?.(false);
  }

  getFormValues() {
    const url = this.urlInput.value.trim();
    const name = (this.nameInput.value.trim() || 'Player').slice(0, 16);
    const room = (this.codeInput.value.trim() || generateJoinCode()).toUpperCase();
    localStorage.setItem('voxelcraftx_relay_url', url);
    localStorage.setItem('voxelcraftx_username', name);
    return { url, name, room };
  }

  bindEvents() {
    this.toggleBtn.addEventListener('click', () => {
      if (this.isOpen) this.close();
      else this.open();
    });

    this.modal.querySelector('#mpCloseBtn').addEventListener('click', () => this.close());

    this.modal.querySelector('#mpGenCodeBtn').addEventListener('click', () => {
      this.codeInput.value = generateJoinCode();
    });

    this.modal.querySelector('#mpHostBtn').addEventListener('click', () => {
      if (!this.codeInput.value.trim()) {
        this.codeInput.value = generateJoinCode();
      }
      const vals = this.getFormValues();
      this.callbacks.onHost?.(vals);
      this.close();
    });

    this.modal.querySelector('#mpJoinBtn').addEventListener('click', () => {
      const vals = this.getFormValues();
      this.callbacks.onJoin?.(vals);
      this.close();
    });

    this.modal.querySelector('#mpLeaveBtn').addEventListener('click', () => {
      this.callbacks.onDisconnect?.();
    });
  }
}