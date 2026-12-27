const env = require('../shared/env')
const { initializeApp } = require('firebase/app')
const { getAuth, signInWithEmailAndPassword, signOut } = require('firebase/auth')
const {
  getFirestore,
  collection,
  addDoc,
  getDoc,
  updateDoc,
  deleteDoc,
  terminate,
} = require('firebase/firestore')
const app = initializeApp({
  apiKey: env('FIREBASE_API_KEY'),
  projectId: env('FIREBASE_PROJECT_ID'),
})
const auth = getAuth(app)
const db = getFirestore(app)
async function run() {
  const { user } = await signInWithEmailAndPassword(
    auth,
    env('DEMO_EMAIL'),
    env('DEMO_PASSWORD'),
  )
  const notes = collection(db, 'users', user.uid, 'notes')
  const note = await addDoc(notes, { text: 'First draft' })
  console.log((await getDoc(note)).data())
  await updateDoc(note, { text: 'Edited draft' })
  console.log((await getDoc(note)).data())
  await deleteDoc(note)
}
run()
  .catch((err) => {
    console.error(err.code)
    process.exitCode = 1
  })
  .finally(async () => {
    await signOut(auth)
    await terminate(db)
  })
