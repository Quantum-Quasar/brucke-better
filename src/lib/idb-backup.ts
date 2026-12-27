import { STORAGE_KEY } from "./storage-keys";
import { compareProgressReset } from "./store/progress-state";

const STORE = "snapshots";
const REVISION = `${STORAGE_KEY}:revision`;
type Revision = { savedAt: number; progressResetAt: number; progressResetActor: string };
let connection: Promise<IDBDatabase | null> | undefined;

// A blocked upgrade or a privacy-mode SecurityError must not stall hydration.
function openDatabase(): Promise<IDBDatabase | null> | null {
  if (connection) return connection;
  if (typeof window === "undefined" || typeof Promise.withResolvers !== "function") return null;
  let request: IDBOpenDBRequest;
  try {
    if (!window.indexedDB) return null;
    request = window.indexedDB.open("brucke-progress", 1);
  } catch {
    return null;
  }
  const { promise, resolve } = Promise.withResolvers<IDBDatabase | null>();
  let blocked = false;
  request.onupgradeneeded = () => request.result.createObjectStore(STORE);
  request.onblocked = request.onerror = () => {
    blocked = true;
    connection = undefined;
    resolve(null);
  };
  request.onsuccess = () => {
    const db = request.result;
    if (blocked) {
      db.close();
      return;
    }
    db.onversionchange = db.onclose = () => {
      connection = undefined;
      db.close();
    };
    resolve(db);
  };
  connection = promise;
  return promise;
}

export function loadIdbStateSnapshot(): Promise<string | null> | null {
  const database = openDatabase();
  if (!database) return null;
  return database.then((db) => {
    if (!db) return null;
    const { promise, resolve } = Promise.withResolvers<string | null>();
    const request = db.transaction(STORE).objectStore(STORE).get(STORAGE_KEY);
    request.onsuccess = () => resolve(typeof request.result === "string" ? request.result : null);
    request.onerror = () => resolve(null);
    return promise;
  }).catch(() => null);
}

export async function saveIdbStateSnapshot(payload: string, revision: Revision): Promise<boolean> {
  const db = await openDatabase();
  if (!db) return false;
  const { promise, resolve } = Promise.withResolvers<boolean>();
  try {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    let written = false;
    tx.oncomplete = () => resolve(written);
    tx.onabort = () => resolve(false);
    // Serialize the check and both puts in one transaction. A late write from
    // another tab must not overwrite a reset, even if its clock runs ahead.
    const read = store.get(REVISION);
    read.onsuccess = () => {
      const previous: Revision | undefined = read.result;
      if (previous) {
        const order = compareProgressReset(revision, previous);
        if (order < 0 || (order === 0 && revision.savedAt < previous.savedAt)) return;
      }
      store.put(payload, STORAGE_KEY);
      store.put(revision, REVISION);
      written = true;
    };
  } catch {
    return false;
  }
  return promise;
}
