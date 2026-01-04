'use client';

import { doc } from 'firebase/firestore';
import { firestore, auth } from '@/libs/firebase';
import { useDocumentData } from 'react-firebase-hooks/firestore';
import PostContent from '@/components/PostContent';
import AuthCheck from '@/components/AuthCheck';
import HeartBtn from '@/components/HeartBtn';
import styles from '@/app/[username]/[slug]/page.module.css';
import Link from 'next/link';
import { PostData } from '@/types/index';

interface PostManagerProps {
  post: PostData;
  path: string;
}

export default function PostManager({ post: serverPost, path }: PostManagerProps) {
  // 1. Create a reference to the post using the path passed from server
  const postRef = doc(firestore, path);

  // 2. Subscribe to real-time updates
  // Note: react-firebase-hooks/firestore is compatible with Firebase v11
  const [realtimePost] = useDocumentData(postRef);

  // 3. Fallback to server-side data if real-time data hasn't loaded yet
  const post = realtimePost ? { ...serverPost, ...realtimePost } : serverPost;

  return (
    <main className={styles.container}>
      <section>
        <PostContent post={post} />
      </section>

      <aside className="card">
        <p>
          <strong>{post.heartCount || 0} 💙</strong>
        </p>
        <AuthCheck
          fallback={
            <Link href="/enter">
              <button>💗 Sign Up</button>
            </Link>
          }>
          <HeartBtn postRef={postRef} />
        </AuthCheck>
        {auth.currentUser?.uid === post.uid && (
          <Link href={`/admin/${post.slug}`}>
            <button className="btn-blue">Edit Post</button>
          </Link>
        )}
      </aside>
    </main>
  );
}