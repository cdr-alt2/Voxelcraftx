import { CraftingUI, ITEMS } from './CraftingSystem.js';
import { CloudManager } from './CloudManager.js';
import * as THREE from 'three';
import { Config } from './Config.js';
import { WorldGen } from './WorldGen.js';
import { ChunkMesher } from './ChunkMesher.js';
import { Player } from './Player.js';
import { UI } from './UI.js';
import { VoxelRaycaster } from './VoxelRaycaster.js';
import { DroppedItemManager } from './DroppedItem.js';
import { SoundManager } from './SoundManager.js';
import { MobManager } from './MobManager.js';
import { HandViewModel } from './HandViewModel.js';
import { CommandConsole } from './CommandConsole.js';
import { MiningController } from './MiningController.js';
import { SaveManager } from './SaveManager.js';
import { ScreenManager } from './TitleAndDeathScreens.js';
import { MultiplayerUI, generateJoinCode } from './MultiplayerUI.js';
import { NetworkManager } from './NetworkManager.js';

const CRAFTING_TABLE_ID = 12;

const KEYBINDS_STORAGE_KEY = 'microblock_keybinds_v1';
const DEFAULT_KEYBINDS = {
  place: 'KeyF' // Change anytime via setKeybind('place', 'KeyR') or UI
};

function loadKeybinds() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEYBINDS_STORAGE_KEY) || '{}');
    return { ...DEFAULT_KEYBINDS, ...saved };
  } catch {
    return { ...DEFAULT_KEYBINDS };
  }
}

let keybinds = loadKeybinds();

function setKeybind(action, code) {
  keybinds[action] = code;
  localStorage.setItem(KEYBINDS_STORAGE_KEY, JSON.stringify(keybinds));
}

function triggerPlaceAction(openCraftingIfTable = true) {
  if (!gameActive || player.menuOpen) return;
  const target = raycaster.hitResult;
  if (!target?.hit) return;

  if (openCraftingIfTable && target.blockId === CRAFTING_TABLE_ID) {
    crafting.open(true);
    return;
  }

  const placeId = ui.getSelectedBlockId();
  const itemMeta = ITEMS[placeId];
  if (placeId > 0 && itemMeta?.isBlock) {
    const px = target.x + target.nx;
    const py = target.y + target.ny;
    const pz = target.z + target.nz;
    if (!player.overlapsBlock(px, py, pz)) {
      setBlockAtWorldPos(px, py, pz, placeId, true);
      if (player.gamemode === 'survival') ui.consumeSelectedBlock();
      sound.playPlace(placeId);
      handModel.swing();
    }
  }
}

const config = new Config();
if (config.renderDistance > 6) config.setRenderDistance(5);
config.chunkUpdatesPerFrame = parseInt(localStorage.getItem('chunkUpdatesPerFrame')) || 2;
config.maxMobs = localStorage.getItem('maxMobs') !== null ? parseInt(localStorage.getItem('maxMobs')) : 8;

const scene = new THREE.Scene();
const SKY_COLOR = 0x87CEEB;
const WATER_FOG_COLOR = 0x1b4f8a;
scene.background = new THREE.Color(SKY_COLOR);

const camera = new THREE.PerspectiveCamera(config.fov, window.innerWidth / window.innerHeight, 0.1, 400);
scene.add(camera);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) * config.resolutionScale);
document.body.appendChild(renderer.domElement);

const chunks = new Map();
const modifiedChunkKeys = new Set();
let worldGen = new WorldGen(1337);
let activeWorldData = null;
let gameActive = false;

const mesher = new ChunkMesher();
const sound = new SoundManager();
const saveManager = new SaveManager();

function getBlockAtWorldPos(wx, wy, wz) {
  if (wy < 0 || wy >= 64) return 0;
  const cx = Math.floor(wx / 16);
  const cz = Math.floor(wz / 16);
  const chunk = chunks.get(`${cx},${cz}`);
  if (!chunk) return 1;
  const lx = ((wx % 16) + 16) % 16;
  const lz = ((wz % 16) + 16) % 16;
  return chunk.data[lx * 64 * 16 + wy * 16 + lz];
}

