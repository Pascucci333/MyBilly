import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { GENRES, PUBLISHERS } from '../utils/genrePublisherData';
import type { CatalogItem } from '../types';

const GENRES_COLLECTION = 'genres';
const PUBLISHERS_COLLECTION = 'publishers';

/** Legge tutte le voci di una collezione catalogo; al primo avvio la popola con l'elenco predefinito */
async function getItems(collectionName: string, seed: readonly string[]): Promise<CatalogItem[]> {
  const colRef = collection(db, collectionName);
  const snapshot = await getDocs(query(colRef, orderBy('name')));

  if (snapshot.empty && seed.length > 0) {
    const batch = writeBatch(db);
    seed.forEach((name) => {
      batch.set(doc(colRef), { name });
    });
    await batch.commit();
    const seeded = await getDocs(query(colRef, orderBy('name')));
    return seeded.docs.map((d) => ({ id: d.id, name: d.data().name as string }));
  }

  return snapshot.docs.map((d) => ({ id: d.id, name: d.data().name as string }));
}

async function addItem(collectionName: string, name: string): Promise<string> {
  const docRef = await addDoc(collection(db, collectionName), { name: name.trim() });
  return docRef.id;
}

async function updateItem(collectionName: string, id: string, name: string): Promise<void> {
  await updateDoc(doc(db, collectionName, id), { name: name.trim() });
}

async function deleteItem(collectionName: string, id: string): Promise<void> {
  await deleteDoc(doc(db, collectionName, id));
}

export const getGenres = () => getItems(GENRES_COLLECTION, GENRES);
export const addGenre = (name: string) => addItem(GENRES_COLLECTION, name);
export const updateGenre = (id: string, name: string) => updateItem(GENRES_COLLECTION, id, name);
export const deleteGenre = (id: string) => deleteItem(GENRES_COLLECTION, id);

export const getPublishers = () => getItems(PUBLISHERS_COLLECTION, PUBLISHERS);
export const addPublisher = (name: string) => addItem(PUBLISHERS_COLLECTION, name);
export const updatePublisher = (id: string, name: string) => updateItem(PUBLISHERS_COLLECTION, id, name);
export const deletePublisher = (id: string) => deleteItem(PUBLISHERS_COLLECTION, id);
