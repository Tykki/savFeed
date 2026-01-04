import { collectionGroup, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import HomeClient from "@/components/HomeClient";
import { firestore, postToJSON } from "@/libs/firebase";

export default async function Home() {
  const LIMIT = 1

  const postsQuery = query(
    collectionGroup(firestore, 'posts'),
    where('published', '==', true),
    orderBy('createdAt', 'desc'),
    limit(LIMIT)
  )

  const posts = ((await getDocs(postsQuery)).docs.map(postToJSON).filter((post) => post !== null))
  
  return (
    <main>
      <HomeClient initialPosts={posts}/>
    </main>
  );
}
