import { MOCK_USER } from '@/data/mockData';
import { useStorageState } from '@/hooks/useStorageState';
import { UserInterface } from '@/types/api';
import { AuthContextType } from '@/types/context';
import { createContext, type PropsWithChildren, use, useMemo } from 'react';

const AuthContext = createContext<AuthContextType>({
    signIn: () => null,
    signOut: () => null,
    session: null,
    isLoading: false,
    profile: null,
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

    // Use mock user data when session exists
    const profile: UserInterface | null = session ? MOCK_USER : null;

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
            profile,
        };
    }, [session, isLoading, profile]);

    return <AuthContext value={value}>{children}</AuthContext>;
}
