import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  deleteField,
  query,
  orderBy,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { BookclubEntry, BookclubMemberVote } from '../types';

const COLLECTION = 'bookclub';

function stripUndefined<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined)
  ) as Partial<T>;
}

export async function getBookclubEntries(): Promise<BookclubEntry[]> {
  const q = query(collection(db, COLLECTION), orderBy('addedAt', 'desc'));
  const snapshot = await getDocs(q);
  const entries = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as BookclubEntry);
  const legacyEntries = entries.filter((entry) => entry.ratingSchemaVersion !== 2);

  if (legacyEntries.length > 0) {
    const batch = writeBatch(db);

    legacyEntries.forEach((entry) => {
      batch.update(doc(db, COLLECTION, entry.id), {
        memberVotes: entry.memberVotes.map((vote) => ({
          ...stripUndefined(vote),
          ratings: {
            ...(vote.ratings ?? {}),
            scrittura: vote.ratings?.scrittura ?? 3,
          },
        })),
        ratingSchemaVersion: 2,
        updatedAt: serverTimestamp(),
      });
    });

    await batch.commit();
  }

  return entries.map((entry) => (
    entry.ratingSchemaVersion === 2
      ? entry
      : {
          ...entry,
          memberVotes: entry.memberVotes.map((vote) => ({
            ...vote,
            ratings: {
              ...(vote.ratings ?? {}),
              scrittura: vote.ratings?.scrittura ?? 3,
            },
          })),
          ratingSchemaVersion: 2,
        }
  ));
}

export async function addBookclubEntry(
  entry: Omit<BookclubEntry, 'id' | 'addedAt' | 'updatedAt'>
): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION), {
    ...stripUndefined(entry),
    ratingSchemaVersion: 2,
    addedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateBookclubEntry(
  id: string,
  data: Partial<BookclubEntry>
): Promise<void> {
  const docRef = doc(db, COLLECTION, id);
  // Convert undefined values to deleteField() so Firestore removes the field
  const payload: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    payload[key] = value === undefined ? deleteField() : value;
  }
  await updateDoc(docRef, {
    ...payload,
    updatedAt: serverTimestamp(),
  });
}

export async function updateMemberVote(
  entryId: string,
  currentVotes: BookclubMemberVote[],
  vote: BookclubMemberVote
): Promise<void> {
  const cleanVote = stripUndefined(vote) as BookclubMemberVote;
  const idx = currentVotes.findIndex((v) => v.userId === vote.userId);
  const updated = [...currentVotes].map((v) => stripUndefined(v) as BookclubMemberVote);
  if (idx >= 0) {
    updated[idx] = cleanVote;
  } else {
    updated.push(cleanVote);
  }
  await updateBookclubEntry(entryId, { memberVotes: updated });
}

export async function deleteBookclubEntry(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}
