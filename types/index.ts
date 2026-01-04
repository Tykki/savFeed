import { Timestamp } from "firebase/firestore";

// 1. Define the shape of a single post based on your postToJSON output
export interface PostData {
  title: string;
  slug: string;
  username: string;
  content: string;
  heartCount: number;
  published: boolean;
  uid: string;
  createdAt: number | Timestamp; // Since we converted to millis for serialization
  updatedAt: number | Timestamp;
  
}
