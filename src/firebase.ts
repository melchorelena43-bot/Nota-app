import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const config = {
  apiKey: 'AIzaSyBl0Sp3BSae5IIsUYZdKigqE918_ryQ0vc',
  authDomain: 'nota-fdd09.firebaseapp.com',
  projectId: 'nota-fdd09',
  storageBucket: 'nota-fdd09.firebasestorage.app',
  messagingSenderId: '1062280494244',
  appId: '1:1062280494244:web:7282c1af7018e4afdffa31',
}

export const firebaseApp = getApps().length ? getApps()[0] : initializeApp(config)
export const auth = getAuth(firebaseApp)
export const db = getFirestore(firebaseApp)
export const storage = getStorage(firebaseApp)
