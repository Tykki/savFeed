import UserProfile from "@/components/UserProfile";
import PostFeed from "@/components/PostFeed";
import { getUserWithUsername, postToJSON } from "@/libs/firebase";
import { collection, where, orderBy, limit, query, getDocs } from "firebase/firestore";
import { notFound } from "next/navigation";
import { constructMetadata } from '@/libs/metadata'
import { Metadata } from "next";

interface PageProps {
    params: Promise<{username: string}>;
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
    const {username} = await params
    return constructMetadata(`${username}'s Profile Feed`)
}

export default async function UserProfilePage({params}:PageProps) {
    // Await params as required in NEXT.js 16
    const { username } = await params;
    const userDoc = await getUserWithUsername(username);
    // JSON serializable data
    if (!userDoc) {
        notFound()
    }
    // if (userDoc) {
        const user = userDoc.data()

        const postsQuery = query(
            collection(userDoc.ref, 'posts'),
            where('published', '==', true),
            orderBy('createdAt', 'desc'),
            limit(5)
        )
        const posts = (await getDocs(postsQuery)).docs.map(postToJSON)
    // }


    return (
        <main>
            <UserProfile user={user} />
            <PostFeed posts={posts} admin={false} />
        </main>
    )
}