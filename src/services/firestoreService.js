import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../firebase';

export const COLLECTIONS = {
  SITE_CONFIG: 'siteConfig',
  WEB_PROJECTS: 'webProjects',
  GRAPHICS_WORKS: 'graphicsWorks',
  INQUIRIES: 'inquiries',
};

/**
 * Fetch Sabih's editable personal info profile from Firestore (siteConfig/profile).
 */
export async function fetchSiteProfile() {
  const snap = await getDoc(doc(db, COLLECTIONS.SITE_CONFIG, 'profile'));
  return snap.exists() ? snap.data() : null;
}

/**
 * Save Sabih's personal info updates straight to Cloud Firestore (no Express).
 */
export async function saveSiteProfile(profileData) {
  const ref = doc(db, COLLECTIONS.SITE_CONFIG, 'profile');
  await setDoc(
    ref,
    {
      ...profileData,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return profileData;
}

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
 * Fetch all visitor inquiries (used in Admin Panel).
 */
export async function fetchInquiries() {
  const q = query(collection(db, COLLECTIONS.INQUIRIES), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Mark an inquiry as reviewed/new in Firestore.
 */
export async function updateInquiryStatus(id, status) {
  await updateDoc(doc(db, COLLECTIONS.INQUIRIES, id), { status });
}