function buildChunkMeshes(cx, cz, chunk) {
  if (!chunk) return;
  const { opaqueGeo, waterGeo, tableTopGeo, tableSideGeo } = mesher.generateGeometries(
    chunk.data, cx, cz, getBlockAtWorldPos, config.aoEnabled, true
  );
  if (chunk.opaqueMesh) {
    chunk.opaqueMesh.geometry.dispose();
    chunk.waterMesh.geometry.dispose();
    chunk.opaqueMesh.geometry = opaqueGeo;
    chunk.waterMesh.geometry = waterGeo;

    if (chunk.tableTopMesh) {
      chunk.tableTopMesh.geometry.dispose();
      chunk.tableTopMesh.geometry = tableTopGeo;
    }
    if (chunk.tableSideMesh) {
      chunk.tableSideMesh.geometry.dispose();
      chunk.tableSideMesh.geometry = tableSideGeo;
    }
  } else {
    const opaqueMesh = new THREE.Mesh(opaqueGeo, mesher.opaqueMaterial);
    const waterMesh = new THREE.Mesh(waterGeo, mesher.waterMaterial);
    const tableTopMesh = new THREE.Mesh(tableTopGeo, mesher.tableTopMaterial);
    const tableSideMesh = new THREE.Mesh(tableSideGeo, mesher.tableSideMaterial);

    opaqueMesh.position.set(cx * 16, 0, cz * 16);
    waterMesh.position.set(cx * 16, 0, cz * 16);
    tableTopMesh.position.set(cx * 16, 0, cz * 16);
    tableSideMesh.position.set(cx * 16, 0, cz * 16);

    scene.add(opaqueMesh);
    scene.add(waterMesh);
    scene.add(tableTopMesh);
    scene.add(tableSideMesh);

    chunk.opaqueMesh = opaqueMesh;
    chunk.waterMesh = waterMesh;
    chunk.tableTopMesh = tableTopMesh;
    chunk.tableSideMesh = tableSideMesh;
  }
  chunk.dirty = false;
}

function setBlockAtWorldPos(wx, wy, wz, newId, broadcast = true) {
  if (wy < 1 || wy >= 64) return;
  const cx = Math.floor(wx / 16);
  const cz = Math.floor(wz / 16);
  const key = `${cx},${cz}`;
  const chunk = chunks.get(key);
  if (!chunk) return;
  const lx = ((wx % 16) + 16) % 16;
  const lz = ((wz % 16) + 16) % 16;
  chunk.data[lx * 64 * 16 + wy * 16 + lz] = newId;
  modifiedChunkKeys.add(key);

  buildChunkMeshes(cx, cz, chunk);
  if (lx === 0) buildChunkMeshes(cx - 1, cz, chunks.get(`${cx - 1},${cz}`));
  if (lx === 15) buildChunkMeshes(cx + 1, cz, chunks.get(`${cx + 1},${cz}`));
  if (lz === 0) buildChunkMeshes(cx, cz - 1, chunks.get(`${cx},${cz - 1}`));
  if (lz === 15) buildChunkMeshes(cx, cz + 1, chunks.get(`${cx},${cz + 1}`));

  if (broadcast && typeof net !== 'undefined') {
    net.sendBlockChange(wx, wy, wz, newId);
  }
}

const player = new Player(camera, renderer.domElement, config, getBlockAtWorldPos);
const raycaster = new VoxelRaycaster(scene, getBlockAtWorldPos);
const dropManager = new DroppedItemManager(scene, mesher.atlas, getBlockAtWorldPos);
const mobManager = new MobManager(scene, getBlockAtWorldPos);
const handModel = new HandViewModel(camera, mesher.atlas);
const miner = new MiningController(scene);
const clouds = new CloudManager(scene);

function updateFog() {
  if (player.eyesUnderwater) {
    scene.background.setHex(WATER_FOG_COLOR);
    scene.fog = new THREE.Fog(WATER_FOG_COLOR, 1, 18);
  } else {
    scene.background.setHex(SKY_COLOR);
    scene.fog = config.fogEnabled
      ? new THREE.Fog(SKY_COLOR, config.renderDistance * 8, config.renderDistance * 16)
      : null;
  }
}

