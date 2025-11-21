import { ContentInterface, UserInterface } from '@/types/api';

export const MOCK_USER: UserInterface = {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    username: 'johndoe',
    email: 'john.doe@example.com',
    bio: 'Passionate workspace creator and designer',
    dateOfBirth: '1990-01-01',
    profilePictureUrl: 'https://i.pravatar.cc/300?img=12',
    linksUrl: 'https://example.com/johndoe',
    isVerified: true,
    isActive: true,
};

export const MOCK_CREATORS: UserInterface[] = [
    MOCK_USER,
    {
        id: '2',
        firstName: 'Jane',
        lastName: 'Smith',
        username: 'janesmith',
        email: 'jane.smith@example.com',
        bio: 'Tech enthusiast and studio builder',
        dateOfBirth: '1992-05-15',
        profilePictureUrl: 'https://i.pravatar.cc/300?img=5',
        linksUrl: 'https://example.com/janesmith',
        isVerified: true,
        isActive: true,
    },
    {
        id: '3',
        firstName: 'Mike',
        lastName: 'Johnson',
        username: 'mikejohnson',
        email: 'mike.johnson@example.com',
        bio: 'Creative workspace designer',
        dateOfBirth: '1988-11-22',
        profilePictureUrl: 'https://i.pravatar.cc/300?img=8',
        linksUrl: 'https://example.com/mikejohnson',
        isVerified: false,
        isActive: true,
    },
];

