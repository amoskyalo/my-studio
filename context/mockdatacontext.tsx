'use client';

import { MOCK_CONTENT, MOCK_USER, getMockContentById } from '@/data/mockData';
import { ContentInterface, UserInterface } from '@/types/api';
import { createContext, type PropsWithChildren, use, useState } from 'react';

type MockDataContextType = {
    user: UserInterface | null;
    content: ContentInterface[];
    getContentById: (id: string) => ContentInterface | undefined;
};

const MockDataContext = createContext<MockDataContextType>({
    user: null,
    content: [],
    getContentById: () => undefined,
});

export function useMockData() {
    const value = use(MockDataContext);
    if (!value) {
        throw new Error('useMockData must be wrapped in a <MockDataProvider />');
    }
    return value;
}

export function MockDataProvider({ children }: Readonly<PropsWithChildren>) {
    const [user] = useState<UserInterface | null>(MOCK_USER);
    const [content] = useState<ContentInterface[]>(MOCK_CONTENT);

    const value = {
        user,
        content,
        getContentById: getMockContentById,
    };

    return <MockDataContext value={value}>{children}</MockDataContext>;
}
