// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore, collection, query, where, limit, getDocs, DocumentSnapshot } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { PostData } from "@/types";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCNtj8G86qZr8VhtbsEG0L7Eu_5VWko5zs",
  authDomain: "social-9a57e.firebaseapp.com",
  projectId: "social-9a57e",
  storageBucket: "social-9a57e.firebasestorage.app",
  messagingSenderId: "672042329428",
  appId: "1:672042329428:web:305acf597c11870d7914c1",
  measurementId: "G-BECTT6QZDV"
};

// Initialize Firebase
// if (!initializeApp.length) {
//  const app = initializeApp(firebaseConfig);
// }
export const app = initializeApp(firebaseConfig);
export const firestore = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const storage = getStorage(app);
// export const analytics = getAnalytics(app);

/// Helper functions

/**
 * Gets a users/{uid} document with username
 * @param username {string} username
 */
export async function getUserWithUsername(username: string) {
  const usersRef = collection(firestore, 'users')
  const q = query(usersRef, where('username', '==', username), limit(1))
  const userDoc = (await getDocs(q)).docs[0]
  return userDoc;
}

/**` 
 * Converts a firestore document to JSON
 * @param {DocumentSnapshot} doc
 */
export function postToJSON(doc: DocumentSnapshot): PostData | null {
  const data = doc.data()
  
  if (!data) return null;

  return {
    ...data,
    // Explicitly handle fields if they are nested or need transformation
    title: data.title || '',
    slug: data.slug || '',
    username: data.username || '',
    content: data.content || '',
    heartCount: data.heartCount || 0,
    published: data.published || false,
    uid: data.uid || '',
    
    // Crucial for Next.js 16: Serialize Timestamps to numbers
    // Gotcha! firestore timestamp NOT serializable to JSON
    createdAt: data?.createdAt.toMillis(),
    updatedAt: data?.updatedAt.toMillis()
  }
}