import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../firebase';

export const COLLECTIONS = {
  WEB_PROJECTS: 'webProjects',
  GRAPHICS_WORKS: 'graphicsWorks',
  INQUIRIES: 'inquiries',
};

/**
 * Fetch all web development projects from Cloud Firestore ordered by sortOrder.
 */
export async function fetchWebProjects() {
  const q = query(collection(db, COLLECTIONS.WEB_PROJECTS), orderBy('sortOrder', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Fetch all graphic design artworks from Cloud Firestore ordered by sortOrder.
 */
export async function fetchGraphicsWorks() {
  const q = query(collection(db, COLLECTIONS.GRAPHICS_WORKS), orderBy('sortOrder', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Save a new visitor contact inquiry straight to Cloud Firestore (no Express backend).
 */
export async function submitInquiry({ name, email, track, message }) {
  const payload = {
    name: name.trim(),
    email: email.trim(),
    track: track || 'General',
    message: message.trim(),
    status: 'new',
    createdAt: serverTimestamp(),
  };
  const ref = await addDoc(collection(db, COLLECTIONS.INQUIRIES), payload);
  return { id: ref.id, ...payload };
}

/**
 * Fetch all visitor inquiries (used in Firebase Studio dashboard).
 */
export async function fetchInquiries() {
  const q = query(collection(db, COLLECTIONS.INQUIRIES), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Create or update a Web Development project document in Firestore.
 */
export async function upsertWebProject(slug, data) {
  const ref = doc(db, COLLECTIONS.WEB_PROJECTS, slug);
  await setDoc(
    ref,
    {
      ...data,
      slug,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return { id: slug, ...data };
}

/**
 * Delete a Web Development project document in Firestore.
 */
export async function deleteWebProject(slug) {
  await deleteDoc(doc(db, COLLECTIONS.WEB_PROJECTS, slug));
}

/**
 * Create or update a Graphics Work document in Firestore.
 */
export async function upsertGraphicsWork(slug, data) {
  const ref = doc(db, COLLECTIONS.GRAPHICS_WORKS, slug);
  await setDoc(
    ref,
    {
      ...data,
      slug,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return { id: slug, ...data };
}

/**
 * Delete a Graphics Work document in Firestore.
 */
export async function deleteGraphicsWork(slug) {
  await deleteDoc(doc(db, COLLECTIONS.GRAPHICS_WORKS, slug));
}

/**
 * Mark an inquiry as read/archived in Firestore.
 */
export async function updateInquiryStatus(id, status) {
  await updateDoc(doc(db, COLLECTIONS.INQUIRIES, id), { status });
}
