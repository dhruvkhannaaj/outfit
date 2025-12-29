import { openDB } from 'idb';

const DB_NAME = 'getting-ready-db';
const STORE_NAME = 'wardrobe';

export async function initDB() {
    return openDB(DB_NAME, 1, {
        upgrade(db) {
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            }
        },
    });
}

export async function saveCloth(file) {
    const db = await initDB();
    const reader = new FileReader();

    return new Promise((resolve, reject) => {
        reader.onload = async () => {
            try {
                const id = await db.add(STORE_NAME, {
                    item: reader.result, // Base64 string
                    timestamp: Date.now(),
                    type: file.type
                });
                resolve({ id, item: reader.result });
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

export async function getClothes() {
    const db = await initDB();
    return db.getAll(STORE_NAME);
}

export async function deleteCloth(id) {
    const db = await initDB();
    return db.delete(STORE_NAME, id);
}