const ui = new UI(config, {
  onRenderDistanceChange: (val) => { config.setRenderDistance(val); updateFog(); },
  onResolutionScaleChange: (val) => {
    config.setResolutionScale(val);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) * config.resolutionScale);
  },
  onFovChange: (val) => { config.setFov(val); camera.fov = config.fov; camera.updateProjectionMatrix(); },
  onFogToggle: (active) => { config.fogEnabled = active; config.save(); updateFog(); },
  onAoToggle: (active) => {
    config.aoEnabled = active;
    config.save();
    for (const chunk of chunks.values()) chunk.dirty = true;
  },
  onFpsCapChange: (val) => config.setFpsCap(val),
  onChunkUpdatesChange: (val) => {
    config.chunkUpdatesPerFrame = val;
    localStorage.setItem('chunkUpdatesPerFrame', val.toString());
  },
  onMaxMobsChange: (val) => {
    config.maxMobs = val;
    localStorage.setItem('maxMobs', val.toString());
    while (mobManager.mobs.length > val) {
      const m = mobManager.mobs.pop();
      scene.remove(m.group);
    }
  },
  onPlayerDeath: () => {
    gameActive = false;
    player.menuOpen = true;
    player.keys = {};
    screens.showDeathScreen(ui.xpLevel);
  },
  onMenuStateChange: (isOpen) => { player.menuOpen = isOpen; }
});

async function persistCurrentWorld() {
  if (!activeWorldData) return;
  for (const key of modifiedChunkKeys) {
    const chunk = chunks.get(key);
    if (chunk) activeWorldData.modifiedChunks[key] = chunk.data;
  }
  activeWorldData.gamemode = player.gamemode;
  activeWorldData.player = {
    x: player.position.x,
    y: player.position.y,
    z: player.position.z,
    yaw: player.yaw,
    pitch: player.pitch,
    health: ui.health,
    hunger: ui.hunger,
    xpLevel: ui.xpLevel,
    xpProgress: ui.xpProgress
  };
  activeWorldData.hotbar = ui.hotbar;
  await saveManager.saveWorld(activeWorldData);
}

function clearLoadedWorld() {
  for (const chunk of chunks.values()) {
    if (chunk.opaqueMesh) {
      scene.remove(chunk.opaqueMesh);
      scene.remove(chunk.waterMesh);
      chunk.opaqueMesh.geometry.dispose();
      chunk.waterMesh.geometry.dispose();
    }
    if (chunk.tableTopMesh) {
      scene.remove(chunk.tableTopMesh);
      chunk.tableTopMesh.geometry.dispose();
    }
    if (chunk.tableSideMesh) {
      scene.remove(chunk.tableSideMesh);
      chunk.tableSideMesh.geometry.dispose();
    }
  }
  chunks.clear();
  modifiedChunkKeys.clear();
  for (const m of mobManager.mobs) scene.remove(m.group);
  mobManager.mobs.length = 0;
}

function applyGamemodeState(mode) {
  player.gamemode = mode;
  player.flyMode = mode === 'spectator';
  const statusRow = document.querySelector('.mc-status-row');
  const xpWrap = document.querySelector('.mc-xp-wrap');
  if (statusRow) statusRow.style.visibility = mode === 'survival' ? 'visible' : 'hidden';
  if (xpWrap) xpWrap.style.visibility = mode === 'survival' ? 'visible' : 'hidden';
}

