import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import {
  getDatabase,
  get,
  onChildAdded,
  onValue,
  push,
  ref,
  remove,
  runTransaction,
  set
} from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const requiredConfigKeys = Object.keys(firebaseConfig);
let firebaseServicesPromise;

export const isRealtimeConfigured = () =>
  requiredConfigKeys.every((key) => typeof firebaseConfig[key] === 'string' && firebaseConfig[key].trim());

function splitTimer(state) {
  const { timerSeconds, timerRunning, ...sharedState } = state;
  return {
    sharedState,
    timer: {
      timerSeconds: Number.isFinite(timerSeconds) ? timerSeconds : 10,
      timerRunning: Boolean(timerRunning)
    }
  };
}

async function getFirebaseServices() {
  if (!isRealtimeConfigured()) {
    throw new Error('Firebase is not configured. Add the Firebase web app values to .env.local.');
  }

  if (!firebaseServicesPromise) {
    firebaseServicesPromise = (async () => {
      const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
      const auth = getAuth(app);
      await auth.authStateReady();
      if (!auth.currentUser) await signInAnonymously(auth);
      return { auth, database: getDatabase(app) };
    })().catch((error) => {
      firebaseServicesPromise = null;
      throw error;
    });
  }

  return firebaseServicesPromise;
}

export async function createAuctionRoom(inviteCode, initialState) {
  const { auth, database } = await getFirebaseServices();
  const user = auth.currentUser;
  const hostRef = ref(database, `rooms/${inviteCode}/hostUid`);
  const reservation = await runTransaction(hostRef, (currentUid) => currentUid === null ? user.uid : undefined, {
    applyLocally: false
  });

  if (!reservation.committed) throw new Error('That invite code is already in use. Please start a new auction.');
  const { sharedState, timer } = splitTimer(initialState);
  await Promise.all([
    set(ref(database, `rooms/${inviteCode}/state`), sharedState),
    set(ref(database, `rooms/${inviteCode}/timer`), timer)
  ]);
  return { uid: user.uid, hostUid: user.uid, inviteCode, isHost: true, teamId: null };
}

export async function joinAuctionRoom(inviteCode) {
  const { auth, database } = await getFirebaseServices();
  const user = auth.currentUser;
  const [hostSnapshot, stateSnapshot, timerSnapshot, participantsSnapshot] = await Promise.all([
    get(ref(database, `rooms/${inviteCode}/hostUid`)),
    get(ref(database, `rooms/${inviteCode}/state`)),
    get(ref(database, `rooms/${inviteCode}/timer`)),
    get(ref(database, `rooms/${inviteCode}/participants`))
  ]);
  if (!hostSnapshot.exists()) throw new Error('Auction not found. Check the invitation code or ask the host to share a new link.');
  if (!stateSnapshot.exists()) throw new Error('Auction is still being prepared. Please try the invitation link again.');

  const hostUid = hostSnapshot.val();
  const participants = participantsSnapshot.val() || {};
  const ownTeam = Object.values(participants).find((participant) => participant.uid === user.uid);
  const savedState = stateSnapshot.val();
  const timer = timerSnapshot.val() || {
    timerSeconds: savedState.rules?.countdownSeconds ?? 10,
    timerRunning: Boolean(savedState.timerRunning)
  };
  const roomState = { ...savedState, ...timer };
  return {
    uid: user.uid,
    hostUid,
    inviteCode,
    isHost: hostUid === user.uid,
    teamId: ownTeam?.teamId || null,
    room: { hostUid, state: roomState, participants }
  };
}

export async function claimAuctionTeam(inviteCode, teamId, participantName) {
  const { auth, database } = await getFirebaseServices();
  const user = auth.currentUser;
  const participantsRef = ref(database, `rooms/${inviteCode}/participants`);
  const snapshot = await get(participantsRef);
  const previous = Object.values(snapshot.val() || {}).find((participant) => participant.uid === user.uid);
  const teamRef = ref(database, `rooms/${inviteCode}/participants/${teamId}`);
  const participant = { uid: user.uid, teamId, name: participantName.trim().slice(0, 32) };
  const claim = await runTransaction(teamRef, (current) => {
    if (current && current.uid !== user.uid) return;
    return participant;
  }, { applyLocally: false });

  if (!claim.committed) throw new Error('That franchise has already been selected by another participant.');
  if (previous && previous.teamId !== teamId) {
    const previousRef = ref(database, `rooms/${inviteCode}/participants/${previous.teamId}`);
    await runTransaction(previousRef, (current) => current?.uid === user.uid ? null : current, { applyLocally: false });
  }

  const updatedSnapshot = await get(participantsRef);
  return Object.values(updatedSnapshot.val() || {});
}

export async function publishAuctionState(inviteCode, state) {
  const { database } = await getFirebaseServices();
  const { sharedState } = splitTimer(state);
  await set(ref(database, `rooms/${inviteCode}/state`), sharedState);
}

export async function publishAuctionTimer(inviteCode, state) {
  const { database } = await getFirebaseServices();
  const { timer } = splitTimer(state);
  await set(ref(database, `rooms/${inviteCode}/timer`), timer);
}

export async function subscribeAuctionRoom(inviteCode, onRoom, onError) {
  const { database } = await getFirebaseServices();
  const room = { hostUid: null, state: null, timer: null, participants: {} };
  let hostUidLoaded = false;
  let stateLoaded = false;
  let timerLoaded = false;
  let participantsLoaded = false;
  const notify = () => {
    if (!hostUidLoaded || !stateLoaded || !timerLoaded || !participantsLoaded) return;
    if (!room.hostUid) {
      onRoom(null);
      return;
    }
    onRoom({
      ...room,
      state: room.state
        ? {
            ...room.state,
            ...(room.timer || {
              timerSeconds: room.state.rules?.countdownSeconds ?? 10,
              timerRunning: Boolean(room.state.timerRunning)
            })
          }
        : null
    });
  };
  const unsubscribers = [
    onValue(ref(database, `rooms/${inviteCode}/hostUid`), (snapshot) => {
      room.hostUid = snapshot.val();
      hostUidLoaded = true;
      notify();
    }, onError),
    onValue(ref(database, `rooms/${inviteCode}/state`), (snapshot) => {
      room.state = snapshot.val();
      stateLoaded = true;
      notify();
    }, onError),
    onValue(ref(database, `rooms/${inviteCode}/timer`), (snapshot) => {
      room.timer = snapshot.val();
      timerLoaded = true;
      notify();
    }, onError),
    onValue(ref(database, `rooms/${inviteCode}/participants`), (snapshot) => {
      room.participants = snapshot.val() || {};
      participantsLoaded = true;
      notify();
    }, onError)
  ];
  return () => unsubscribers.forEach((unsubscribe) => unsubscribe());
}

export async function sendAuctionCommand(inviteCode, uid, command) {
  const { database } = await getFirebaseServices();
  const commandRef = push(ref(database, `rooms/${inviteCode}/commands`));
  await set(commandRef, { ...command, uid, createdAt: Date.now() });
}

export async function subscribeAuctionCommands(inviteCode, onCommand, onError) {
  const { database } = await getFirebaseServices();
  return onChildAdded(ref(database, `rooms/${inviteCode}/commands`), (snapshot) => {
    onCommand(snapshot.key, snapshot.val());
  }, onError);
}

export async function removeAuctionCommand(inviteCode, commandId) {
  const { database } = await getFirebaseServices();
  await remove(ref(database, `rooms/${inviteCode}/commands/${commandId}`));
}
