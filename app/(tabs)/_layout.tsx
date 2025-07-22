import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

export default function TabLayout() {
    const colorScheme = useColorScheme();
    const backgroundColor = useThemeColor({}, 'background');
    const color = useThemeColor({}, 'text');

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
                tabBarButton: HapticTab,
                tabBarBackground: TabBarBackground,
                tabBarStyle: Platform.select({
                    ios: {
                        position: 'absolute',
                    },
                    default: {},
                }),
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Discover',
                    headerTitleAlign: 'left',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
                    headerRight: () => <IconSymbol name="magnifyingglass" size={24} color={color} />,
                    headerRightContainerStyle: {
                        paddingRight: 16,
                    },
                    headerShadowVisible: false,
                    headerTitleStyle: {
                        fontSize: 24,
                    },
                    headerStyle: {
                        backgroundColor: backgroundColor,
                    },
                }}
            />
            <Tabs.Screen
                name="community"
                options={{
                    title: 'Community',
                    headerTitleAlign: 'left',
                    headerShadowVisible: false,
                    headerStyle: {
                        backgroundColor: backgroundColor,
                    },
                    headerTitleStyle: {
                        fontSize: 24,
                    },
                    tabBarIcon: ({ color }) => <IconSymbol size={34} name="person.3.fill" color={color} />,
                    headerRight: () => <IconSymbol name="magnifyingglass" size={24} color={color} />,
                    headerRightContainerStyle: {
                        paddingRight: 16,
                    },
                }}
            />
            <Tabs.Screen
                name="create"
                options={{
                    title: 'Create',
                    headerShown: false,
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="plus.square.fill" color={color} />,
                }}
            />
            <Tabs.Screen
                name="notifications"
                options={{
                    title: 'Notifications',
                    tabBarBadge: 12,
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="bell.fill" color={color} />,
                }}
            />
            <Tabs.Screen
                name="account"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.fill" color={color} />,
                }}
            />
        </Tabs>
    );
}