function startWorldSession(worldData) {
  sound.unlock();
  clearLoadedWorld();
  activeWorldData = worldData;
  worldGen = new WorldGen(worldData.seed);

  if (worldData.modifiedChunks) {
    for (const [key, data] of Object.entries(worldData.modifiedChunks)) {
      chunks.set(key, { data: new Uint8Array(data), opaqueMesh: null, waterMesh: null, dirty: true });
      modifiedChunkKeys.add(key);
    }
  }

  applyGamemodeState(worldData.gamemode || 'survival');

  if (worldData.hotbar) {
    ui.hotbar = worldData.hotbar;
    ui.renderHotbar();
  } else {
    for (let i = 0; i < ui.hotbar.length; i++) {
      ui.hotbar[i] = { id: 0, name: 'Empty', color: 'transparent', count: 0 };
    }
    ui.renderHotbar();
  }

  if (worldData.player) {
    player.position.set(worldData.player.x, worldData.player.y, worldData.player.z);
    player.yaw = worldData.player.yaw || 0;
    player.pitch = worldData.player.pitch || 0;
    ui.xpLevel = worldData.player.xpLevel ?? 1;
    ui.xpProgress = worldData.player.xpProgress ?? 0.35;
    document.getElementById('mcXpLevel').textContent = ui.xpLevel;
    document.getElementById('mcXpFill').style.width = `${Math.round(ui.xpProgress * 100)}%`;
    ui.healAll();
    ui.health = worldData.player.health ?? 20;
    ui.damage(0);
    updateChunks(24);
  } else {
    player.position.set(8.5, 42, 8.5);
    updateChunks(24);
    let sy = 60;
    while (sy > 18 && getBlockAtWorldPos(8, sy, 8) === 0) sy--;
    player.position.set(8.5, sy + 1.05, 8.5);
    ui.healAll();
  }

  if (config.maxMobs > 0) mobManager.spawnNear(player.position, config.maxMobs);
  player.menuOpen = false;
  gameActive = true;
  renderer.domElement.requestPointerLock?.();
}

const screens = new ScreenManager(saveManager, {
  onOpenOptions: () => ui.openOptionsModal(),
  onStartWorld: (worldData) => startWorldSession(worldData),
  onRespawn: () => {
    let sy = 60;
    while (sy > 18 && getBlockAtWorldPos(8, sy, 8) === 0) sy--;
    player.position.set(8.5, sy + 1.05, 8.5);
    player.velocity.set(0, 0, 0);
    player.fallDistance = 0;
    ui.healAll();
    player.menuOpen = false;
    gameActive = true;
    renderer.domElement.requestPointerLock?.();
  },
  onSaveAndQuit: async () => {
    ui.closeOptionsModal();
    await persistCurrentWorld();
    gameActive = false;
    player.menuOpen = true;
    screens.showTitleScreen();
  }
});

player.onFallDamage = (dmg) => {
  ui.damage(dmg);
  sound.playBreak(2);
};

const net = new NetworkManager(scene, mesher.atlas, {
  onStatus: (msg) => {
    mpUI.setStatus(msg);
    commandConsole.log(`[MP] ${msg}`, 'system');
  },
  onWorldSeed: (seed) => {
    if (typeof seed === 'number' && activeWorldData?.seed !== seed) {
      startWorldSession({
        id: `mp_${seed}`,
        name: `Room Seed ${seed}`,
        seed,
        gamemode: 'survival',
        modifiedChunks: {}
      });
    }
  },
  onPeerJoin: (name) => commandConsole.log(`${name} joined the room.`, 'system'),
  onPeerLeave: (name) => commandConsole.log(`${name} left the room.`, 'system'),
  onRemoteBlock: (x, y, z, id) => {
    setBlockAtWorldPos(x, y, z, id, false);
  },
  onLocalHit: (dmg) => {
    ui.damage(dmg);
    sound.playBreak(2);
  },
  onChat: (sender, text) => {
    if (sender !== net.username) {
      commandConsole.log(`<${sender}> ${text}`);
    }
  }
});

const mpUI = new MultiplayerUI({
  onHost: ({ url, name, room }) => {
    const seed = activeWorldData?.seed ?? 1337;
    if (!activeWorldData) {
      startWorldSession({
        id: `host_${room}`,
        name: `Room ${room}`,
        seed,
        gamemode: 'survival',
        modifiedChunks: {}
      });
    }
    net.connect(url, { username: name, room, seed });
    mpUI.setStatus(`Hosting code ${room} (Seed ${seed})`);
    commandConsole.log(`Hosting room code ${room}. Share this code with friends!`, 'system');
  },
  onJoin: ({ url, name, room }) => {
    net.connect(url, { username: name, room });
    mpUI.setStatus(`Joining code ${room}...`);
  },
  onDisconnect: () => {
    net.disconnect();
    mpUI.setStatus('Disconnected');
  },
  onOpenChange: (open) => {
    player.menuOpen = open;
    if (open) player.keys = {};
  }
});

