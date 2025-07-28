import { GET_USER_PROFILE } from '@/graphql/identity';
import { useStorageState } from '@/hooks/useStorageState';
import { APIResponse, UserInterface } from '@/types/api';
import { AuthContextType } from '@/types/context';
import { useQuery } from '@apollo/client';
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

    const { data, loading } = useQuery<APIResponse<UserInterface, 'data'>>(GET_USER_PROFILE, {
        skip: !session,
    });

    const value = useMemo(() => {
        return {
            signIn: (token: string) => {
                setSession(token);
            },
            signOut: () => {
                setSession(null);
            },
            session,
            isLoading: loading || isLoading,
            profile: data?.response.data ?? null,
        };
    }, [session, isLoading, data, loading]);

    return <AuthContext value={value}>{children}</AuthContext>;
}
