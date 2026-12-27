// Cartes gardées sur l'ordinateur, dans la mémoire du navigateur (IndexedDB) : rien n'est envoyé nulle part.
export interface Fiche { id: string; nom: string; date: number; texte: string }
let base: Promise<IDBDatabase> | null = null;
const ouvre = () => base ??= new Promise((ok, ko) => { const r = indexedDB.open('nimbes.editeur', 1); r.onupgradeneeded = () => r.result.createObjectStore('cartes', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
const geste = async <T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) => { const b = await ouvre(); return new Promise<T>((ok, ko) => { const t = b.transaction('cartes', mode), r = f(t.objectStore('cartes')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => ko(t.error); }); };
export const toutes = () => geste<Fiche[]>('readonly', s => s.getAll());
export const range = (f: Fiche) => geste('readwrite', s => s.put(f));
export const retire = (id: string) => geste('readwrite', s => s.delete(id));