const commandConsole = new CommandConsole({
  isMenuOpen: () => !gameActive || ui.optionsModal.classList.contains('visible') || mpUI.isOpen,
  onOpenStateChange: (isOpen) => {
    player.menuOpen = isOpen;
    if (isOpen) player.keys = {};
  },
  getPlayerPos: () => player.position,
  getUsername: () => net.connected ? net.username : (mpUI.nameInput?.value?.trim() || 'Player'),
  onSendChat: (text) => net.sendChat(text),
  onHostRoom: (requestedCode) => {
    const code = (requestedCode || generateJoinCode()).toUpperCase();
    mpUI.codeInput.value = code;
    const vals = mpUI.getFormValues();
    mpUI.callbacks.onHost?.(vals);
  },
  onJoinRoom: ({ room, url, name }) => {
    if (url) mpUI.urlInput.value = url;
    if (name) mpUI.nameInput.value = name;
    mpUI.codeInput.value = room;
    const vals = mpUI.getFormValues();
    mpUI.callbacks.onJoin?.(vals);
  },
  onGamemodeChange: (mode) => {
    applyGamemodeState(mode);
    if (mode === 'creative') commandConsole.log('Double-tap Space to fly!', 'system');
  },
  onTeleport: (x, y, z) => {
    player.position.set(x, y, z);
    player.velocity.set(0, 0, 0);
    player.fallDistance = 0;
  },
  onGive: (id, count) => {
    for (let i = 0; i < count; i++) ui.addBlockToInventory(id);
  },
  onClear: () => {
    for (let i = 0; i < ui.hotbar.length; i++) {
      ui.hotbar[i] = { id: 0, name: 'Empty', color: 'transparent', count: 0 };
    }
    ui.renderHotbar();
  },
  onHeal: () => ui.healAll(),
  onRespawn: () => ui.damage(20)
});

const crafting = new CraftingUI(ui, {
  isBlocked: () => !gameActive || ui.optionsModal.classList.contains('visible') || commandConsole.isOpen || mpUI.isOpen,
  onStateChange: (isOpen) => {
    player.menuOpen = isOpen;
    if (isOpen) player.keys = {};
  },
  onCraftSuccess: () => sound.playPickup()
});

window.addEventListener('mouseup', (e) => {
  if (e.button === 0) miner.isMining = false;
});

window.addEventListener('mousedown', (e) => {
  sound.unlock();
  if (!gameActive || document.pointerLockElement !== renderer.domElement) return;
  if (e.button === 0 || e.button === 2) handModel.swing();

  if (e.button === 0) {
    if (net.tryHitPeer(camera, 2)) {
      sound.playBreak(2);
      return;
    }
    const hitMob = mobManager.tryHitMob(camera, (type, pos) => {
      dropManager.spawn(Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z), type === 'pig' ? 4 : 6);
      sound.playPickup();
    });
    if (hitMob) {
      sound.playBreak(2);
      return;
    }
    miner.isMining = true;
    return;
  }

  const target = raycaster.hitResult;
  if (!target.hit) return;

  if (e.button === 2) {
    triggerPlaceAction(!e.shiftKey);
  }
});

const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
let activeLookTouchId = null;
let lastTouchX = 0;
let lastTouchY = 0;

renderer.domElement.style.touchAction = 'none';

renderer.domElement.addEventListener('touchstart', (e) => {
  sound.unlock();
  if (!gameActive || player.menuOpen || activeLookTouchId !== null) return;
  const t = e.changedTouches[0];
  activeLookTouchId = t.identifier;
  lastTouchX = t.clientX;
  lastTouchY = t.clientY;
}, { passive: true });

renderer.domElement.addEventListener('touchmove', (e) => {
  if (!gameActive || player.menuOpen || activeLookTouchId === null) return;
  for (const t of e.changedTouches) {
    if (t.identifier === activeLookTouchId) {
      const dx = t.clientX - lastTouchX;
      const dy = t.clientY - lastTouchY;
      lastTouchX = t.clientX;
      lastTouchY = t.clientY;

      const sensitivity = 0.004;
      player.yaw -= dx * sensitivity;
      player.pitch = Math.max(
        -Math.PI / 2 + 0.01,
        Math.min(Math.PI / 2 - 0.01, player.pitch - dy * sensitivity)
      );
      handModel.swing();
      break;
    }
  }
}, { passive: true });

