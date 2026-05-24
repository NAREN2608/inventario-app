import api from './api';

const DB_NAME = 'inventario-pro-pwa';
const DB_VERSION = 1;
const CACHE_STORE = 'cache';
const SALES_STORE = 'offlineSales';

function isBrowser() {
  return typeof window !== 'undefined' && 'indexedDB' in window;
}

function openDb() {
  if (!isBrowser()) return Promise.reject(new Error('IndexedDB no disponible'));

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(CACHE_STORE)) {
        db.createObjectStore(CACHE_STORE, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(SALES_STORE)) {
        db.createObjectStore(SALES_STORE, { keyPath: 'clientRequestId' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withStore(storeName, mode, callback) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const result = callback(store);

    tx.oncomplete = () => {
      db.close();
      resolve(result);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export function buildClientRequestId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export async function setCache(key, value) {
  if (!isBrowser()) return;
  await withStore(CACHE_STORE, 'readwrite', (store) => {
    store.put({ key, value, updatedAt: new Date().toISOString() });
  });
}

export async function getCache(key, fallback = []) {
  if (!isBrowser()) return fallback;
  const db = await openDb();
  return new Promise((resolve) => {
    const tx = db.transaction(CACHE_STORE, 'readonly');
    const store = tx.objectStore(CACHE_STORE);
    const request = store.get(key);
    request.onsuccess = () => resolve(request.result?.value ?? fallback);
    request.onerror = () => resolve(fallback);
    tx.oncomplete = () => db.close();
    tx.onerror = () => db.close();
  });
}

export async function addOfflineSale(payload) {
  const sale = {
    ...payload,
    clientRequestId: payload.clientRequestId || buildClientRequestId(),
    queuedAt: new Date().toISOString(),
  };

  await withStore(SALES_STORE, 'readwrite', (store) => {
    store.put(sale);
  });

  return sale;
}

export async function getOfflineSales() {
  if (!isBrowser()) return [];
  const db = await openDb();
  return new Promise((resolve) => {
    const tx = db.transaction(SALES_STORE, 'readonly');
    const store = tx.objectStore(SALES_STORE);
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result ?? []);
    request.onerror = () => resolve([]);
    tx.oncomplete = () => db.close();
    tx.onerror = () => db.close();
  });
}

export async function removeOfflineSale(clientRequestId) {
  await withStore(SALES_STORE, 'readwrite', (store) => {
    store.delete(clientRequestId);
  });
}

export async function pendingSalesCount() {
  if (!isBrowser()) return 0;
  const db = await openDb();
  return new Promise((resolve) => {
    const tx = db.transaction(SALES_STORE, 'readonly');
    const store = tx.objectStore(SALES_STORE);
    const request = store.count();
    request.onsuccess = () => resolve(request.result ?? 0);
    request.onerror = () => resolve(0);
    tx.oncomplete = () => db.close();
    tx.onerror = () => db.close();
  });
}

export async function syncOfflineSales() {
  if (!isBrowser() || !navigator.onLine) return { synced: 0, failed: 0 };

  const sales = await getOfflineSales();
  let synced = 0;
  let failed = 0;

  for (const sale of sales) {
    try {
      const { queuedAt, ...payload } = sale;
      await api.post('/api/ventas', payload);
      await removeOfflineSale(sale.clientRequestId);
      synced += 1;
    } catch (err) {
      failed += 1;
    }
  }

  return { synced, failed };
}
