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
