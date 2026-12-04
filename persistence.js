/* One owner for player storage. Loaded before the Emscripten game. */
(function () {
  'use strict';
  let ready;
  let tail = Promise.resolve();
  const root = '/home/web_user/.openttd';
  const legacy = '/idb' + root;
  function report(error) {
    console.error('OpenTTD player storage:', error);
    const status = window.openttdMultiplayer && window.openttdMultiplayer.status;
    if (status) status('Player storage failed. Keep this tab open and allow site storage before leaving.');
  }
  window.openttdInitStorage = function (FS, IDBFS) {
    if (ready) return ready;
    const sync = populate => new Promise((resolve, reject) => {
      FS.syncfs(populate, error => error ? reject(error) : resolve());
    });
    const exists = p => { try { FS.stat(p); return true; } catch (_) { return false; } };
    function migrate(src, dst) {
      if (!exists(src)) return;
      FS.mkdirTree(dst);
      for (const name of FS.readdir(src)) {
        if (name === '.' || name === '..') continue;
        const from = src + '/' + name, to = dst + '/' + name;
        if (FS.isDir(FS.stat(from).mode)) migrate(from, to);
        else if (!exists(to)) FS.writeFile(to, FS.readFile(from));
      }
    }
    ready = (async function () {
      FS.mkdirTree(root);
      FS.mkdirTree('/idb');
      FS.mount(IDBFS, {}, root);
      FS.mount(IDBFS, {}, '/idb');
      await sync(true);
      // The live mount wins if both old stores have a copy. Never overwrite a
      // saved identity with an older mirror, or wipe saves during an update.
      migrate(legacy, root);
      await sync(false);
      window.openttdPersist = function () {
        const next = tail.catch(() => {}).then(() => sync(false));
        tail = next;
        next.catch(report);
        return next;
      };
      function flush() { window.openttdPersist().catch(() => {}); }
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flush();
      });
      window.addEventListener('pagehide', flush);
      setInterval(flush, 10000);
    })();
    ready.catch(report);
    return ready;
  };
})();
