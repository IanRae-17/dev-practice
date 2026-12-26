# How do peer discovery and signaling work?

## Notes

    Signaling is mostly handled by PeerJS, an abstraction of WebRTC, in pairing with custom hooks usePeerConnection & useRoomSync

    - When a host creates a room the room code & peerJS id are generated, joiners call peer.connect on the PeerJS ID to discover the room.
    - The app uses PeerJS's public cloud server to exchange the connection offer/answer and network candidates
    - The app uses a Host Relay pattern where clients only connect to the host and all actions are relayed through the host.


    - usePeerConnection
        - When a room is created a host is designated and a room code is generated
        - Peers can connect to the room via the room code
            1. Clear personal map to avoid sync issues
            2. Initialize peerId and await connect
            3. Receive full state from host
    - useRoomSync
        - On mapstore local changes broadcast changes to host via useRoomSync
        - useRoomSync also listens for incoming ACTION messages from host to keep map state in sync with other peers

## Answer

Peer discovery and signaling are mostly handled by PeerJS, a WebRTC abstraction, when a host creates a room, a room code is generated which builds the host's PeerJS id. A client can then use this code to try and connect to the room. The connection is initiated by PeerJS's signaling server. It introduces the two browsers and then data flows directly between them. Custom hooks usePeerConnection and useRoomSync keep the hosts and clients maps in sync using a host relay pattern where all messages are broadcasted to the host and the host relays them to other clients.

# What happens if two users draw at once?

## Notes

    - Optimistic updates, so the user's local changes take place first and then broadcast.
    - Broadcast changes are delivered in messages in order and each browser applies them as they arrive.

## Answer

The app uses an optimistic update philosophy, meaning the user's local changes take place first and then the change is broadcasted. Broadcasts are delivered to the host and applied in order of how they are received. In the instance that two users make a change on the same item this could cause a sync issue for whoever's message is received by the host second because their message will become the true change on the host's map but they will receive the other client's message afterwards creating the change. This could be fixed by the host numbering actions and also returning actions back to the sender so the client can apply changes in the correct order, including their own changes.

# What happens when the host leaves

## Notes

    - When the host leaves all of its peerServices are destroyed so the room ends and connection is severed.
    - All users keep the copy of the local map.

## Answer

When the host leaves, it effectively ends the session. The host destroys all of its peerServices so connection is severed with each client. Clients are left with their local copy of the map and to continue collaborative work a new room would have to be created.

# Why peer-to-peer instead of a server, and what does that cost?

## Notes

Peer to peer so there is no need for a backend application, to avoid hosting costs as well as it being a good fit for the size of the project I was going for here.

## The cost

    - The host is a single point of failure, host's upload bandwidth limits room size.
    - There is no saved room state & a server can't operate as a central authority for handling conflicts.
    - The app depends on PeerJS third-party signaling & TURN servers
    - Peers have access to each other's IPs & there is no message validation

## Answer

The decision to use peer to peer connection rather than a server was to avoid the need for a backend application. The cost of this is the host becomes a single point of failure and also their upload bandwith limits the resources of the app. There is no saved room state or central source of authority for handling conflicts, and the app is dependent on PeerJS for third-party signaling & TURN servers. Lastly, the peers can see each other's IP & messages are not validated.

# Follow Up Questions

## If PeerJS's cloud server goes down mid-session, what happens to people already connected?

In theory, already connected users are unaffected, because the signaling server is only needed to set up connections. Only new users would be unable to join. In practice, here, losing the PeerJS server triggers an error status, and useRoomSync only broadcasts while the status is connected. Users can still edit locally and receive changes but their own edits will silently stop sending. The fix should be to track signaling status separately from the peer connection status.

## Why can the host act as the authority on ordering when a client can't?

The host is responsible for relaying messages to the clients so it has all of the map changes all clients make in order whereas a client does not until the host relays the messages meaning they wouldn't know the whole "truth" at any given time or the order of when changes are made.

## You add an icon, I add an icon, then you press undo. What happens to mine?

This question uncovers a bug with history. History currently steps back in snapshots for history so if one user adds an icon & then another adds one, the snapshot before this point will be an empty snapshot, so when a user undoes the map will return to empty rather than just undoing the one icon and both icons are deleted for everyone.
