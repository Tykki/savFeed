import { firestore, auth } from "@/libs/firebase";
import { increment, writeBatch, doc, DocumentReference, DocumentData } from "firebase/firestore";
import { useDocument } from "react-firebase-hooks/firestore";

// 1. Define the interface for your props
interface HeartProps {
  postRef: DocumentReference<DocumentData>;
}

// Allow users to heart or like a post
export default function Heart({postRef}: HeartProps){
    const uid = auth.currentUser?.uid
    const heartRef = uid ? doc(firestore, postRef.path, 'hearts', uid) : null

    const [heartDoc] = useDocument(heartRef)

    // Create a user-to-post relationship
    const addHeart = async () => {
        if(!uid) return

        const batch = writeBatch(firestore)

        batch.update(postRef, { heartCount: increment(1) })
        batch.set(heartRef!, { uid })

        await batch.commit()
    }

    const removeHeart = async () => {
        if(!uid) return

        const batch = writeBatch(firestore)

        batch.update(postRef, { heartCount: increment(-1) })
        batch.delete(heartRef!)

        await batch.commit()
    }
    
    return heartDoc?.exists() ? (
        <button onClick={removeHeart}>💔 Unheart</button>
    ) : (
        <button onClick={addHeart}>💗 Heart</button>
    )
}
