import { WebSocketServer } from 'ws';
import crypto from 'crypto';

const PORT = process.env.PORT || 8080;
const wss = new WebSocketServer({ port: PORT });

// roomCode -> { seed, hostId, clients: Map(clientId -> { ws, id, name, state }) }
const rooms = new Map();

function normalizeCode(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, 16) || 'DEFAULT';
}

function getOrCreateRoom(code, seed = 1337, hostId = null) {
  if (!rooms.has(code)) {
    rooms.set(code, {
      code,
      seed: Number.isFinite(Number(seed)) ? Number(seed) : 1337,
      hostId,
      clients: new Map()
    });
  }
  return rooms.get(code);
}

function broadcast(room, payload, excludeId = null) {
  const raw = JSON.stringify(payload);
  for (const [id, client] of room.clients.entries()) {
    if (id !== excludeId && client.ws.readyState === client.ws.OPEN) {
      client.ws.send(raw);
    }
  }
}

wss.on('connection', (ws) => {
  const id = crypto.randomUUID().slice(0, 8);
  let currentRoomCode = null;

  ws.on('message', (data) => {
    let msg;
    try {
      msg = JSON.parse(data.toString());
    } catch {
      return;
    }

    if (msg.type === 'join') {
      const code = normalizeCode(msg.room);
      const safeName = String(msg.name || `Player_${id}`).slice(0, 16);
      const isNewRoom = !rooms.has(code);
      const room = getOrCreateRoom(code, msg.seed ?? 1337, id);

      if (isNewRoom && typeof msg.seed === 'number') {
        room.seed = msg.seed;
      }

      currentRoomCode = code;

      const client = {
        ws,
        id,
        name: safeName,
        state: { id, name: safeName, x: 8, y: 36, z: 8, yaw: 0, pitch: 0 }
      };

      const peers = [];
      for (const other of room.clients.values()) {
        peers.push(other.state);
      }

      room.clients.set(id, client);

      ws.send(JSON.stringify({
        type: 'welcome',
        id,
        room: code,
        seed: room.seed,
        isHost: room.hostId === id,
        peers
      }));

      broadcast(room, { type: 'peer_join', peer: client.state }, id);
      return;
    }

    if (!currentRoomCode) return;
    const room = rooms.get(currentRoomCode);
    if (!room) return;
    const client = room.clients.get(id);
    if (!client) return;

    if (msg.type === 'state') {
      client.state = {
        ...client.state,
        ...msg,
        id,
        name: client.name
      };
      broadcast(room, { ...client.state, type: 'state', id }, id);
    } else if (msg.type === 'block') {
      broadcast(room, {
        type: 'block',
        x: msg.x,
        y: msg.y,
        z: msg.z,
        id: msg.id
      }, id);
    } else if (msg.type === 'hit') {
      broadcast(room, {
        type: 'hit',
        attackerId: id,
        targetId: msg.targetId,
        damage: msg.damage || 2
      }, null);
    } else if (msg.type === 'chat') {
      broadcast(room, {
        type: 'chat',
        sender: client.name,
        text: String(msg.text || '').slice(0, 200)
      }, null);
    }
  });

  ws.on('close', () => {
    if (!currentRoomCode) return;
    const room = rooms.get(currentRoomCode);
    if (!room) return;
    room.clients.delete(id);
    broadcast(room, { type: 'peer_leave', id }, id);
    if (room.clients.size === 0) {
      rooms.delete(currentRoomCode);
    }
  });
});

console.log(`Voxelcraftx WebSocket relay listening on :${PORT}`);