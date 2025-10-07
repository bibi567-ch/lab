/*
 IndexedDB helper for CampusConnect (offline-first)
 - stores: users, faculties, events, groups, forum, media, sync_queue
 - includes a simple migration from legacy localStorage keys
*/
await ccdb.put('store', objeto)
await ccdb.getAll('store')
await ccdb.delete('store', id)

export class CampusConnectDB {
  constructor() {
    this.dbName = 'CampusConnectDB';
    this.version = 4;
    this.db = null;
  }

  init() {
    return new Promise((resolve, reject) => {
      const rq = indexedDB.open(this.dbName, this.version);
      rq.onerror = (e) => reject(e.target.error);
      rq.onsuccess = (e) => { this.db = e.target.result; resolve(this.db); };
      rq.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('users')) {
          const s = db.createObjectStore('users', { keyPath: 'email' });
          s.createIndex('faculty', 'faculty', { unique:false });
        }
        if (!db.objectStoreNames.contains('faculties')) {
          db.createObjectStore('faculties', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('events')) {
          const s = db.createObjectStore('events', { keyPath: 'id' });
          s.createIndex('faculty', 'faculty', { unique:false });
          s.createIndex('date', 'date', { unique:false });
        }
        if (!db.objectStoreNames.contains('groups')) {
          const s = db.createObjectStore('groups', { keyPath: 'id' });
          s.createIndex('faculty', 'faculty', { unique:false });
        }
        if (!db.objectStoreNames.contains('forum')) {
          const s = db.createObjectStore('forum', { keyPath: 'id' });
          s.createIndex('faculty', 'faculty', { unique:false });
        }
        if (!db.objectStoreNames.contains('media')) {
          db.createObjectStore('media', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('sync_queue')) {
          db.createObjectStore('sync_queue', { keyPath: 'qid', autoIncrement: true });
        }
      };
    }).then(() => this._migrateLocalStorage());
  }

  _tx(storeName, mode='readonly') {
    const tx = this.db.transaction([storeName], mode);
    return tx.objectStore(storeName);
  }

  add(store, obj) {
    return new Promise((resolve, reject) => {
      const s = this._tx(store, 'readwrite');
      const rq = s.add(obj);
      rq.onsuccess = () => resolve(rq.result);
      rq.onerror = () => reject(rq.error);
    });
  }

  put(store, obj) {
    return new Promise((resolve,reject) => {
      const s = this._tx(store,'readwrite');
      const rq = s.put(obj);
      rq.onsuccess = () => resolve(rq.result);
      rq.onerror = () => reject(rq.error);
    });
  }

  get(store, key) {
    return new Promise((resolve,reject)=>{
      const s = this._tx(store,'readonly');
      const rq = s.get(key);
      rq.onsuccess = () => resolve(rq.result);
      rq.onerror = () => reject(rq.error);
    });
  }

  getAll(store) {
    return new Promise((resolve,reject) => {
      const s = this._tx(store,'readonly');
      const rq = s.getAll();
      rq.onsuccess = () => resolve(rq.result);
      rq.onerror = () => reject(rq.error);
    });
  }

  delete(store, key) {
    return new Promise((resolve,reject)=>{
      const s = this._tx(store,'readwrite');
      const rq = s.delete(key);
      rq.onsuccess = () => resolve(true);
      rq.onerror = () => reject(rq.error);
    });
  }

  async enqueueSync(op) {
    const s = this._tx('sync_queue','readwrite');
    s.add({ op, ts: new Date().toISOString() });
  }

  async _migrateLocalStorage() {
    try {
      const legacyMappings = {
        'eventos': 'events',
        'grupos': 'groups',
        'foroPreguntas': 'forum',
        'usuarios': 'users',
        'facultades': 'faculties'
      };
      for (const [oldKey, store] of Object.entries(legacyMappings)) {
        const raw = localStorage.getItem(oldKey);
        if (raw) {
          let data;
          try { data = JSON.parse(raw); } catch(e) { continue; }
          if (Array.isArray(data)) {
            for (const item of data) {
              if (!item.id) item.id = 'm_' + Date.now() + Math.floor(Math.random()*1000);
              await this.put(store, item);
            }
          } else if (typeof data === 'object') {
            for (const k in data) {
              const v = data[k];
              await this.put(store, v);
            }
          }
          console.log('Migrated', oldKey, '->', store);
        }
      }
    } catch (err) {
      console.warn('Migration error', err);
    }
  }
}
