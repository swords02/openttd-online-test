/* Runtime configuration. Copy to the web root as multiplayer-config.js.
 * address is an OpenTTD identifier, NOT the WebSocket endpoint.
 * Each identifier must map to an approved gateway route. No DNS lookup is
 * performed in the browser: Emscripten uses synthetic socket addresses.
 */
window.OPENTTD_MULTIPLAYER = {
  servers: [
    { name: 'Hosted OpenTTD 15.3', address: 'game.local:3979', websocket: 'wss://YOUR-GATEWAY-DOMAIN.invalid/game/main' }
  ]
};
