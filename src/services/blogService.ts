import {
    collection,
    doc,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    arrayUnion,
    arrayRemove,
    increment,
    getDoc
} from 'firebase/firestore';
import { db } from '../firebase';
import type { BlogPost, BlogComment } from '../types/blog';

export const blogService = {
    getAllPosts: async (): Promise<BlogPost[]> => {
        try {
            const postsRef = collection(db, 'blog_posts');
            const q = query(postsRef, orderBy('createdAt', 'desc'));
            const snapshot = await getDocs(q);

            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as BlogPost));
        } catch (error) {
            console.error('Error fetching blog posts:', error);
            throw error;
        }
    },

    getPost: async (postId: string): Promise<BlogPost | null> => {
        try {
            const docRef = doc(db, 'blog_posts', postId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() } as BlogPost;
            }
            return null;
        } catch (error) {
            console.error('Error fetching blog post:', error);
            throw error;
        }
    },

    createPost: async (data: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt' | 'likeCount' | 'commentCount' | 'likedBy'>): Promise<string> => {
        try {
            const postsRef = collection(db, 'blog_posts');
            const now = Date.now();
            const docRef = await addDoc(postsRef, {
                ...data,
                createdAt: now,
                updatedAt: now,
                likeCount: 0,
                commentCount: 0,
                likedBy: []
            });
            return docRef.id;
        } catch (error) {
            console.error('Error creating blog post:', error);
            throw error;
        }
    },

    deletePost: async (postId: string): Promise<void> => {
        try {
            // Delete all comments first
            const commentsRef = collection(db, `blog_posts/${postId}/comments`);
            const commentsSnap = await getDocs(commentsRef);
            const deletePromises = commentsSnap.docs.map(commentDoc =>
                deleteDoc(doc(db, `blog_posts/${postId}/comments`, commentDoc.id))
            );
            await Promise.all(deletePromises);

            // Delete the post
            const docRef = doc(db, 'blog_posts', postId);
            await deleteDoc(docRef);
        } catch (error) {
            console.error('Error deleting blog post:', error);
            throw error;
        }
    },

    toggleLike: async (postId: string, userId: string): Promise<boolean> => {
        try {
            const docRef = doc(db, 'blog_posts', postId);
            const docSnap = await getDoc(docRef);

            if (!docSnap.exists()) throw new Error('Post not found');

            const post = docSnap.data() as BlogPost;
            const isLiked = post.likedBy?.includes(userId);

            if (isLiked) {
                await updateDoc(docRef, {
                    likedBy: arrayRemove(userId),
                    likeCount: increment(-1)
                });
                return false; // unliked
            } else {
                await updateDoc(docRef, {
                    likedBy: arrayUnion(userId),
                    likeCount: increment(1)
                });
                return true; // liked
            }
        } catch (error) {
            console.error('Error toggling like:', error);
            throw error;
        }
    },

    getComments: async (postId: string): Promise<BlogComment[]> => {
        try {
            const commentsRef = collection(db, `blog_posts/${postId}/comments`);
            const q = query(commentsRef, orderBy('createdAt', 'desc'));
            const snapshot = await getDocs(q);

            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as BlogComment));
        } catch (error) {
            console.error('Error fetching comments:', error);
            throw error;
        }
    },

    addComment: async (postId: string, data: Omit<BlogComment, 'id' | 'createdAt'>): Promise<string> => {
        try {
            const commentsRef = collection(db, `blog_posts/${postId}/comments`);
            const docRef = await addDoc(commentsRef, {
                ...data,
                createdAt: Date.now()
            });

            // Increment comment count on the post
            const postRef = doc(db, 'blog_posts', postId);
            await updateDoc(postRef, {
                commentCount: increment(1)
            });

            return docRef.id;
        } catch (error) {
            console.error('Error adding comment:', error);
            throw error;
        }
    },

    deleteComment: async (postId: string, commentId: string): Promise<void> => {
        try {
            const commentRef = doc(db, `blog_posts/${postId}/comments`, commentId);
            await deleteDoc(commentRef);

            // Decrement comment count on the post
            const postRef = doc(db, 'blog_posts', postId);
            await updateDoc(postRef, {
                commentCount: increment(-1)
            });
        } catch (error) {
            console.error('Error deleting comment:', error);
            throw error;
        }
    }
};
