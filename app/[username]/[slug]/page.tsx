import { firestore, getUserWithUsername, postToJSON } from "@/libs/firebase";
import { collectionGroup, doc, getDoc, getDocs } from "firebase/firestore";
import { notFound } from "next/navigation";
import PostManager from "@/components/PostManager";
import { constructMetadata } from "@/libs/metadata";


export const revalidate = 5000

export async function generateStaticParams(){
    const snapshot = await getDocs(collectionGroup(firestore, 'posts'))
    return snapshot.docs.map((doc) => ({
        username: doc.data().username,
        slug: doc.data().slug
    }))
}


interface props {
    params: Promise<{username: string, slug: string}>;
}

export async function generateMetadata({params}: props){
    const {username, slug} = await params
    return constructMetadata(username, '',slug)
}
export default async function Post({params}: props) {
    const {username, slug} = await params
    const userDoc = await getUserWithUsername(username)
    // let post
    // let path

    if (!userDoc) notFound()
    const postRef = doc(firestore, userDoc.ref.path, 'posts', slug)
    const postDoc = (await getDoc(postRef))
    if (!postDoc.exists()) notFound()
    const post = postToJSON(postDoc)  
    if (!post) notFound()
    const path = postRef.path
        
    return (
        <PostManager post={post} path={path} />
    )
}