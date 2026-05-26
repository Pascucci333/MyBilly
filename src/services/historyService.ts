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
import type { ReadingEntry } from '../types';

function getCollectionPath(userId: string) {
  return `readingHistory/${userId}/entries`;
}

export async function getReadingEntries(userId: string): Promise<ReadingEntry[]> {
  const q = query(
    collection(db, getCollectionPath(userId)),
    orderBy('updatedAt', 'desc')
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as ReadingEntry);
}

function stripUndefined<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined)
  ) as Partial<T>;
}

export async function addReadingEntry(
  userId: string,
  entry: Omit<ReadingEntry, 'id' | 'updatedAt'>
): Promise<string> {
  const docRef = await addDoc(collection(db, getCollectionPath(userId)), {
    ...stripUndefined(entry),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateReadingEntry(
  userId: string,
  entryId: string,
  data: Partial<ReadingEntry>
): Promise<void> {
  const docRef = doc(db, getCollectionPath(userId), entryId);
  await updateDoc(docRef, {
    ...stripUndefined(data),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteReadingEntry(userId: string, entryId: string): Promise<void> {
  await deleteDoc(doc(db, getCollectionPath(userId), entryId));
}
