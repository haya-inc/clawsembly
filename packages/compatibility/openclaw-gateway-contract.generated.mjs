// Generated from the exact openclaw@2026.11.12 npm artifact. Do not edit by hand.
// Regenerate with: npm run protocol:generate

export const OPENCLAW_GATEWAY_CONTRACT = Object.freeze({
  schemaVersion: 1,
  artifact: Object.freeze({
    package: "openclaw",
    version: "2026.11.12",
    integrity: "sha512-YI/DYLQ3t59tMQoWcePggR0X56QUu7odOQf1wj4uNUURjPqdMuUktnxr+E/JKD3zM9NVlgOZwXNubyzGqv+3Hg==",
    shasum: "b337a34ee8a1819030f02f451b66524e4bef8346"
  }),
  protocol: Object.freeze({ min: 4, max: 4 }),
  profile: Object.freeze({
    clientId: "webchat-ui",
    clientMode: "webchat",
    clientVersion: "clawsembly-embed-v1",
    platform: "browser",
    deviceFamily: "clawsembly",
    role: "operator",
    scopes: Object.freeze(["operator.read", "operator.write"]),
    caps: Object.freeze([])
  }),
  rpc: Object.freeze({
    methods: Object.freeze(["chat.send", "chat.history", "chat.abort"]),
    event: "chat"
  }),
  pairing: Object.freeze({
    scope: "operator.pairing",
    methods: Object.freeze([
      "device.pair.list",
      "device.pair.approve",
      "device.pair.reject",
      "device.pair.remove",
      "device.token.rotate",
      "device.token.revoke"
    ])
  }),
  limits: Object.freeze({
    preauthPayloadBytes: 64 * 1024,
    authenticatedPayloadBytes: 4 * 1024 * 1024,
    handshakeTimeoutMs: 15_000,
    requestTimeoutMs: 30_000,
    maxPendingRequests: 64
  }),
  sources: Object.freeze({
    "dist/gateway/protocol/index.js": "sha256-66fba3be27cedfc08d5486057575e6afb761a9bd9a8e6c9dc21c163abad8f431",
    "dist/src-7D7yAFBE.mjs": "sha256-474513e11097758a8c827ed6acc502e0ac77f32a7009cca24e8b5acf900e4f5a",
    "dist/logs-chat-CUeTJ2fB.mjs": "sha256-b4cb1cc032280ba0002cc516e7a2738ea7b97ae98e348799523061aef2c3fd7e",
    "dist/primitives-CYTMtVCE.mjs": "sha256-75e8b00222ca2be7f6e23290530bc8da80b816190c3dec6a49a3388d0f131ec8",
    "dist/client-info-Dr3-kuD1.mjs": "sha256-8c09e105039b95c3d2ac08abd4c70748e7d930d512f0b18dafeb2e744ec93d73",
    "dist/version-CNIg0CD7.mjs": "sha256-6772779c020b3e98ca2280627b5eae1b08966246e127e9c9bded6062bee5df4d",
    "dist/device-auth-DG7mDK4P.mjs": "sha256-18e977264d7f640aea6a54c61a1f2fe3c84a2af9da6693f1e0af6773a775816e"
  })
});
