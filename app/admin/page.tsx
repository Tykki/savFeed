'use client'
import AuthCheck from "@/components/AuthCheck"
import PostFeed from "@/components/PostFeed"
import { auth, firestore } from "@/libs/firebase"
import { useRouter } from "next/navigation"
import { collection, orderBy, query, serverTimestamp, doc, setDoc } from "firebase/firestore"
import { useCollection } from "react-firebase-hooks/firestore"
import { useContext, useState } from "react"
import { UserContext } from "@/libs/context"
import kebabCase from "lodash.kebabcase"
import toast from "react-hot-toast"
import styles from './page.module.css'
import Loader from "@/components/Loader"

export default function AdminPostPage() {

    return ( 
        <main>
            <AuthCheck>
                <PostList />
                <CreateNewPost />
            </AuthCheck>
        </main>
    )
}

function PostList() {
    const user = auth.currentUser
    // 1. Ensure user us logged in before creating the ref
    const ref = user ? collection(firestore, 'users', user.uid, 
        'posts') : null
    // 2. Modern functional referance and query
        const q = ref ? query(ref, orderBy('createdAt')) : null
    // 3. useCollection hook (still work  with modular query objects)
        const [querySnapshot, loading] = useCollection(q)
    // 4. Map the data
        const posts = querySnapshot?.docs.map((doc) => doc.data())

        if (loading) return <Loader show />
        return (
            <div>
                <h1>Manage your Posts</h1>
                <PostFeed posts={posts || []} admin />
            </div>
        )
    }

    function CreateNewPost() {
        const router = useRouter()
        const { username } = useContext(UserContext)
        const [title, setTitle] = useState('')

        //Ensure slug is URL safe
        const slug = encodeURI(kebabCase(title))

        // Validate length
        const isValid = title.length > 3 && title.length < 100

        // Create a new post in firestore
        const createPost = async (e: React.FormEvent) => {
            e.preventDefault()
            const uid = auth.currentUser?.uid

            if (!uid) {
                toast.error('You must be logged in')
                return
            }

            const ref = doc(firestore, 'users', uid, 'posts', slug)

            // Tip: gie all fields a default value here
            const data = {
                title,
                slug,
                uid,
                username,
                published: false,
                content: '# hello world!',
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
                heartCount: 0
            }

            try {
                await setDoc(ref, data)

                toast.success('Post created!')
                router.push(`/admin/${slug}`)
            } catch (error) {
                console.error('Error creating post', error)
                toast.error('Error creating post')
            }   
        }

        return (
            <form onSubmit={createPost}>
                <input value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="My Awesome Article!"
                    className={styles.input}
                    />
                    <p><strong>Slug:</strong> {slug}</p>
                    <button type="submit"disabled={!isValid} className="btn-green">Create New Post</button>
            </form>
        )
    
}