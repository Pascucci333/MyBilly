import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { WishlistBook } from '../types';

function getCollectionPath(userId: string) {
  return `wishlists/${userId}/books`;
}

export async function getWishlistBooks(userId: string): Promise<WishlistBook[]> {
  const q = query(
    collection(db, getCollectionPath(userId)),
    orderBy('addedAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as WishlistBook);
}

function stripUndefined<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined)
  ) as Partial<T>;
}

export async function addWishlistBook(
  userId: string,
  book: Omit<WishlistBook, 'id' | 'addedAt' | 'updatedAt'>
): Promise<string> {
  const docRef = await addDoc(collection(db, getCollectionPath(userId)), {
    ...stripUndefined(book),
    addedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateWishlistBook(
  userId: string,
  bookId: string,
  data: Partial<WishlistBook>
): Promise<void> {
  const docRef = doc(db, getCollectionPath(userId), bookId);
  await updateDoc(docRef, {
    ...stripUndefined(data),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteWishlistBook(userId: string, bookId: string): Promise<void> {
  await deleteDoc(doc(db, getCollectionPath(userId), bookId));
}
