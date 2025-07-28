import { UserInterface } from "./api";

export type AuthContextType = {
    signIn: (token: string) => void;
    signOut: () => void;
    session?: string | null;
    isLoading: boolean;
    profile: UserInterface | null;
};
