import { CraftingUI, ITEMS } from './CraftingSystem.js';
import { FurnaceUI, FURNACE_BLOCK_ID } from './FurnaceSystem.js';
import { ChestUI, CHEST_BLOCK_ID } from './ChestSystem.js';
import { WeatherManager } from './WeatherManager.js';
import { DayNightCycle } from './DayNightCycle.js';
import { CloudManager } from './CloudManager.js';
import * as THREE from 'three';
import { Config } from './Config.js';
import { WorldGen, CHUNK_SIZE, CHUNK_HEIGHT, MIN_Y, MAX_Y } from './WorldGen.js';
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

function triggerPlaceAction(interactWithBlocks = true) {
  if (!gameActive || player.menuOpen) return;
  const target = raycaster.hitResult;

  if (interactWithBlocks && target?.hit) {
    if (target.blockId === CRAFTING_TABLE_ID) {
      crafting.open(true);
      return;
    }
    if (target.blockId === FURNACE_BLOCK_ID) {
      furnace.open(target.x, target.y, target.z);
      return;
    }
    if (target.blockId === CHEST_BLOCK_ID) {
      chest.open(target.x, target.y, target.z);
      return;
    }
    if (target.blockId >= 41 && target.blockId <= 44) {
      // Toggle 2-block-tall Oak Door open <-> closed
      const isTop = target.blockId === 42 || target.blockId === 44;
      const isOpen = target.blockId === 43 || target.blockId === 44;
      const bottomY = isTop ? target.y - 1 : target.y;
      setBlockAtWorldPos(target.x, bottomY, target.z, isOpen ? 41 : 43, true);
      setBlockAtWorldPos(target.x, bottomY + 1, target.z, isOpen ? 42 : 44, true);
      sound.playDoor();
      handModel.swing();
      return;
    }
  }

  const placeId = ui.getSelectedBlockId();
  const itemMeta = ITEMS[placeId];

  // Eat held food (works with [F] or Right-Click, even when looking at the sky)
  if (placeId > 0 && itemMeta?.edible) {
    if (ui.eat(itemMeta.hunger || 2, itemMeta.saturation || 1.2)) {
      if (player.gamemode === 'survival') ui.consumeSelectedBlock();
      sound.playPickup();
      handModel.swing();
      return;
    }
  }

  if (!target?.hit) return;

  if (placeId > 0 && itemMeta?.isBlock) {
    const px = target.x + target.nx;
    const py = target.y + target.ny;
    const pz = target.z + target.nz;
    // Prevent placing into any already-occupied space (including torches!)
    if (getBlockAtWorldPos(px, py, pz) !== 0) return;

    // Special torch placement: attaches to floor (33) or walls (37..40), never ceilings
    if (placeId === 33) {
      if (target.ny === -1) return;
      // Don't attach a torch onto another torch
      if (target.blockId === 33 || (target.blockId >= 37 && target.blockId <= 40)) return;
      let torchId = 33;
      if (target.ny === 0) {
        if (target.nx === 1) torchId = 37;
        else if (target.nx === -1) torchId = 38;
        else if (target.nz === 1) torchId = 39;
        else if (target.nz === -1) torchId = 40;
      }
      setBlockAtWorldPos(px, py, pz, torchId, true);
      if (player.gamemode === 'survival') ui.consumeSelectedBlock();
      sound.playPlace(33);
      handModel.swing();
      return;
    }

    // 2-block-tall Oak Door placement
    if (placeId === 41) {
      if (getBlockAtWorldPos(px, py + 1, pz) !== 0) return;
      if (player.overlapsBlock(px, py, pz) || player.overlapsBlock(px, py + 1, pz)) return;
      setBlockAtWorldPos(px, py, pz, 41, true);
      setBlockAtWorldPos(px, py + 1, pz, 42, true);
      if (player.gamemode === 'survival') ui.consumeSelectedBlock();
      sound.playPlace(41);
      handModel.swing();
      return;
    }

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
  const ly = wy - MIN_Y;
  if (ly < 0 || ly >= CHUNK_HEIGHT) return 0;
  const cx = Math.floor(wx / 16);
  const cz = Math.floor(wz / 16);
  const chunk = chunks.get(`${cx},${cz}`);
  if (!chunk) return 1;
  const lx = ((wx % 16) + 16) % 16;
  const lz = ((wz % 16) + 16) % 16;
  return chunk.data[lx * CHUNK_HEIGHT * 16 + ly * 16 + lz];
}

function buildChunkMeshes(cx, cz, chunk) {
  if (!chunk) return;
  const neighbors = {
    nxNeg: chunks.get(`${cx - 1},${cz}`)?.data || null,
    nxPos: chunks.get(`${cx + 1},${cz}`)?.data || null,
    nzNeg: chunks.get(`${cx},${cz - 1}`)?.data || null,
    nzPos: chunks.get(`${cx},${cz + 1}`)?.data || null
  };
  const { opaqueGeo, waterGeo, tableTopGeo, tableSideGeo, hasWater, hasTableTop, hasTableSide } = mesher.generateGeometries(
    chunk.data, cx, cz, getBlockAtWorldPos, config.aoEnabled, true, config.fancyLeaves, neighbors
  );
  if (chunk.opaqueMesh) {
    chunk.opaqueMesh.geometry.dispose();
    chunk.waterMesh.geometry.dispose();
    chunk.opaqueMesh.geometry = opaqueGeo;
    chunk.waterMesh.geometry = waterGeo;
    chunk.waterMesh.visible = hasWater;

    if (chunk.tableTopMesh) {
      chunk.tableTopMesh.geometry.dispose();
      chunk.tableTopMesh.geometry = tableTopGeo;
      chunk.tableTopMesh.visible = hasTableTop;
    }
    if (chunk.tableSideMesh) {
      chunk.tableSideMesh.geometry.dispose();
      chunk.tableSideMesh.geometry = tableSideGeo;
      chunk.tableSideMesh.visible = hasTableSide;
    }
  } else {
    const opaqueMesh = new THREE.Mesh(opaqueGeo, mesher.opaqueMaterial);
    const waterMesh = new THREE.Mesh(waterGeo, mesher.waterMaterial);
    const tableTopMesh = new THREE.Mesh(tableTopGeo, mesher.tableTopMaterial);
    const tableSideMesh = new THREE.Mesh(tableSideGeo, mesher.tableSideMaterial);

    opaqueMesh.position.set(cx * 16, MIN_Y, cz * 16);
    waterMesh.position.set(cx * 16, MIN_Y, cz * 16);
    tableTopMesh.position.set(cx * 16, MIN_Y, cz * 16);
    tableSideMesh.position.set(cx * 16, MIN_Y, cz * 16);

    waterMesh.visible = hasWater;
    tableTopMesh.visible = hasTableTop;
    tableSideMesh.visible = hasTableSide;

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
  const ly = wy - MIN_Y;
  if (ly < 1 || ly >= CHUNK_HEIGHT) return;
  const cx = Math.floor(wx / 16);
  const cz = Math.floor(wz / 16);
  const key = `${cx},${cz}`;
  const chunk = chunks.get(key);
  if (!chunk) return;
  const lx = ((wx % 16) + 16) % 16;
  const lz = ((wz % 16) + 16) % 16;
  chunk.data[lx * CHUNK_HEIGHT * 16 + ly * 16 + lz] = newId;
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
const weather = new WeatherManager(scene, getBlockAtWorldPos);

function handleCreeperExplosion(pos, radius) {
  sound.playExplosion();
  const cx0 = Math.floor(pos.x);
  const cy0 = Math.floor(pos.y);
  const cz0 = Math.floor(pos.z);
  const rCeil = Math.ceil(radius);
  const dirtyKeys = new Set();

  for (let dx = -rCeil; dx <= rCeil; dx++) {
    for (let dy = -rCeil; dy <= rCeil; dy++) {
      for (let dz = -rCeil; dz <= rCeil; dz++) {
        if (dx * dx + dy * dy + dz * dz > radius * radius) continue;
        const wx = cx0 + dx;
        const wy = cy0 + dy;
        const wz = cz0 + dz;
        const ly = wy - MIN_Y;
        if (ly < 1 || ly >= CHUNK_HEIGHT) continue;
        const bId = getBlockAtWorldPos(wx, wy, wz);
        if (bId === 0 || bId === 7 || bId === 8) continue;

        if (bId === FURNACE_BLOCK_ID) {
          for (const it of furnace.removeFurnace(wx, wy, wz)) {
            for (let k = 0; k < it.count; k++) dropManager.spawn(wx, wy, wz, it.id);
          }
        } else if (bId === CHEST_BLOCK_ID) {
          for (const it of chest.removeChest(wx, wy, wz)) {
            for (let k = 0; k < it.count; k++) dropManager.spawn(wx, wy, wz, it.id);
          }
        } else if (Math.random() < 0.35) {
          const dropId = bId === 3 ? 14 : (bId >= 37 && bId <= 40 ? 33 : bId);
          dropManager.spawn(wx, wy, wz, dropId);
        }

        const chX = Math.floor(wx / 16);
        const chZ = Math.floor(wz / 16);
        const key = `${chX},${chZ}`;
        const chunk = chunks.get(key);
        if (chunk) {
          const lx = ((wx % 16) + 16) % 16;
          const lz = ((wz % 16) + 16) % 16;
          chunk.data[lx * CHUNK_HEIGHT * 16 + ly * 16 + lz] = 0;
          modifiedChunkKeys.add(key);
          dirtyKeys.add(key);
          if (lx === 0) dirtyKeys.add(`${chX - 1},${chZ}`);
          if (lx === 15) dirtyKeys.add(`${chX + 1},${chZ}`);
          if (lz === 0) dirtyKeys.add(`${chX},${chZ - 1}`);
          if (lz === 15) dirtyKeys.add(`${chX},${chZ + 1}`);
          if (typeof net !== 'undefined') net.sendBlockChange(wx, wy, wz, 0);
        }
      }
    }
  }

  for (const key of dirtyKeys) {
    const [chX, chZ] = key.split(',').map(Number);
    buildChunkMeshes(chX, chZ, chunks.get(key));
  }

  // Distance-scaled blast damage & strong knockback to player
  const pdx = player.position.x - pos.x;
  const pdy = (player.position.y + 0.9) - pos.y;
  const pdz = player.position.z - pos.z;
  const pDist = Math.hypot(pdx, pdy, pdz);
  const blastReach = 6.8;
  if (pDist < blastReach) {
    const factor = 1 - pDist / blastReach;
    const inv = 1 / (pDist || 0.5);
    player.velocity.x += pdx * inv * 13 * factor;
    player.velocity.y += Math.max(4.5, (pdy * inv + 0.6) * 9 * factor);
    player.velocity.z += pdz * inv * 13 * factor;
    if (player.gamemode === 'survival') {
      const dmg = Math.max(2, Math.round(14 * factor));
      ui.damage(dmg);
      sound.playHurt();
    }
  }
}

const mobManager = new MobManager(scene, getBlockAtWorldPos, {
  onPlayerHit: (dmg, kb) => {
    if (player.gamemode !== 'survival') return;
    ui.damage(dmg);
    sound.playHurt();
    if (kb) {
      player.velocity.x += kb.x;
      player.velocity.y = Math.max(player.velocity.y, kb.y);
      player.velocity.z += kb.z;
    }
  },
  onArrowShoot: () => sound.playBowShoot(),
  onCreeperFuse: () => sound.playFuse(),
  onCreeperExplode: (pos, radius) => handleCreeperExplosion(pos, radius)
});

const handModel = new HandViewModel(camera, mesher.atlas);
const miner = new MiningController(scene);
const clouds = new CloudManager(scene);
clouds.mesh.visible = config.cloudsEnabled;
weather.enabled = config.weatherEnabled;
// 10-minute day + 10-minute night = 1200s full cycle
const dayNight = new DayNightCycle(scene, { cycleDuration: 1200, startTime: 0.18 });

function updateDayNightAndFog(dt = 0) {
  const rainIntensity = weather.update(dt, player.position);
  const result = dayNight.update(dt, player.position, {
    fogEnabled: config.fogEnabled,
    renderDistance: config.renderDistance,
    eyesUnderwater: player.eyesUnderwater,
    rainIntensity
  });
  mesher.opaqueMaterial.color.copy(result.terrainTint);
  mesher.waterMaterial.color.copy(result.terrainTint);
  mesher.tableTopMaterial.color.copy(result.terrainTint);
  mesher.tableSideMaterial.color.copy(result.terrainTint);
  mobManager.setAmbientTint(result.terrainTint);
  return result.daylight;
}

function updateFog() {
  updateDayNightAndFog(0);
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
  onFancyLeavesToggle: (active) => {
    config.fancyLeaves = active;
    config.save();
    for (const chunk of chunks.values()) chunk.dirty = true;
  },
  onCloudsToggle: (active) => {
    config.cloudsEnabled = active;
    config.save();
    clouds.mesh.visible = active;
  },
  onWeatherToggle: (active) => {
    config.weatherEnabled = active;
    config.save();
    weather.enabled = active;
  },
  onFpsCapChange: (val) => config.setFpsCap(val),
  onChunkUpdatesChange: (val) => config.setChunkUpdatesPerFrame(val),
  onMaxMobsChange: (val) => {
    config.setMaxMobs(val);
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
    saturation: ui.saturation,
    xpLevel: ui.xpLevel,
    xpProgress: ui.xpProgress
  };
  activeWorldData.timeOfDay = dayNight.timeOfDay;
  activeWorldData.hotbar = ui.hotbar;
  activeWorldData.inventory = ui.inventory;
  activeWorldData.furnaces = furnace.serialize();
  activeWorldData.chests = chest.serialize();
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
  if (typeof furnace !== 'undefined') furnace.clear();
  if (typeof chest !== 'undefined') chest.clear();
}

function applyGamemodeState(mode) {
  player.gamemode = mode;
  player.flyMode = mode === 'spectator';
  const statusRow = document.querySelector('.mc-status-row');
  const xpWrap = document.querySelector('.mc-xp-wrap');
  if (statusRow) statusRow.style.visibility = mode === 'survival' ? 'visible' : 'hidden';
  if (xpWrap) xpWrap.style.visibility = mode === 'survival' ? 'visible' : 'hidden';
}

function ensureChunkLoaded(cx, cz) {
  const key = `${cx},${cz}`;
  if (!chunks.has(key)) {
    const savedData = activeWorldData?.modifiedChunks?.[key];
    const expectedLen = CHUNK_SIZE * CHUNK_HEIGHT * CHUNK_SIZE;
    const data = savedData && savedData.length === expectedLen
      ? new Uint8Array(savedData)
      : worldGen.generateChunk(cx, cz);
    chunks.set(key, { data, opaqueMesh: null, waterMesh: null, dirty: true });
  }
  return chunks.get(key);
}

function findSafeSpawnY(wx, wz) {
  const bx = Math.floor(wx);
  const bz = Math.floor(wz);
  ensureChunkLoaded(Math.floor(bx / 16), Math.floor(bz / 16));

  const isSpawnableGround = (id) => (
    id > 0 && id !== 7 && id !== 6 && id !== 17 && id !== 19 && id !== 21 &&
    id !== 28 && id !== 33 && (id < 37 || id > 44)
  );
  const isClearSpace = (id) => (
    id === 0 || id === 28 || id === 33 || (id >= 37 && id <= 40) || id === 43 || id === 44
  );

  for (let sy = MAX_Y - 3; sy > MIN_Y + 2; sy--) {
    const ground = getBlockAtWorldPos(bx, sy, bz);
    if (isSpawnableGround(ground)) {
      const above1 = getBlockAtWorldPos(bx, sy + 1, bz);
      const above2 = getBlockAtWorldPos(bx, sy + 2, bz);
      if (isClearSpace(above1) && isClearSpace(above2)) {
        return sy + 1.02;
      }
    }
  }
  return 65.02;
}

function startWorldSession(worldData) {
  sound.unlock();
  screens?.hideAllMenus?.();
  clearLoadedWorld();
  activeWorldData = worldData;
  worldGen = new WorldGen(worldData.seed);
  dayNight.timeOfDay = typeof worldData.timeOfDay === 'number' ? worldData.timeOfDay : 0.18;

  const expectedChunkLen = CHUNK_SIZE * CHUNK_HEIGHT * CHUNK_SIZE;
  if (worldData.modifiedChunks) {
    for (const [key, data] of Object.entries(worldData.modifiedChunks)) {
      if (data && data.length === expectedChunkLen) {
        chunks.set(key, { data: new Uint8Array(data), opaqueMesh: null, waterMesh: null, dirty: true });
        modifiedChunkKeys.add(key);
      }
    }
  }

  applyGamemodeState(worldData.gamemode || 'survival');

  if (worldData.hotbar) {
    ui.hotbar = worldData.hotbar;
  } else {
    for (let i = 0; i < ui.hotbar.length; i++) {
      ui.hotbar[i] = { id: 0, name: 'Empty', color: 'transparent', count: 0 };
    }
  }
  if (Array.isArray(worldData.inventory) && worldData.inventory.length === 27) {
    ui.inventory = worldData.inventory;
  } else {
    for (let i = 0; i < ui.inventory.length; i++) {
      ui.inventory[i] = { id: 0, name: 'Empty', color: 'transparent', count: 0 };
    }
  }
  furnace.deserialize(worldData.furnaces);
  chest.deserialize(worldData.chests);
  ui.renderHotbar();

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
    ui.hunger = worldData.player.hunger ?? 20;
    ui.saturation = worldData.player.saturation ?? 5.0;
    ui.damage(0);
    ensureChunkLoaded(Math.floor(player.position.x / 16), Math.floor(player.position.z / 16));
    // If saved position is floating high in mid-air or below ground (e.g. old world scale), snap safely to surface
    const belowFeet = getBlockAtWorldPos(Math.floor(player.position.x), Math.floor(player.position.y - 0.5), Math.floor(player.position.z));
    const atFeet = getBlockAtWorldPos(Math.floor(player.position.x), Math.floor(player.position.y), Math.floor(player.position.z));
    if ((belowFeet === 0 && atFeet === 0) || atFeet > 0) {
      player.position.y = findSafeSpawnY(player.position.x, player.position.z);
    }
    player.velocity.set(0, 0, 0);
    player.fallDistance = 0;
    updateChunks(24);
  } else {
    const safeY = findSafeSpawnY(8.5, 8.5);
    player.position.set(8.5, safeY, 8.5);
    player.velocity.set(0, 0, 0);
    player.fallDistance = 0;
    updateChunks(24);
    ui.healAll();
  }

  if (config.maxMobs > 0) mobManager.spawnNear(player.position, config.maxMobs);
  player.menuOpen = false;
  gameActive = true;
  renderer.domElement.requestPointerLock?.();
}

const screens = new ScreenManager(saveManager, {
  onOpenOptions: () => ui.openOptionsModal(),
  onOpenMultiplayer: () => mpUI.open(),
  onStartWorld: (worldData) => startWorldSession(worldData),
  onRespawn: () => {
    const safeY = findSafeSpawnY(8.5, 8.5);
    player.position.set(8.5, safeY, 8.5);
    player.velocity.set(0, 0, 0);
    player.fallDistance = 0;
    updateChunks(24);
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
  isMenuOpen: () => !gameActive || ui.optionsModal.classList.contains('visible') || mpUI.isOpen || crafting.isOpen || furnace.isOpen || chest.isOpen,
  onOpenStateChange: (isOpen) => {
    player.menuOpen = isOpen;
    if (isOpen) player.keys = {};
  },
  getPlayerPos: () => player.position,
  getUsername: () => net.connected ? net.username : (mpUI.nameInput?.value?.trim() || 'Player'),
  onSendChat: (text) => net.sendChat(text),
  onWeatherChange: (mode, dur) => weather.setWeather(mode, dur),
  onTimeSet: (frac) => { dayNight.timeOfDay = frac; },
  onTimeAdd: (frac) => { dayNight.timeOfDay = (dayNight.timeOfDay + frac + 10) % 1; },
  onToggleFly: () => {
    player.flyMode = !player.flyMode;
    player.velocity.y = 0;
    player.fallDistance = 0;
    return player.flyMode;
  },
  onSpawnTeleport: () => {
    const safeY = findSafeSpawnY(8.5, 8.5);
    player.position.set(8.5, safeY, 8.5);
    player.velocity.set(0, 0, 0);
    player.fallDistance = 0;
    updateChunks(24);
  },
  getSeed: () => activeWorldData?.seed ?? worldGen.seed,
  getPosInfo: () => {
    const bx = Math.floor(player.position.x);
    const by = Math.floor(player.position.y);
    const bz = Math.floor(player.position.z);
    const biome = worldGen.getBiome(bx, bz);
    const hr = Math.floor((dayNight.timeOfDay * 24 + 6) % 24);
    return `XYZ: ${bx}, ${by}, ${bz} | Biome: ${biome} | Clock: ${String(hr).padStart(2, '0')}:00`;
  },
  onFeed: () => {
    ui.hunger = 20;
    ui.saturation = 20;
    ui.damage(0);
  },
  onXp: (mode, amt) => {
    ui.xpLevel = mode === 'add' ? Math.max(0, ui.xpLevel + amt) : Math.max(0, amt);
    document.getElementById('mcXpLevel').textContent = ui.xpLevel;
  },
  onSetBlock: (x, y, z, id) => setBlockAtWorldPos(x, y, z, id, true),
  onFill: (x1, y1, z1, x2, y2, z2, id) => {
    const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
    const minY = Math.max(MIN_Y + 1, Math.min(y1, y2)), maxY = Math.min(MAX_Y - 1, Math.max(y1, y2));
    const minZ = Math.min(z1, z2), maxZ = Math.max(z1, z2);
    const vol = (maxX - minX + 1) * (maxY - minY + 1) * (maxZ - minZ + 1);
    if (vol > 4096) return 0;
    const dirty = new Set();
    let count = 0;
    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          const cx = Math.floor(x / 16), cz = Math.floor(z / 16);
          const key = `${cx},${cz}`;
          const chunk = chunks.get(key);
          if (!chunk) continue;
          const lx = ((x % 16) + 16) % 16;
          const lz = ((z % 16) + 16) % 16;
          const ly = y - MIN_Y;
          chunk.data[lx * CHUNK_HEIGHT * 16 + ly * 16 + lz] = id;
          modifiedChunkKeys.add(key);
          dirty.add(key);
          if (lx === 0) dirty.add(`${cx - 1},${cz}`);
          if (lx === 15) dirty.add(`${cx + 1},${cz}`);
          if (lz === 0) dirty.add(`${cx},${cz - 1}`);
          if (lz === 15) dirty.add(`${cx},${cz + 1}`);
          count++;
        }
      }
    }
    for (const key of dirty) {
      const [cx, cz] = key.split(',').map(Number);
      buildChunkMeshes(cx, cz, chunks.get(key));
    }
    return count;
  },
  onKillMobs: (target) => {
    let removed = 0;
    for (let i = mobManager.mobs.length - 1; i >= 0; i--) {
      const m = mobManager.mobs[i];
      if (target === 'hostiles' && !m.hostile) continue;
      scene.remove(m.group);
      mobManager.mobs.splice(i, 1);
      removed++;
    }
    return removed;
  },
  onSummon: (mobType) => {
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    fwd.y = 0;
    if (fwd.lengthSq() < 0.01) fwd.set(0, 0, -1);
    fwd.normalize();
    const sx = player.position.x + fwd.x * (5 + Math.random() * 2);
    const sz = player.position.z + fwd.z * (5 + Math.random() * 2);
    const sy = findSafeSpawnY(sx, sz);
    mobManager.spawnType(mobType, { x: sx, y: sy, z: sz });
  },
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
    ui.clearAllSlots();
  },
  onHeal: () => ui.healAll(),
  onRespawn: () => ui.damage(20)
});

