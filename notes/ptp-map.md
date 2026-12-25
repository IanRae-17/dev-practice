# PTP Map

## Summary

PTP Map is a real-time peer-to-peer collaborative map annotation tool built with React and WebRTC. It enables 2-5 users to simultatneously annotate video game map screenshots.

**Key Features**

- Zero-server architecture using WebRTC peer-to-peer connections
- Real-time collaborative editing with sub-100ms latency
- 90-95% reduction in network traffic through intelligent debouncing
- Complete type safety with TypeScript strict mode
- Modern react patters with hooks, custom hooks, and compound components

## System Architecture

UI (User Interaction) -> State (Zustand) -> PTP (PeerJS)
Components(Toolbar, Canvas, Modals) -> Stores(mapStore, session, toast) -> PeerService (WebRTC, Signaling, Messages)

### Architecture Principles

1. **Unidirectional Data Flow**: React UI -> Personal Zustand Store -> P2P Broadcast (via host) -> Peer Remote Stores
2. **Single Source of Truth**: All map state is centralized in mapStore
3. **Optimistic Updates**: Local changes to render immediately, then broadcast to peers (via host)
4. **Host Relay Pattern**: All messages route through host for 3+ peer sessions
5. **Immutable State Updates**: All state changes via pure reducer-like function

---

## Data Flow Architecture

### 1. Local

```
User Interaction (Click/Drag/Type)
        ↓
Component Event Handler
        ↓
Zustand Store Action
        ↓
State Update (Immutable)
        ↓
React Re-render
        ↓
UI Updates (Optimistic)
        ↓
useRoomSync Hook Detects Change
        ↓
Broadcast Message to Peers

```

### 2. Remote

```
Peer Broadcasts Message
        ↓
PeerService Receives Data
        ↓
Message Handler in usePeerConnection
        ↓
Validate Message Type
        ↓
Apply Remote Action to Store
        ↓
React Re-render
        ↓
UI Updates (Remote Change)

```

### 3. Message Types

```typescript
type MessageType =
  | "STATE_SYNC" // Full state transfer (new peer joins)
  | "ACTION" // Individual state changes
  | "PEER_INFO" // Peer Metadata updates
  | "PEER_COUNT" // User count updates
  | "ROOM_ENDED" // Host disconnection
  | "PING"
  | "PONG"; // Connection health checks
```

### 4. Host Relay

```
Peer A → Action
    ↓
Host receives
    ↓
Host broadcasts to Peer B & C
    ↓
All peers synchronized
```
