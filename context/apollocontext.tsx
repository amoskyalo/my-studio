'use client';

import { snackbarToast } from '@/components/SnackBar';
import { ApolloClient, ApolloProvider, HttpLink, InMemoryCache } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import { RetryLink } from '@apollo/client/link/retry';
import * as SecureStore from 'expo-secure-store';

const uri = 'https://a7c03d689b0d.ngrok-free.app/'; // TODO: Move to .env

const retryLink = new RetryLink({
    delay: {
        initial: 300,
        max: Infinity,
        jitter: true,
    },
    attempts: {
        max: 1,
        retryIf: (error, operation) => {
            const {
                query: {
                    definitions: [definition],
                },
            } = operation;

            return (
                (definition.kind === 'OperationDefinition' && definition?.operation === 'query') ||
                error.message.includes('too many requests')
            );
        },
    },
});

const httpLink = new HttpLink({ uri });

const errorLink = onError(({ graphQLErrors, networkError }: any) => {
    if (networkError) {
        snackbarToast.error('Encountered network error error!', 'top');
    }

    if (graphQLErrors) {
        const message = graphQLErrors[0]?.message;
        snackbarToast.error(message ?? 'Encountered internal server error!', 'top');
    }
});

const authLink = setContext(async (_, { headers }) => {
    const token = await SecureStore.getItemAsync('session');
    return {
        headers: {
            ...headers,
            Authorization: token ? `${token}` : '',
        },
    };
});

let apolloClient: ApolloClient<any> | null = null;

function getApolloClient() {
    apolloClient ??= new ApolloClient({
        link: authLink.concat(retryLink).concat(errorLink).concat(httpLink),
        cache: new InMemoryCache(),
        credentials: 'include',
    });
    return apolloClient;
}

const ApolloClientProvider = ({ children }: { children: React.ReactNode }) => {
    const client = getApolloClient();

    return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default ApolloClientProvider;
