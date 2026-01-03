import { auth, firestore } from "@/libs/firebase";
import { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { doc, onSnapshot } from "firebase/firestore";

export function useUserData() {
  // 1. Get the current user using react-firebase-hooks
  // This hook handles the onAuthStateChanged listener automatically
  const [user] = useAuthState(auth);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    // 2. Manage the Firestore real-time listener for the username
    let unsubscribe: () => void;

    if (user) {
        console.log("User logged in:", user);
      // Create a reference to the user's document in Firestore
      const userRef = doc(firestore, "users", user.uid);
      
      // Listen for data changes (like username updates)
      unsubscribe = onSnapshot(userRef, (doc) => {
        console.log("User document data:", doc.data());
        setUsername(doc.data()?.username);
      });
    //   console.log("Subscribed to user document for username updates.", userRef);
    } else {
      // Clear username if user logs out
      setUsername(null);
    }

    // 3. Clean up the listener when the component unmounts or user changes
    return () => unsubscribe?.();
  }, [user]);

  return { user, username };
}