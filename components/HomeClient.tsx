'use client'

import { collectionGroup, getDocs, limit, orderBy, query, startAfter, Timestamp, where } from "firebase/firestore"
import { useState } from "react"
import { firestore, postToJSON } from "@/libs/firebase";
import PostFeed from "./PostFeed";
import Loader from "./Loader";
import { PostData } from "@/types";


// 2. Define the props interface for the component
interface HomeClientProps {
  initialPosts: PostData[];
}

export default function HomeClient({initialPosts}: HomeClientProps){
    const LIMIT = 1
    const [posts, setPosts] = useState(initialPosts)
    const [loading, setLoading] = useState(false)
    const [postsEnd, setPostsEnd] = useState(false)

    const getMorePosts = async () => {
        setLoading(true)
        
        const last = posts[posts.length - 1]
        const cursor = typeof last.createdAt === 'number' ? Timestamp.fromMillis(last.createdAt) : last.createdAt

        const q = query(
            collectionGroup(firestore, 'posts'),
            where('published', '==', true),
            orderBy('createdAt', 'desc'),
            startAfter(cursor),
            limit(LIMIT)
        )

        const newPosts = (await getDocs(q)).docs.map(postToJSON) as PostData[]
        setPosts(posts.concat(newPosts))
        setLoading(false)
        if (newPosts.length < LIMIT) {
            setPostsEnd(true)
        }

    }

    return (
        <main>
            <PostFeed posts={posts} admin={false}/>

            {!loading && !postsEnd && <button onClick={getMorePosts}>Load More</button>}

            <Loader show={loading} />

            {postsEnd && 'You have reached the end!'}

        </main>
    )
}