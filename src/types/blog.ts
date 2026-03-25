export interface BlogPost {
    id?: string;
    title: string;
    content: string;
    authorId: string;
    authorName: string;
    createdAt: number;
    updatedAt: number;
    likeCount: number;
    commentCount: number;
    likedBy: string[];
}

export interface BlogComment {
    id?: string;
    authorId: string;
    authorName: string;
    content: string;
    createdAt: number;
}
