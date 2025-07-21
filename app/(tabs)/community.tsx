import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import CommunityScreenUI from '@/screen_ui/community';
import React from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { TabBar, TabBarProps, TabView } from 'react-native-tab-view';

const routes = [
    { key: 'all', title: 'All' },
    { key: 'gaming', title: 'Gaming' },
    { key: 'coding', title: 'Coding' },
    { key: 'podcast', title: 'Podcast' },
    { key: 'marketplace', title: 'Marketplace' },
    { key: 'giveaway', title: 'Giveaways' },
    { key: 'qa', title: 'Q&A' },
];

export default function CommunityScreen() {
    const layout = useWindowDimensions();
    const [index, setIndex] = React.useState(0);
    const backgroundColor = useThemeColor({}, 'background');
    const color = useThemeColor({}, 'text');
    const textDisabledColor = useThemeColor({}, 'textDisabledColor');

    const renderTabBar = (props: TabBarProps<any>) => (
        <TabBar
            {...props}
            scrollEnabled={true}
            style={{
                backgroundColor,
                shadowOpacity: 0.1,
                elevation: 1,
                paddingHorizontal: 0,
            }}
            contentContainerStyle={{
                paddingHorizontal: 16,
            }}
            tabStyle={{
                paddingVertical: 0,
                paddingHorizontal: 0,
                width: 'auto',
                minHeight: 40,
            }}
            indicatorStyle={{
                backgroundColor: '#ed6c02',
                height: 3,
            }}
            activeColor={color}
            inactiveColor={textDisabledColor}
            gap={8}
        />
    );

    return (
        <ThemedView style={styles.container}>
            <TabView
                navigationState={{ index, routes }}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                renderTabBar={renderTabBar}
                renderScene={({ route }) => <CommunityScreenUI screen={route.key} />}
                commonOptions={{
                    labelStyle: {
                        fontSize: 16,
                        fontWeight: '600',
                    },
                }}
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    tabText: {
        fontSize: 16,
        color: '#666',
    },
    activeTabText: {
        color: '#007AFF',
        fontWeight: '600',
    },
});
