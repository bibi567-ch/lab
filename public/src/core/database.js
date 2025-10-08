class CampusConnectDB {
  constructor() {
    this.dbName = 'CampusConnectDB';
    this.version = 4; // Incrementado para forzar upgrade
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, this.version);
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        this.db = req.result;
        resolve(this.db);
      };
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        // Limpiar y recrear si es necesario
        if (e.oldVersion < 1) {
          const users = db.createObjectStore('users', { keyPath: 'email' });
          users.createIndex('facultad', 'facultad', { unique: false });
          const eventos = db.createObjectStore('eventos', { keyPath: 'id' });
          eventos.createIndex('facultad', 'facultad', { unique: false });
          const grupos = db.createObjectStore('grupos', { keyPath: 'id' });
          grupos.createIndex('facultad', 'facultad', { unique: false });
          const foro = db.createObjectStore('foro', { keyPath: 'id' });
          foro.createIndex('facultad', 'facultad', { unique: false });
        }
        // Puedes agregar más versiones aquí si necesitas migrar
      };
    });
  }

  async add(storeName, data) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.add(data);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async getAllByFacultad(storeName, facultad) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readonly');
      const index = tx.objectStore(storeName).index('facultad');
      const req = index.getAll(facultad);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async getAll(storeName) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async clearAll(storeName) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([storeName], 'readwrite');
      const req = tx.objectStore(storeName).clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }
}

const db = new CampusConnectDB();