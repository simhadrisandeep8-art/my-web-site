export interface Video {
    id: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    videoUrl: string;
    views: number;
    createdAt: Date;
    userId: string;
}

export interface User {
    id: string;
    username: string;
    email: string;
    profilePictureUrl: string;
    createdAt: Date;
}

export interface Comment {
    id: string;
    videoId: string;
    userId: string;
    content: string;
    createdAt: Date;
}