export const MOCK_CONTENT: ContentInterface[] = [
    {
        id: '1',
        title: 'My home studio setup',
        description:
            'Building the ultimate home recording studio from scratch. Follow my journey as I transform my spare room into a professional audio production space.',
        coverImageUrl: 'https://i.pinimg.com/1200x/e1/07/d7/e107d743bf96188834a243324f653d89.jpg',
        category: 'Music Studio',
        milestones: [
            {
                id: '1-1',
                title: 'Room Planning & Design',
                description: 'Measuring the room and planning the layout for optimal acoustics',
                mediaUrls: [
                    'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800',
                    'https://images.unsplash.com/photo-1519508234439-4f23643125c1?w=800',
                ],
                items: [
                    {
                        id: '1-1-1',
                        itemName: 'Laser Distance Meter',
                        storeName: 'Amazon',
                        storeLink: 'https://amazon.com',
                        createdAt: '2024-01-15T10:00:00Z',
                        updatedAt: '2024-01-15T10:00:00Z',
                    },
                ],
            },
            {
                id: '1-2',
                title: 'Acoustic Treatment',
                description: 'Installing acoustic panels and bass traps',
                mediaUrls: ['https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=800'],
                items: [
                    {
                        id: '1-2-1',
                        itemName: 'Acoustic Foam Panels',
                        storeName: 'Sweetwater',
                        storeLink: 'https://sweetwater.com',
                        createdAt: '2024-01-20T10:00:00Z',
                        updatedAt: '2024-01-20T10:00:00Z',
                    },
                ],
            },
        ],
        creator: MOCK_CREATORS[0],
        watchCount: 245,
        isWatching: true,
        updatedAt: '2024-02-15T10:00:00Z',
    },
    {
        id: '2',
        title: 'Gaming setup evolution',
        description:
            'Upgrading my gaming setup step by step. From a basic desk to a full battlestation with RGB everything!',
        coverImageUrl: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800',
        category: 'Gaming',
        milestones: [
            {
                id: '2-1',
                title: 'New Desk & Monitor Arm',
                description: 'Installed a motorized standing desk and dual monitor arms',
                mediaUrls: [
                    'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800',
                    'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800',
                ],
                items: [
                    {
                        id: '2-1-1',
                        itemName: 'Standing Desk',
                        storeName: 'IKEA',
                        storeLink: 'https://ikea.com',
                        createdAt: '2024-01-10T10:00:00Z',
                        updatedAt: '2024-01-10T10:00:00Z',
                    },
                    {
                        id: '2-1-2',
                        itemName: 'Dual Monitor Arm',
                        storeName: 'Amazon',
                        storeLink: 'https://amazon.com',
                        createdAt: '2024-01-12T10:00:00Z',
                        updatedAt: '2024-01-12T10:00:00Z',
                    },
                ],
            },
        ],
        creator: MOCK_CREATORS[1],
        watchCount: 512,
        isWatching: false,
        updatedAt: '2024-02-20T10:00:00Z',
    },
    {
        id: '3',
        title: 'Photography studio build',
        description:
            'Creating a professional photography studio in my garage. Lighting, backdrops, and equipment setup.',
        coverImageUrl: 'https://i.pinimg.com/1200x/9c/4b/0f/9c4b0f7aea32ef8a883733a0a099bb62.jpg',
        category: 'Photography',
        milestones: [
            {
                id: '3-1',
                title: 'Lighting Setup',
                description: 'Installing professional lighting system with softboxes',
                mediaUrls: ['https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=800'],
                items: [
                    {
                        id: '3-1-1',
                        itemName: 'Godox Lighting Kit',
                        storeName: 'B&H Photo',
                        storeLink: 'https://bhphotovideo.com',
                        createdAt: '2024-02-01T10:00:00Z',
                        updatedAt: '2024-02-01T10:00:00Z',
                    },
                ],
            },
        ],
        creator: MOCK_CREATORS[2],
        watchCount: 189,
        isWatching: true,
        updatedAt: '2024-02-25T10:00:00Z',
    },
    {
        id: '4',
        title: 'Woodworking workshop',
        description: 'Setting up a complete woodworking workshop with all the essential tools and workbenches.',
        coverImageUrl: 'https://i.pinimg.com/736x/0d/e9/d5/0de9d5d52499d147a07e838808f971d8.jpg',
        category: 'Woodworking',
        milestones: [
            {
                id: '4-1',
                title: 'Workbench Construction',
                description: 'Built a heavy-duty workbench from scratch',
                mediaUrls: ['https://i.pinimg.com/736x/0d/e9/d5/0de9d5d52499d147a07e838808f971d8.jpg'],
                items: [],
            },
        ],
        creator: MOCK_CREATORS[0],
        watchCount: 342,
        isWatching: false,
        updatedAt: '2024-02-10T10:00:00Z',
    },
    {
        id: '5',
        title: 'Streaming studio setup',
        description: 'Professional streaming setup for content creation. Camera, lighting, sound, and backdrop.',
        coverImageUrl: 'https://i.pinimg.com/736x/0d/15/e6/0d15e6568b87e7b3fd12d8406b64fc92.jpg',
        category: 'Content Creation',
        milestones: [
            {
                id: '5-1',
                title: 'Camera & Audio Setup',
                description: 'Installed DSLR camera and professional microphone',
                mediaUrls: ['https://images.unsplash.com/photo-1614935151651-0bea6508db6b?w=800'],
                items: [
                    {
                        id: '5-1-1',
                        itemName: 'Sony A7III Camera',
                        storeName: 'B&H Photo',
                        storeLink: 'https://bhphotovideo.com',
                        createdAt: '2024-02-05T10:00:00Z',
                        updatedAt: '2024-02-05T10:00:00Z',
                    },
                ],
            },
        ],
        creator: MOCK_CREATORS[1],
        watchCount: 678,
        isWatching: true,
        updatedAt: '2024-02-28T10:00:00Z',
    },
];

export const MOCK_CREDENTIALS = {
    email: 'amoskyalo@gmail.com',
    username: 'amoskyalo',
    password: 'demopass',
};

export const MOCK_LOGIN_RESPONSE = {
    success: true,
    message: 'Login successful',
    loginData: {
        token: 'mock-jwt-token-12345',
        refreshToken: 'mock-refresh-token-67890',
    },
};

export const getMockContentById = (id: string): ContentInterface | undefined => {
    return MOCK_CONTENT.find((content) => content.id === id);
};
