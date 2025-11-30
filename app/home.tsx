import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MockAd } from '../components/MockAd';

export default function HomeScreen() {
    const router = useRouter();
    const [connecting, setConnecting] = useState(false);

    const handleConnect = () => {
        setConnecting(true);
        // Simulate connection delay
        setTimeout(() => {
            setConnecting(false);
            router.replace('/connected');
        }, 2000);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>VPN App</Text>

                <TouchableOpacity
                    style={styles.connectButton}
                    onPress={handleConnect}
                    disabled={connecting}
                >
                    {connecting ? (
                        <ActivityIndicator color="#fff" size="large" />
                    ) : (
                        <Text style={styles.connectButtonText}>Connect</Text>
                    )}
                </TouchableOpacity>

                {connecting && <Text style={styles.statusText}>Connecting...</Text>}
            </View>

            <MockAd type="banner" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 60, // Space for banner
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 50,
        color: '#333',
    },
    connectButton: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.30,
        shadowRadius: 4.65,
        elevation: 8,
    },
    connectButtonText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    statusText: {
        marginTop: 20,
        fontSize: 16,
        color: '#666',
    },
});
