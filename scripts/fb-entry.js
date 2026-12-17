// Firebase SDK pieces the game uses, exposed as window.FB (bundled by scripts/build-fb.mjs).
import {initializeApp} from 'firebase/app';
import {getAuth, connectAuthEmulator, onAuthStateChanged, signInAnonymously, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, EmailAuthProvider, linkWithCredential, sendPasswordResetEmail, updateProfile, deleteUser} from 'firebase/auth';
import {getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, updateDoc, runTransaction, collection, query, orderBy, limit, getDocs, where, getCountFromServer, serverTimestamp, increment, deleteDoc} from 'firebase/firestore';
import {getDatabase, connectDatabaseEmulator, ref, set, get, update, remove, push, onValue, onChildAdded, off, onDisconnect, runTransaction as rtTx, serverTimestamp as rtNow, query as rtQuery, orderByChild, equalTo, limitToLast} from 'firebase/database';
window.FB = {initializeApp, getAuth, connectAuthEmulator, onAuthStateChanged, signInAnonymously, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, EmailAuthProvider, linkWithCredential, sendPasswordResetEmail, updateProfile, deleteUser,
  getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, updateDoc, runTransaction, collection, query, orderBy, limit, getDocs, where, getCountFromServer, serverTimestamp, increment, deleteDoc,
  getDatabase, connectDatabaseEmulator, ref, set, get, update, remove, push, onValue, onChildAdded, off, onDisconnect, rtTx, rtNow, rtQuery, orderByChild, equalTo, limitToLast};
