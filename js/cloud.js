// HangulNote — Google Sign-In & Cross-Device Cloud Sync via Firebase (Auth + Firestore)

import { store } from './store.js';

let fbApp = null;
let fbAuth = null;
let fbDb = null;
let currentUser = null;
let authListeners = new Set();
let syncDebounce = null;
let initializedConfigStr = '';

export function getCloudUser() {
  return currentUser;
}

export function onCloudAuthChange(fn) {
  authListeners.add(fn);
  return () => authListeners.delete(fn);
}

function notifyAuth() {
  authListeners.forEach((fn) => fn(currentUser));
}

export function hasFirebaseConfig() {
  const cfg = store.state.settings.firebaseConfig;
  return Boolean(cfg && cfg.apiKey && cfg.authDomain && cfg.projectId);
}

export async function initCloudSync() {
  if (!hasFirebaseConfig()) return false;
  const cfg = store.state.settings.firebaseConfig;
  const cfgStr = JSON.stringify(cfg);
  if (fbApp && initializedConfigStr === cfgStr) return true;

  try {
    const [{ initializeApp }, { getAuth, onAuthStateChanged }, { getFirestore, doc, getDoc, setDoc }] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js')
    ]);

    fbApp = initializeApp(cfg, 'hangulnote-' + Date.now());
    fbAuth = getAuth(fbApp);
    fbDb = getFirestore(fbApp);
    initializedConfigStr = cfgStr;

    onAuthStateChanged(fbAuth, async (user) => {
      currentUser = user
        ? { uid: user.uid, displayName: user.displayName || 'Người học', email: user.email || '', photoURL: user.photoURL || '' }
        : null;
      notifyAuth();

      if (user) {
        await pullFromCloud(doc, getDoc);
      }
    });

    // Auto-push local changes when signed in
    store.subscribe(() => {
      if (!currentUser || !fbDb) return;
      clearTimeout(syncDebounce);
      syncDebounce = setTimeout(() => {
        pushToCloud(doc, setDoc).catch((e) => console.warn('Cloud push skipped:', e));
      }, 1500);
    });

    return true;
  } catch (err) {
    console.warn('Firebase init error:', err);
    return false;
  }
}

async function pullFromCloud(docFn, getDocFn) {
  if (!currentUser || !fbDb) return;
  try {
    const ref = docFn(fbDb, 'hangulnote_users', currentUser.uid);
    const snap = await getDocFn(ref);
    if (snap.exists()) {
      const data = snap.data();
      if (data && data.stateJson) {
        const cloudUpdated = data.updatedAt || 0;
        const localUpdated = store.state.updatedAt || 0;
        if (cloudUpdated > localUpdated) {
          store.importJSON(data.stateJson, true);
        }
      }
    }
  } catch (err) {
    console.warn('Cloud pull error:', err);
  }
}

async function pushToCloud(docFn, setDocFn) {
  if (!currentUser || !fbDb) return;
  const ref = docFn(fbDb, 'hangulnote_users', currentUser.uid);
  // Strip local-only API key before saving or keep per-user safely
  const payload = {
    updatedAt: Date.now(),
    email: currentUser.email,
    stateJson: store.exportJSON()
  };
  await setDocFn(ref, payload, { merge: true });
}

export async function signInWithGoogle() {
  if (!hasFirebaseConfig()) {
    throw new Error('Chưa cấu hình Firebase! Hãy dán Firebase Config trong Cài đặt (⚙️) để bật đăng nhập Google & đồng bộ đám mây.');
  }
  const ok = await initCloudSync();
  if (!ok || !fbAuth) {
    throw new Error('Không khởi tạo được Firebase Auth. Kiểm tra lại Firebase Config.');
  }
  const { GoogleAuthProvider, signInWithPopup } = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js');
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(fbAuth, provider);
  return cred.user;
}

export async function signOutGoogle() {
  if (!fbAuth) return;
  const { signOut } = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js');
  await signOut(fbAuth);
  currentUser = null;
  notifyAuth();
}

export async function forceSyncNow() {
  if (!currentUser || !fbDb) throw new Error('Bạn chưa đăng nhập Google.');
  const { doc, setDoc } = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js');
  await pushToCloud(doc, setDoc);
  return true;
}
