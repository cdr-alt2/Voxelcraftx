import * as THREE from 'three';
import { PlayerRig } from './PlayerRig.js';

export class NetworkManager {
  constructor(scene, atlas, callbacks = {}) {
    this.scene = scene;
    this.atlas = atlas;
    this.callbacks = callbacks;

    this.socket = null;
    this.connected = false;
    this.playerId = null;
    this.username = 'Player';
    this.room = 'default';

    this.peers = new Map();
    this.sendAccum = 0;
    this.sendInterval = 1 / 20; // 20 updates/sec to keep bandwidth & CPU low on Kompanio 520
    this.hitCooldown = 0;
    this.rayOrigin = new THREE.Vector3();
    this.rayDir = new THREE.Vector3();
  }

  connect(url, { username = 'Player', room = 'default', seed = null } = {}) {
    this.disconnect();
    this.username = (username || 'Player').slice(0, 16);
    this.room = room || 'default';

    this.socket = new WebSocket(url);

    this.socket.addEventListener('open', () => {
      this.connected = true;
      const payload = {
        type: 'join',
        name: this.username,
        room: this.room
      };
      if (typeof seed === 'number') {
        payload.seed = seed;
      }
      this.send(payload);
      this.callbacks.onStatus?.(`Connected to ${this.room}`);
    });

    this.socket.addEventListener('message', (ev) => {
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch {
        return;
      }
      this.handleMessage(msg);
    });

    this.socket.addEventListener('close', () => {
      const wasConnected = this.connected;
      this.connected = false;
      this.playerId = null;
      this.clearPeers();
      if (wasConnected) {
        this.callbacks.onStatus?.('Disconnected from server');
      }
    });

    this.socket.addEventListener('error', () => {
      this.callbacks.onStatus?.('WebSocket connection error');
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
    this.connected = false;
    this.playerId = null;
    this.clearPeers();
  }

  clearPeers() {
    for (const peer of this.peers.values()) {
      this.scene.remove(peer.rig.root);
      peer.rig.dispose();
    }
    this.peers.clear();
  }

  send(payload) {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return;
    this.socket.send(JSON.stringify(payload));
  }

  addOrUpdatePeer(p) {
    if (!p.id || p.id === this.playerId) return;
    let entry = this.peers.get(p.id);
    if (!entry) {
      const rig = new PlayerRig(this.atlas, p.name || `Player_${p.id.slice(0, 4)}`);
      const x = p.x ?? 8;
      const y = p.y ?? 36;
      const z = p.z ?? 8;
      rig.root.position.set(x, y, z);
      this.scene.add(rig.root);

      entry = {
        id: p.id,
        name: p.name || `Player_${p.id.slice(0, 4)}`,
        rig,
        x, y, z,
        vx: p.vx ?? 0,
        vz: p.vz ?? 0,
        yaw: p.yaw ?? 0,
        pitch: p.pitch ?? 0,
        grounded: p.grounded ?? true,
        flyMode: p.flyMode ?? false,
        heldBlockId: p.heldBlockId ?? 0,
        targetX: x,
        targetY: y,
        targetZ: z,
        targetYaw: p.yaw ?? 0,
        targetPitch: p.pitch ?? 0
      };
      this.peers.set(p.id, entry);
      this.callbacks.onPeerJoin?.(entry.name);
      return;
    }

    if (p.name) entry.name = p.name;
    if (typeof p.x === 'number') entry.targetX = p.x;
    if (typeof p.y === 'number') entry.targetY = p.y;
    if (typeof p.z === 'number') entry.targetZ = p.z;
    if (typeof p.vx === 'number') entry.vx = p.vx;
    if (typeof p.vz === 'number') entry.vz = p.vz;
    if (typeof p.yaw === 'number') entry.targetYaw = p.yaw;
    if (typeof p.pitch === 'number') entry.targetPitch = p.pitch;
    if (typeof p.grounded === 'boolean') entry.grounded = p.grounded;
    if (typeof p.flyMode === 'boolean') entry.flyMode = p.flyMode;
    if (typeof p.heldBlockId === 'number') {
      entry.heldBlockId = p.heldBlockId;
      entry.rig.setHeldBlock(p.heldBlockId);
    }
    if (p.swinging) {
      entry.rig.triggerSwing();
    }
  }

  removePeer(id) {
    const entry = this.peers.get(id);
    if (!entry) return;
    this.scene.remove(entry.rig.root);
    entry.rig.dispose();
    this.peers.delete(id);
    this.callbacks.onPeerLeave?.(entry.name);
  }

  handleMessage(msg) {
    switch (msg.type) {
      case 'welcome': {
        this.playerId = msg.id;
        if (typeof msg.seed === 'number') {
          this.callbacks.onWorldSeed?.(msg.seed);
        }
        if (Array.isArray(msg.peers)) {
          for (const p of msg.peers) this.addOrUpdatePeer(p);
        }
        break;
      }
      case 'peer_join': {
        if (msg.peer) this.addOrUpdatePeer(msg.peer);
        break;
      }
      case 'peer_leave': {
        if (msg.id) this.removePeer(msg.id);
        break;
      }
      case 'state': {
        if (msg.id && msg.id !== this.playerId) {
          this.addOrUpdatePeer({ ...msg, id: msg.id });
        }
        break;
      }
      case 'block': {
        if (typeof msg.x === 'number' && typeof msg.y === 'number' && typeof msg.z === 'number' && typeof msg.id === 'number') {
          this.callbacks.onRemoteBlock?.(msg.x, msg.y, msg.z, msg.id);
        }
        break;
      }
      case 'hit': {
        if (msg.targetId === this.playerId) {
          this.callbacks.onLocalHit?.(msg.damage || 2, msg.attackerId);
        } else if (msg.targetId && this.peers.has(msg.targetId)) {
          this.peers.get(msg.targetId).rig.triggerHurt(0.5);
        }
        break;
      }
      case 'chat': {
        if (msg.text) {
          this.callbacks.onChat?.(msg.sender || 'Player', msg.text);
        }
        break;
      }
    }
  }

  sendBlockChange(x, y, z, id) {
    if (!this.connected) return;
    this.send({ type: 'block', x, y, z, id });
  }

  sendChat(text) {
    if (!this.connected || !text) return;
    this.send({ type: 'chat', text });
  }

  tryHitPeer(camera, damage = 2) {
    if (!this.connected || this.hitCooldown > 0 || this.peers.size === 0) return false;

    camera.getWorldPosition(this.rayOrigin);
    camera.getWorldDirection(this.rayDir);

    let closestPeer = null;
    let closestDist = 4.2;

    for (const peer of this.peers.values()) {
      const cx = peer.rig.root.position.x;
      const cy = peer.rig.root.position.y + 0.95;
      const cz = peer.rig.root.position.z;

      const toX = cx - this.rayOrigin.x;
      const toY = cy - this.rayOrigin.y;
      const toZ = cz - this.rayOrigin.z;

      const proj = toX * this.rayDir.x + toY * this.rayDir.y + toZ * this.rayDir.z;
      if (proj < 0 || proj > closestDist) continue;

      const perpSq = (toX * toX + toY * toY + toZ * toZ) - proj * proj;
      if (perpSq < 0.45) {
        closestDist = proj;
        closestPeer = peer;
      }
    }

    if (!closestPeer) return false;

    this.hitCooldown = 0.5;
    closestPeer.rig.triggerHurt(0.5);
    this.send({ type: 'hit', targetId: closestPeer.id, damage });
    return true;
  }

  update(dt, localPlayer, heldBlockId, swinging = false) {
    if (this.hitCooldown > 0) {
      this.hitCooldown = Math.max(0, this.hitCooldown - dt);
    }

    const interpFactor = 1 - Math.exp(-14 * dt);
    for (const peer of this.peers.values()) {
      peer.x += (peer.targetX - peer.x) * interpFactor;
      peer.y += (peer.targetY - peer.y) * interpFactor;
      peer.z += (peer.targetZ - peer.z) * interpFactor;

      let dyaw = peer.targetYaw - peer.yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;
      peer.yaw += dyaw * interpFactor;
      peer.pitch += (peer.targetPitch - peer.pitch) * interpFactor;

      peer.rig.root.position.set(peer.x, peer.y, peer.z);
      const horizSpeed = Math.hypot(peer.vx, peer.vz);
      peer.rig.update(dt, peer.yaw, peer.pitch, horizSpeed, peer.grounded, peer.flyMode);
    }

    if (!this.connected) return;

    this.sendAccum += dt;
    if (swinging || this.sendAccum >= this.sendInterval) {
      this.sendAccum = 0;
      this.send({
        type: 'state',
        name: this.username,
        x: Number(localPlayer.position.x.toFixed(3)),
        y: Number(localPlayer.position.y.toFixed(3)),
        z: Number(localPlayer.position.z.toFixed(3)),
        vx: Number(localPlayer.velocity.x.toFixed(2)),
        vz: Number(localPlayer.velocity.z.toFixed(2)),
        yaw: Number(localPlayer.yaw.toFixed(3)),
        pitch: Number(localPlayer.pitch.toFixed(3)),
        grounded: Boolean(localPlayer.grounded),
        flyMode: Boolean(localPlayer.flyMode),
        heldBlockId: heldBlockId || 0,
        swinging: Boolean(swinging)
      });
    }
  }
}