function endLookTouch(e) {
  for (const t of e.changedTouches) {
    if (t.identifier === activeLookTouchId) {
      activeLookTouchId = null;
      break;
    }
  }
}

renderer.domElement.addEventListener('touchend', endLookTouch);
renderer.domElement.addEventListener('touchcancel', endLookTouch);

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (!gameActive || player.menuOpen || document.pointerLockElement !== renderer.domElement) return;

  if (e.code === keybinds.place) {
    e.preventDefault();
    triggerPlaceAction(true);
  }
});

function createTouchControls() {
  if (!isTouchDevice) return;

  const pad = document.createElement('div');
  pad.id = 'touch-controls';
  pad.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:20;user-select:none;';

  const makeBtn = (label, styleText) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.style.cssText = `pointer-events:auto;position:fixed;padding:12px 16px;font-size:15px;border-radius:10px;border:1px solid rgba(255,255,255,0.35);background:rgba(0,0,0,0.45);color:#fff;touch-action:none;${styleText}`;
    return btn;
  };

  const holdKey = (btn, code) => {
    const down = (ev) => { ev.preventDefault(); player.keys[code] = true; };
    const up = (ev) => { ev.preventDefault(); player.keys[code] = false; };
    btn.addEventListener('touchstart', down);
    btn.addEventListener('touchend', up);
    btn.addEventListener('touchcancel', up);
  };

  const wBtn = makeBtn('W', 'left:74px;bottom:130px;');
  const aBtn = makeBtn('A', 'left:20px;bottom:76px;');
  const sBtn = makeBtn('S', 'left:74px;bottom:22px;');
  const dBtn = makeBtn('D', 'left:128px;bottom:76px;');
  holdKey(wBtn, 'KeyW');
  holdKey(aBtn, 'KeyA');
  holdKey(sBtn, 'KeyS');
  holdKey(dBtn, 'KeyD');

  const jumpBtn = makeBtn('Jump', 'right:24px;bottom:130px;');
  holdKey(jumpBtn, 'Space');

  const mineBtn = makeBtn('Mine', 'right:104px;bottom:76px;');
  mineBtn.addEventListener('touchstart', (ev) => {
    ev.preventDefault();
    if (!gameActive || player.menuOpen) return;
    miner.isMining = true;
    handModel.swing();
  });
  const stopMine = (ev) => { ev.preventDefault(); miner.isMining = false; };
  mineBtn.addEventListener('touchend', stopMine);
  mineBtn.addEventListener('touchcancel', stopMine);

  const placeBtn = makeBtn('Place', 'right:24px;bottom:76px;');
  placeBtn.addEventListener('touchstart', (ev) => {
    ev.preventDefault();
    triggerPlaceAction(true);
  });

  pad.append(wBtn, aBtn, sBtn, dBtn, jumpBtn, mineBtn, placeBtn);
  document.body.appendChild(pad);
}

createTouchControls();

window.addEventListener('contextmenu', (e) => e.preventDefault());

