
import { initializeApp } from "firebase/app"

import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBnvMlunRfur_CTD2syg6sc8kyp97-DAqY",
  authDomain: "carsweb-1eee9.firebaseapp.com",
  projectId: "carsweb-1eee9",
  storageBucket: "carsweb-1eee9.appspot.com",
  messagingSenderId: "445629483499",
  appId: "1:445629483499:web:6dd091e3b40b6b6aa971ae"
};


const app = initializeApp(firebaseConfig)

const db = getFirestore(app)
const auth = getAuth(app)
const storage = getStorage(app)

export { db, auth, storage }