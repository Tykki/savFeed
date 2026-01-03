'use client'
import AuthCheck from "@/components/AuthCheck";
import { useState } from "react";
import styles from './../page.module.css'
import Link from "next/link";
import { auth, firestore } from "@/libs/firebase";
import { useForm } from "react-hook-form";
import ImageUploader from "@/components/ImageUploader";
import toast from "react-hot-toast";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import ReactMarkdown from "react-markdown";
import { useParams } from "next/navigation";
import { useDocumentData } from "react-firebase-hooks/firestore";

export default function AdminPostEdit(){
    return(
        <AuthCheck>
            <PostManager />
        </AuthCheck>
    )
}

function PostManager() {
    const [preview, setPreview] = useState(false)
    const params = useParams()
    const slug = params?.slug
    const ref = doc(firestore, 'users', auth.currentUser?.uid, 'posts', slug)
    const [post] = useDocumentData(ref)


    return(
        <main className={styles.container}>
            {post && (
                <>
                    <section>
                        <h1>{post.title}</h1>
                        <p>ID: {post.slug}</p>

                        <PostForm 
                            ref={ref}
                            preview={preview}
                            defaultValues={post}
                        />
                    </section>

                    <aside>
                        <h3>Tools</h3>
                        <button onClick={() => setPreview(!preview)}>
                            {preview ? 'Edit' : 'Preview'}
                        </button>
                        <Link href={`/${post.username}/${post.slug}`}>
                            <button className="btn-blue">Live view</button>
                        </Link>
                    </aside>
                </>
            )}
        </main>
    )
}

function PostForm({ defaultValues, ref, preview}){
    const { register, handleSubmit, reset, watch, formState, } = useForm({ defaultValues, mode: 'onChange' })
    const { isValid, isDirty } = formState
    const updatePost = async ({ content, published }) => {
        await updateDoc(ref, {
            content,
            published,
            updatedAt: serverTimestamp()
        })

        reset({ content, published })
        toast.success('Post updated successful!')
    }

    return (
        <form onSubmit={handleSubmit(updatePost)}>
            {preview && (
                <div className="card">
                    <ReactMarkdown>{watch('content')}</ReactMarkdown>
                </div>
            )}

            <div className={preview ? styles.hidden : styles.controls}>
                <ImageUploader />
                <textarea {...register('content', {
                    required: { value: true, message: 'Content is required' },
                    maxLength: { value: 20000, message: 'Content is too long' },
                    minLength: { value: 30, message: 'Content is too short' },
                })}></textarea>
                {formState.errors.content && <p className="text-danger">{formState.errors.content.message}</p>}
                <fieldset>
                    <input className={styles.checkbox} type="checkbox" {...register('published')} />
                    <label>Published</label>
                </fieldset>

                <button type="submit" className="btn-green" disabled={!isDirty || !isValid}>
                    Save Changes
                </button>
            </div>
        </form>
    )
}