function updateChunks(budget = config.chunkUpdatesPerFrame) {
  const pcx = Math.floor(player.position.x / 16);
  const pcz = Math.floor(player.position.z / 16);
  const rd = config.renderDistance;
  for (const [key, chunk] of chunks.entries()) {
    const [cx, cz] = key.split(',').map(Number);
    if (Math.abs(cx - pcx) > rd + 1 || Math.abs(cz - pcz) > rd + 1) {
      if (chunk.opaqueMesh) {
        scene.remove(chunk.opaqueMesh);
        scene.remove(chunk.waterMesh);
        chunk.opaqueMesh.geometry.dispose();
        chunk.waterMesh.geometry.dispose();
      }
      if (chunk.tableTopMesh) {
        scene.remove(chunk.tableTopMesh);
        chunk.tableTopMesh.geometry.dispose();
      }
      if (chunk.tableSideMesh) {
        scene.remove(chunk.tableSideMesh);
        chunk.tableSideMesh.geometry.dispose();
      }
      if (modifiedChunkKeys.has(key) && activeWorldData) {
        activeWorldData.modifiedChunks[key] = chunk.data;
      }
      chunks.delete(key);
    }
  }
  const candidates = new Array();
  for (let x = -rd; x <= rd; x++) {
    for (let z = -rd; z <= rd; z++) {
      const distSq = x * x + z * z;
      if (distSq > rd * rd + 1) continue;
      const cx = pcx + x;
      const cz = pcz + z;
      const key = `${cx},${cz}`;
      const existing = chunks.get(key);
      if (!existing || existing.dirty) {
        candidates.push({ cx, cz, distSq, isNew: !existing });
      }
    }
  }
  candidates.sort((a, b) => a.distSq - b.distSq);
  let built = 0;
  for (let i = 0; i < candidates.length && built < budget; i++) {
    const { cx, cz, isNew } = candidates[i];
    const key = `${cx},${cz}`;
    if (isNew) {
      const savedData = activeWorldData?.modifiedChunks?.[key];
      const data = savedData ? new Uint8Array(savedData) : worldGen.generateChunk(cx, cz);
      chunks.set(key, { data, opaqueMesh: null, waterMesh: null, dirty: true });
      const n1 = chunks.get(`${cx - 1},${cz}`); if (n1) n1.dirty = true;
      const n2 = chunks.get(`${cx + 1},${cz}`); if (n2) n2.dirty = true;
      const n3 = chunks.get(`${cx},${cz - 1}`); if (n3) n3.dirty = true;
      const n4 = chunks.get(`${cx},${cz + 1}`); if (n4) n4.dirty = true;
    }
    buildChunkMeshes(cx, cz, chunks.get(key));
    built++;
  }
}

setInterval(() => {
  if (gameActive) persistCurrentWorld();
}, 30000);

let lastFrameTime = performance.now();
let lastHudUpdate = 0;
let stepDistance = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const rawDt = (now - lastFrameTime) / 1000;
  if (config.fpsCap > 0 && rawDt < 1 / config.fpsCap - 0.001) return;
  lastFrameTime = now;
  const dt = Math.min(rawDt, 0.05);

  if (gameActive) {
    const prevX = player.position.x;
    const prevZ = player.position.z;
    player.update(dt);
    clouds.update(dt, player.position);
    const horizSpeed = Math.hypot(player.velocity.x, player.velocity.z);
    handModel.update(dt, ui.getSelectedBlockId(), horizSpeed, player.grounded, player.flyMode);
    if (!player.flyMode && (player.grounded || player.inWater)) {
      const moved = Math.hypot(player.position.x - prevX, player.position.z - prevZ);
      stepDistance += moved;
      if (stepDistance > 2.4) {
        stepDistance = 0;
        sound.playStep(player.inWater);
      }
    }
    raycaster.update(camera);
    miner.update(
      dt,
      raycaster.hitResult,
      player.gamemode,
      (target) => {
        const brokenId = target.blockId;
        setBlockAtWorldPos(target.x, target.y, target.z, 0, true);
        if (player.gamemode === 'survival') dropManager.spawn(target.x, target.y, target.z, brokenId);
        sound.playBreak(brokenId);
      },
      () => { if (!handModel.isSwinging) handModel.swing(); }
    );
    dropManager.update(dt, player.position, (id) => {
      ui.addBlockToInventory(id);
      sound.playPickup();
    });
    if (config.maxMobs > 0) {
      mobManager.update(dt, player.position);
    }
    net.update(dt, player, ui.getSelectedBlockId(), handModel.isSwinging);
    updateFog();
    updateChunks(config.chunkUpdatesPerFrame);
    renderer.render(scene, camera);
  }

  if (now - lastHudUpdate > 250) {
    lastHudUpdate = now;
    const modeLabel = player.gamemode.charAt(0).toUpperCase() + player.gamemode.slice(1);
    ui.updateStats({
      fps: rawDt > 0 ? 1 / rawDt : 60,
      frameTime: rawDt * 1000,
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      chunks: chunks.size,
      pos: player.position,
      flyMode: modeLabel
    });
  }
}

player.menuOpen = true;
requestAnimationFrame(animate);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) * config.resolutionScale);
});