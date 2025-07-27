import { useStorageState } from '@/hooks/useStorageState';
import { createContext, type PropsWithChildren, use, useMemo } from 'react';

type AuthContextType = {
    signIn: (token: string) => void;
    signOut: () => void;
    session?: string | null;
    isLoading: boolean;
};

const AuthContext = createContext<AuthContextType>({
    signIn: () => null,
    signOut: () => null,
    session: null,
    isLoading: false,
});

export function useSession() {
    const value = use(AuthContext);
    if (!value) {
        throw new Error('useSession must be wrapped in a <SessionProvider />');
    }

    return value;
}

export function SessionProvider({ children }: Readonly<PropsWithChildren>) {
    const [[isLoading, session], setSession] = useStorageState('session');

    const value = useMemo(() => {
        return {
            signIn: (token: string) => {
                setSession(token);
            },
            signOut: () => {
                setSession(null);
            },
            session,
            isLoading,
        };
    }, [session, isLoading]);

    return <AuthContext value={value}>{children}</AuthContext>;
}
