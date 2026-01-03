import { useState } from "react";
import { auth, storage } from '@/libs/firebase'
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import Loader from "./Loader";

export default function ImageUploader() {
    const [uploading, setUploading] = useState(false)
    const [progress, setProgress] = useState(0)
    const [downloadURL, setDownloadURL] = useState<string | null>(null)
    const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        // Get the file
        const file = Array.from(e.target.files || [])[0]
        const extension = file.type.split('/')[1]

        // Makes reference to the storage bucket location
        const fileRef = ref(storage, `uploads/${auth.currentUser?.uid}/${Date.now()}.${extension}`)
        setUploading(true)

        // Starts the upload
        const uploadTask = uploadBytesResumable(fileRef, file)

        // Listen to the upload progress
        uploadTask.on('state_changed', (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
            setProgress(progress)
        }, (error) => {
            console.error('Upload failed', error)
            setUploading(false)
        }, async () => {
            // Get the download URL
            await getDownloadURL(uploadTask.snapshot.ref).then((url) => {
                setDownloadURL(url)
                setUploading(false)
            })
        })
    }
    return (
        <div className="box">
            <Loader show={uploading} />
            {uploading && <h3>{progress}%</h3>}
            {!uploading && (
                <>
                    <label className="btn">
                        📸 Upload Img
                        <input type="file" onChange={uploadFile} accept="image/x-png,image/gif,image/jpeg" hidden />
                    </label>
                </>
            )}
            {downloadURL && <code className="upload-snippet">{`![alt](${downloadURL})`}</code>}
        </div>
    )
}