export type APIResponse<T, K extends string> = {
    response: {
        success: boolean;
        message: string;
    } & {
        [P in K]: T;
    };
};

export interface LoginResponseData {
    token: string;
    refreshToken: string;
}

export type UserInterface = {
    id: string;
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    bio: string;
    dateOfBirth: string;
    profilePictureUrl: string;
    linksUrl: string;
    isVerified: boolean;
    isActive: boolean;
};

export type ContentInterface = {
    id: string;
    title: string;
    description: string;
    coverImageUrl: string;
    category: string;
    milestones: {
        id: string;
        title: string;
        description: string;
        mediaUrls: string[];
        items: {
            id: string;
            itemName: string;
            storeName: string;
            storeLink: string;
            createdAt: string;
            updatedAt: string;
        }[];
    }[];
    creator: UserInterface;
    watchCount: number;
    isWatching: boolean;
    updatedAt: string;
};
