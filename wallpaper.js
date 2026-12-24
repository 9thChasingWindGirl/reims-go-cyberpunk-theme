// CyberPunk Theme — custom wallpaper renderer (Reims-Go UI SDK, uiApi 2.x).
// Runs inside the L1 theme sandbox (`ui:script` permission). The L4
// `settings.plugin` panel picks an image via `file.pick` and sends it here;
// this script stores it in IndexedDB and renders it centered and stretched to
// follow the resizable host window. No positioning, zoom, or animations.

(function () {
  'use strict';

  var DB_NAME = 'cp-theme-wallpaper-v1';
  var DB_VERSION = 1;
  var STORE = 'wallpapers';
  var CUSTOM_KEY = 'custom';
  var MAX_BYTES = 8 * 1024 * 1024;

  var disposed = false;
  var objectURL = '';
  var db = null;
  var styleTag = null;
  var currentWallpaperName = '';

  function installStyles() {
    if (document.getElementById('cp-wallpaper-style')) {
      styleTag = document.getElementById('cp-wallpaper-style');
      return;
    }
    styleTag = document.createElement('style');
    styleTag.id = 'cp-wallpaper-style';
    styleTag.textContent = [
      '.cp-wallpaper-stage{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;pointer-events:none;}',
      '.cp-wallpaper-img{width:100%;height:100%;object-fit:fill;display:block;pointer-events:none;}',
    ].join('\n');
    document.head.appendChild(styleTag);
  }

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, String(attrs[k])); });
    }
    return node;
  }

  function openDB() {
    return new Promise(function (resolve, reject) {
      if (db) { resolve(db); return; }
      if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
      var req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function () {
        var d = req.result;
        if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE);
      };
      req.onsuccess = function () { db = req.result; resolve(db); };
      req.onerror = function () { reject(req.error || new Error('IndexedDB open failed')); };
    });
  }

  function dbGet() {
    return openDB().then(function (d) {
      return new Promise(function (resolve, reject) {
        var tx = d.transaction(STORE, 'readonly');
        var req = tx.objectStore(STORE).get(CUSTOM_KEY);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error); };
      });
    });
  }

  function dbPut(blob, name) {
    return openDB().then(function (d) {
      return new Promise(function (resolve, reject) {
        var tx = d.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put({ blob: blob, name: name }, CUSTOM_KEY);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
        tx.onabort = function () { reject(tx.error || new Error('IndexedDB write aborted')); };
      });
    });
  }

  function dbDelete() {
    return openDB().then(function (d) {
      return new Promise(function (resolve, reject) {
        var tx = d.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).delete(CUSTOM_KEY);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  // --- Wallpaper stage in layer.background (pointer-events:none, z-index:-1) ---
  var stage = el('div', 'cp-wallpaper-stage');
  var img = el('img', 'cp-wallpaper-img', { alt: '', 'aria-hidden': 'true' });
  img.draggable = false;
  stage.appendChild(img);
  sdk.mountLayer('layer.background', stage);

  function releaseImage() {
    if (objectURL) {
      URL.revokeObjectURL(objectURL);
      objectURL = '';
    }
    img.removeAttribute('src');
  }

  function showBlob(blob) {
    releaseImage();
    objectURL = URL.createObjectURL(blob);
    img.src = objectURL;
    document.documentElement.setAttribute('data-cp-custom-bg', '1');
    document.documentElement.style.setProperty('--surface-canvas', 'transparent');
  }

  function clearImage() {
    releaseImage();
    document.documentElement.removeAttribute('data-cp-custom-bg');
    document.documentElement.style.removeProperty('--surface-canvas');
  }

  function broadcastState() {
    var state = { type: 'cp-wallpaper-state', name: currentWallpaperName };
    Array.prototype.forEach.call(document.querySelectorAll('iframe'), function (f) {
      try { if (f.contentWindow) f.contentWindow.postMessage(state, '*'); } catch (e) {}
    });
  }

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.type !== 'cp-wallpaper-cmd') return;
    if (d.cmd === 'hello') { broadcastState(); return; }
    if (d.cmd === 'import' && d.blob) {
      if (!/^image\//.test(d.blob.type || '') || d.blob.size > MAX_BYTES) return;
      dbPut(d.blob, d.name || 'wallpaper').then(function () {
        currentWallpaperName = d.name || 'wallpaper';
        showBlob(d.blob);
        broadcastState();
      });
    } else if (d.cmd === 'reset') {
      dbDelete().then(function () {
        clearImage();
        currentWallpaperName = '';
        broadcastState();
      });
    }
  });

  sdk.onDispose(function () {
    disposed = true;
    clearImage();
    if (styleTag) styleTag.remove();
    if (db) { try { db.close(); } catch (e) {} db = null; }
  });

  installStyles();
  dbGet().then(function (rec) {
    if (disposed) return;
    if (rec && rec.blob) {
      currentWallpaperName = rec.name || '';
      showBlob(rec.blob);
    } else clearImage();
    broadcastState();
  }).catch(function () {
    if (!disposed) clearImage();
  });
})();
