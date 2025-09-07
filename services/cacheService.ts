import type { LibraryEntry } from '../types';

const DB_NAME = 'CropVizDB';
const DB_VERSION = 1;
const STORE_NAME = 'visualizations';

let db: IDBDatabase;

const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (db) return resolve(db);

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error('IndexedDB error:', request.error);
      reject('Error opening database.');
    };

    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'key' });
      }
    };
  });
};

export const saveVisualizationSet = async (entry: Omit<LibraryEntry, 'key' | 'timestamp'>): Promise<void> => {
  const db = await initDB();
  const transaction = db.transaction(STORE_NAME, 'readwrite');
  const store = transaction.objectStore(STORE_NAME);
  
  const newEntry: LibraryEntry = {
    ...entry,
    key: `viz-${Date.now()}`,
    timestamp: Date.now(),
  };

  const request = store.add(newEntry);

  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve();
    request.onerror = () => {
      console.error('Error saving visualization set:', request.error);
      reject('Could not save visualization.');
    };
  });
};

export const getAllVisualizationSets = async (): Promise<LibraryEntry[]> => {
  const db = await initDB();
  const transaction = db.transaction(STORE_NAME, 'readonly');
  const store = transaction.objectStore(STORE_NAME);
  const request = store.getAll();

  return new Promise((resolve, reject) => {
    request.onsuccess = () => {
      resolve(request.result.sort((a, b) => b.timestamp - a.timestamp));
    };
    request.onerror = () => {
      console.error('Error getting all visualization sets:', request.error);
      reject('Could not retrieve library.');
    };
  });
};

export const getVisualizationSet = async (key: string): Promise<LibraryEntry | undefined> => {
    const db = await initDB();
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(key);

    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            resolve(request.result);
        };
        request.onerror = () => {
            console.error('Error getting visualization set:', request.error);
            reject('Could not retrieve item from library.');
        };
    });
};