const crafting = new CraftingUI(ui, {
  isBlocked: () => !gameActive || ui.optionsModal.classList.contains('visible') || commandConsole.isOpen || mpUI.isOpen || furnace.isOpen || chest.isOpen,
  onStateChange: (isOpen) => {
    player.menuOpen = isOpen;
    if (isOpen) player.keys = {};
  },
  onCraftSuccess: () => sound.playPickup()
});

const furnace = new FurnaceUI(ui, {
  isBlocked: () => !gameActive || ui.optionsModal.classList.contains('visible') || commandConsole.isOpen || mpUI.isOpen || crafting.isOpen || chest.isOpen,
  onStateChange: (isOpen) => {
    player.menuOpen = isOpen;
    if (isOpen) player.keys = {};
  },
  onTakeOutput: () => sound.playPickup(),
  onSmeltComplete: () => sound.playPickup()
});

const chest = new ChestUI(ui, {
  isBlocked: () => !gameActive || ui.optionsModal.classList.contains('visible') || commandConsole.isOpen || mpUI.isOpen || crafting.isOpen || furnace.isOpen,
  onStateChange: (isOpen) => {
    player.menuOpen = isOpen;
    if (isOpen) player.keys = {};
  }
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
    const heldMeta = ITEMS[ui.getSelectedBlockId()];
    const attackDmg = heldMeta?.damage || 4;
    const hitMob = mobManager.tryHitMob(camera, (type, pos) => {
      const mx = Math.floor(pos.x), my = Math.floor(pos.y), mz = Math.floor(pos.z);
      if (type === 'pig' || type === 'cow' || type === 'sheep') {
        const foodId = type === 'pig' ? 201 : type === 'cow' ? 208 : 202;
        const dropCount = 1 + Math.floor(Math.random() * 2);
        for (let d = 0; d < dropCount; d++) dropManager.spawn(mx, my, mz, foodId);
        ui.addXp(0.22);
      } else {
        // Hostile mob kill XP + drops
        ui.addXp(0.48);
        if (type === 'zombie' && Math.random() < 0.25) dropManager.spawn(mx, my, mz, 110);
        else if (type === 'skeleton') dropManager.spawn(mx, my, mz, 102);
        else if (type === 'creeper') dropManager.spawn(mx, my, mz, 112);
      }
      sound.playPickup();
    }, attackDmg);
    if (hitMob) {
      sound.playBreak(2);
      return;
    }
    miner.isMining = true;
    return;
  }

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
  if (!gameActive || player.menuOpen) return;
  e.preventDefault();
  if (activeLookTouchId !== null) return;
  const t = e.changedTouches[0];
  activeLookTouchId = t.identifier;
  lastTouchX = t.clientX;
  lastTouchY = t.clientY;
}, { passive: false });

