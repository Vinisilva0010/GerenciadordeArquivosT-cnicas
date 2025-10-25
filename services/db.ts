
import { TechnicalSpecification } from '../types';

// Constants for database configuration
const DB_NAME = 'ZanvexisSpecDB';
const DB_VERSION = 1;
const STORE_NAME = 'specifications';

// Class to manage all IndexedDB interactions
class IndexedDBManager {
  private db: IDBDatabase | null = null;

  constructor() {
    this.initDB();
  }

  // Initializes the database connection and creates the object store if needed
  private async initDB(): Promise<IDBDatabase> {
    if (this.db) {
      return this.db;
    }

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        console.error('IndexedDB error:', request.error);
        reject(new Error('Failed to open IndexedDB.'));
      };

      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      // This event only runs on first load or when DB_VERSION changes
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          // Create the object store with an auto-incrementing key
          db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
        }
      };
    });
  }
  
  // Ensures the database is initialized before performing an operation
  private async getDB(): Promise<IDBDatabase> {
    if (!this.db) {
        return this.initDB();
    }
    return this.db;
  }

  // Adds a new specification to the database
  public async addSpec(spec: Omit<TechnicalSpecification, 'id'>): Promise<number> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.add(spec);

      request.onsuccess = () => resolve(request.result as number);
      request.onerror = () => reject(new Error('Could not add the specification.'));
    });
  }

  // Retrieves all specifications from the database
  public async getAllSpecs(): Promise<TechnicalSpecification[]> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result as TechnicalSpecification[]);
      request.onerror = () => reject(new Error('Could not retrieve specifications.'));
    });
  }
  
  // Updates an existing specification in the database
  public async updateSpec(spec: TechnicalSpecification): Promise<void> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(spec);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(new Error('Could not update the specification.'));
    });
  }

  // Deletes a specification from the database by its ID
  public async deleteSpec(id: number): Promise<void> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(new Error('Could not delete the specification.'));
    });
  }
}

// Export a singleton instance of the manager
export const db = new IndexedDBManager();
