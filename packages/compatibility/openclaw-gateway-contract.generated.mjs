// Generated from the exact openclaw@2026.12.10 npm artifact. Do not edit by hand.
// Regenerate with: npm run protocol:generate

export const OPENCLAW_GATEWAY_CONTRACT = Object.freeze({
  schemaVersion: 1,
  artifact: Object.freeze({
    package: "openclaw",
    version: "2026.12.10",
    integrity: "sha512-oERunOShJYs4NPndCVGsui/QwZAKuDCgTC8UprOh4tC6Ifk9ZutMIqHVVHlEb8zyBKUyI+MZiyZdmE0V4WEliQ==",
    shasum: "92757470b3944d41ac26860709ebccc017ec3857"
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
    "dist/gateway/protocol/index.js": "sha256-fdc4c59a3f78c70c8c00ab91aa349f20b3dc57f2cbed2d732d6ff03e2815e48f",
    "dist/src-COLJZT04.mjs": "sha256-e4a91d1501eb41e75e4e1f83accb385bc4ad2f839419586b7ac76fff49dec288",
    "dist/logs-chat-BCfiRNK3.mjs": "sha256-5476926cbe9f22993ad7c6cf23f64c2142cb1382c479614c2237c7be98054877",
    "dist/primitives-VBoSEjJR.mjs": "sha256-1240b24ed15effe672635b0576c3173c20c0d4aea370d98499d0b4efd5af3f66",
    "dist/client-info-gybjKClt.mjs": "sha256-d99276aa1303dd18fe33b39243c7de827532c2c72e77d96b432aa053ce66dbff",
    "dist/version-CNIg0CD7.mjs": "sha256-6772779c020b3e98ca2280627b5eae1b08966246e127e9c9bded6062bee5df4d",
    "dist/device-auth-DG7mDK4P.mjs": "sha256-18e977264d7f640aea6a54c61a1f2fe3c84a2af9da6693f1e0af6773a775816e"
  })
});