renderer.domElement.addEventListener('touchmove', (e) => {
  if (!gameActive || player.menuOpen || activeLookTouchId === null) return;
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === activeLookTouchId) {
      const dx = t.clientX - lastTouchX;
      const dy = t.clientY - lastTouchY;
      lastTouchX = t.clientX;
      lastTouchY = t.clientY;

      const sensitivity = 0.0048 * (config.mouseSensitivity || 1.0);
      player.yaw -= dx * sensitivity;
      player.pitch = Math.max(
        -Math.PI / 2 + 0.01,
        Math.min(Math.PI / 2 - 0.01, player.pitch - dy * sensitivity)
      );
      camera.rotation.order = 'YXZ';
      camera.rotation.y = player.yaw;
      camera.rotation.x = player.pitch;
      break;
    }
  }
}, { passive: false });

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
    triggerPlaceAction(!e.shiftKey);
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
    handModel.swing();
    const heldMeta = ITEMS[ui.getSelectedBlockId()];
    const attackDmg = heldMeta?.damage || 4;
    const hitMob = mobManager.tryHitMob(camera, (type, pos) => {
      const mx = Math.floor(pos.x), my = Math.floor(pos.y), mz = Math.floor(pos.z);
      if (type === 'pig' || type === 'cow' || type === 'sheep') {
        const foodId = type === 'pig' ? 201 : type === 'cow' ? 208 : 202;
        dropManager.spawn(mx, my, mz, foodId);
        ui.addXp(0.22);
      } else {
        ui.addXp(0.48);
      }
      sound.playPickup();
    }, attackDmg);
    if (hitMob) {
      sound.playBreak(2);
      return;
    }
    miner.isMining = true;
  });
  const stopMine = (ev) => { ev.preventDefault(); miner.isMining = false; };
  mineBtn.addEventListener('touchend', stopMine);
  mineBtn.addEventListener('touchcancel', stopMine);

  const placeBtn = makeBtn('Place', 'right:24px;bottom:76px;');
  placeBtn.addEventListener('touchstart', (ev) => {
    ev.preventDefault();
    triggerPlaceAction(true);
  });

  const invBtn = makeBtn('Inv', 'right:24px;bottom:184px;padding:10px 14px;');
  invBtn.addEventListener('touchstart', (ev) => {
    ev.preventDefault();
    if (crafting.isOpen) crafting.close();
    else crafting.open(false);
  });

  const chatBtn = makeBtn('/', 'right:88px;bottom:184px;padding:10px 14px;');
  chatBtn.addEventListener('touchstart', (ev) => {
    ev.preventDefault();
    commandConsole.open('/');
  });

  pad.append(wBtn, aBtn, sBtn, dBtn, jumpBtn, mineBtn, placeBtn, invBtn, chatBtn);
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
      const expectedLen = CHUNK_SIZE * CHUNK_HEIGHT * CHUNK_SIZE;
      const data = savedData && savedData.length === expectedLen
        ? new Uint8Array(savedData)
        : worldGen.generateChunk(cx, cz);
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
    player.canSprint = player.gamemode !== 'survival' || ui.hunger > 6;
    player.update(dt);
    if (config.cloudsEnabled) clouds.update(dt, player.position);
    const moved = Math.hypot(player.position.x - prevX, player.position.z - prevZ);
    ui.updateSurvival(dt, player.isSprinting, moved, player.gamemode);
    const horizSpeed = Math.hypot(player.velocity.x, player.velocity.z);
    handModel.update(dt, ui.getSelectedBlockId(), horizSpeed, player.grounded, player.flyMode);
    if (!player.flyMode && (player.grounded || player.inWater)) {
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
        if (brokenId >= 41 && brokenId <= 44) {
          // Break paired top/bottom half of the 2-block door
          const otherY = (brokenId === 41 || brokenId === 43) ? target.y + 1 : target.y - 1;
          const otherId = getBlockAtWorldPos(target.x, otherY, target.z);
          if (otherId >= 41 && otherId <= 44) setBlockAtWorldPos(target.x, otherY, target.z, 0, true);
        }
        if (brokenId === FURNACE_BLOCK_ID) {
          const contents = furnace.removeFurnace(target.x, target.y, target.z);
          if (player.gamemode === 'survival') {
            for (const item of contents) {
              for (let c = 0; c < item.count; c++) {
                dropManager.spawn(target.x, target.y, target.z, item.id);
              }
            }
          }
        } else if (brokenId === CHEST_BLOCK_ID) {
          const contents = chest.removeChest(target.x, target.y, target.z);
          if (player.gamemode === 'survival') {
            for (const item of contents) {
              for (let c = 0; c < item.count; c++) {
                dropManager.spawn(target.x, target.y, target.z, item.id);
              }
            }
          }
        }
        if (player.gamemode === 'survival') {
          // XP ONLY from mining ores!
          if (brokenId === 9) ui.addXp(0.18);       // Coal Ore
          else if (brokenId === 10) ui.addXp(0.28); // Iron Ore
          else if (brokenId === 29) ui.addXp(0.38); // Gold Ore
          else if (brokenId === 11) ui.addXp(0.65); // Diamond Ore

          if (brokenId === 3) {
            dropManager.spawn(target.x, target.y, target.z, 14); // Stone -> Cobblestone
          } else if (brokenId === 28) {
            dropManager.spawn(target.x, target.y, target.z, 205); // Wheat Crops -> Wheat
          } else if (brokenId === 6 && Math.random() < 0.14) {
            dropManager.spawn(target.x, target.y, target.z, 207); // Oak Leaves -> Apple chance
          } else if (brokenId >= 37 && brokenId <= 40) {
            dropManager.spawn(target.x, target.y, target.z, 33); // Wall Torch -> Torch
          } else if (brokenId >= 41 && brokenId <= 44) {
            dropManager.spawn(target.x, target.y, target.z, 41); // Any Door half -> Oak Door
          } else {
            dropManager.spawn(target.x, target.y, target.z, brokenId);
          }
        }
        sound.playBreak(brokenId);
      },
      () => { if (!handModel.isSwinging) handModel.swing(); }
    );
    furnace.update(dt);
    dropManager.update(dt, player.position, (id) => {
      ui.addBlockToInventory(id);
      sound.playPickup();
    });
    const daylight = updateDayNightAndFog(dt);
    if (config.maxMobs > 0) {
      mobManager.update(dt, player.position, { daylight, gamemode: player.gamemode, maxMobs: config.maxMobs });
    }
    net.update(dt, player, ui.getSelectedBlockId(), handModel.isSwinging);
    updateChunks(config.chunkUpdatesPerFrame);
    renderer.render(scene, camera);
  }

  if (config.showPerfHud && now - lastHudUpdate > 250) {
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