import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
<<<<<<< HEAD
=======
  where,
>>>>>>> master
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { Book } from '../types';

const COLLECTION = 'library';

<<<<<<< HEAD
export async function getBooks(): Promise<Book[]> {
  const q = query(collection(db, COLLECTION), orderBy('addedAt', 'desc'));
=======
/** Giulia e Alessio condividono la libreria: vedono tutti i libri. Gli altri vedono solo i propri. */
const SHARED_LIBRARY_USERS = ['giulia', 'alessio'];

export async function getBooks(userId?: string): Promise<Book[]> {
  let q;
  if (userId && SHARED_LIBRARY_USERS.includes(userId)) {
    // Giulia/Alessio: vedono solo i libri della libreria condivisa (tra loro due)
    q = query(collection(db, COLLECTION), where('addedBy', 'in', SHARED_LIBRARY_USERS), orderBy('addedAt', 'desc'));
  } else if (userId) {
    // Utenti personali: vedono solo i propri libri
    q = query(collection(db, COLLECTION), where('addedBy', '==', userId), orderBy('addedAt', 'desc'));
  } else {
    // Fallback senza userId
    q = query(collection(db, COLLECTION), orderBy('addedAt', 'desc'));
  }
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Book);
}

/** Recupera solo i libri della libreria condivisa (Giulia + Alessio) — usata dal Bookclub */
export async function getSharedLibraryBooks(): Promise<Book[]> {
  const q = query(
    collection(db, COLLECTION),
    where('addedBy', 'in', SHARED_LIBRARY_USERS),
    orderBy('addedAt', 'desc')
  );
>>>>>>> master
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Book);
}

export async function getBook(id: string): Promise<Book | null> {
  const docRef = doc(db, COLLECTION, id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() } as Book;
}

/** Rimuove ricorsivamente i campi undefined — Firestore non li supporta */
function stripUndefined<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined)
  ) as Partial<T>;
}

export async function addBook(book: Omit<Book, 'id' | 'addedAt' | 'updatedAt'>): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION), {
    ...stripUndefined(book),
    addedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateBook(id: string, data: Partial<Book>): Promise<void> {
  const docRef = doc(db, COLLECTION, id);
  await updateDoc(docRef, {
    ...stripUndefined(data),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteBook(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}
