'use client';
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider, firestore } from "@/libs/firebase";
import { useCallback, useContext, useEffect, useState } from "react";
import { UserContext } from "@/libs/context";
import { doc, getDoc, writeBatch } from "firebase/firestore";
import debounce from "lodash.debounce";

export default function Enter() {
  // const user = null; // Replace with actual user fetching logic
  // const username = null; // Replace with actual username fetching logic
  const { user, username } = useContext(UserContext); //access user and username from context so we don't have to fetch again
  const SignInButton = () => {
    const signInWithGoogle = async () => {
      signInWithPopup(auth, provider).then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        // This fails because 'provider' is an instance (new GoogleAuthProvider())
        // const credential = provider.credentialFromResult(result);
        // const token = credential?.accessToken;
        // The signed-in user info.
        const user = result.user;
        console.log({user});
        return user;
        // ...
      }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        // const credential = provider.credentialFromError(error);
        // ...
      });
    }
    return (
      <button className="btn-google" onClick={signInWithGoogle}>
        <img src={'/google.png'} alt="Google Logo" /> Sign in with Google
      </button>
    )
  }


  const SignOutButton = () => {
    return <button onClick={() => signOut(auth)}>Sign Out</button>
  }


  const UsernameForm = () => {
    const [formValue, setFormValue] = useState('');
    const [isValid, setIsValid] = useState(false);
    const [loading, setLoading] = useState(false);
    
    const { user, username } = useContext(UserContext);

    const onSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      // 1. Guard check: Ensure user actually exists and has a uid
      if (!user || !('uid' in user)) {
        console.error("No authenticated user found");
        return;
      }

      // Instantiate batch
      const batch = writeBatch(firestore);

      // Create refs for both documents
      const userDoc = doc(firestore, 'users', user.uid);
      const usernameDoc = doc(firestore, 'usernames', formValue);

      // Commit both docs together as a batch write.
      batch.set(userDoc, {
        username: formValue,
        photoURL: user.photoURL,
        displayName: user.displayName,
      });
      batch.set(usernameDoc, { uid: user.uid });
      await batch.commit();
    }
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value.toLowerCase();
      const re = /^(?=[a-zA-Z0-9._]{3,15}$)(?!.*[_.]{2})[^_.].*[^_.]$/;
      // Only set form value if length is < 3 OR passes regex
      if (val.length < 3) {
        setFormValue(val);
        setLoading(false);
        setIsValid(false);
      }
      if (re.test(val)) {
        setFormValue(val);
        setLoading(true);
        setIsValid(false);
      }
    }

    const checkUsername = useCallback(
      debounce(async (username: string) => {
        if (username.length >= 3) {
          const ref = doc(firestore, 'usernames', username);
          const docSnap = await getDoc(ref);
          // console.log('Checking username:', docSnap.data());
          const  exists  = docSnap.exists();
          console.log('Firestore read executed!', exists);
        setIsValid(!exists);
        setLoading(false);
      }
    }, 500),[]);
    
    useEffect(() => {
      checkUsername(formValue);
    }, [formValue]);

    return (
      !username && (
      <section>
        <h3>Choose Username</h3>
        <form onSubmit={onSubmit}>
          <input 
            name="username" 
            placeholder="Username" 
            value={formValue} 
            onChange={onChange} />
          <UsernameMessage username={formValue} isValid={isValid} loading={loading} />
          <button type="submit" disabled={!isValid}>Choose</button>
          <h3>Debug State</h3>
          <div>
            Username: {formValue}<br/>
            Loading: {loading.toString()}<br/>
            Valid: {isValid.toString()}
          </div>
        </form>
        </section>
      )
    )
  }
  function UsernameMessage({ username, isValid, loading }: { username: string; isValid: boolean; loading: boolean }) {
    if (loading) {
      return <p>Checking...</p>;
    } else if (isValid) {
      return <p className="text-success">{username} is available!</p>;
    } else if (username && !isValid) {
      return <p className="text-danger">That username is taken!</p>;
    } else {
      return <p></p>;
    }
  }
  // 1. user signed out <SignInButton />
  // 2. user signed in, but missing username <UsernameForm />
  // 3. user signed in, has username <SignOutButton />
  return (
    <main>
      {user ?
      !username ? <UsernameForm /> : <SignOutButton />
      : <SignInButton />
      }
    </main>
  );
}