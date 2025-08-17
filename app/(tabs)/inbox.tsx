import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import MessagesUI from '@/screen_ui/messages';
import NotificationsUI from '@/screen_ui/notifications';
import React from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { TabBar, TabBarProps, TabView } from 'react-native-tab-view';

const routes = [
    { key: 'notifications', title: 'Notifications' },
    { key: 'messages', title: 'Messages' },
];

export default function NotificationsScreen() {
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
                minHeight: 40,
            }}
            indicatorStyle={{
                backgroundColor: '#e65100',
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
                renderScene={({ route }) => {
                    switch (route.key) {
                        case 'notifications':
                            return <NotificationsUI />;
                        case 'messages':
                            return <MessagesUI />;
                        default:
                            return null;
                    }
                }}
                commonOptions={{
                    labelStyle: {
                        fontSize: 16,
                        fontWeight: '600',
                    },
                }}
                // options={{
                //     messages: {
                //         badge: () => (
                //             <View
                //                 style={{
                //                     backgroundColor: 'red',
                //                     width: 10,
                //                     height: 10,
                //                     borderRadius: 10,
                //                     position: 'absolute',
                //                     top: 10,
                //                     right: 30,
                //                 }}
                //             />
                //         ),
                //     },
                // }}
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
