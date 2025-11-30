import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MockAd } from '../components/MockAd';

export default function ConnectedScreen() {
    const router = useRouter();
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setDuration(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleDisconnect = () => {
        router.replace('/home');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.statusContainer}>
                    <View style={styles.indicator} />
                    <Text style={styles.statusText}>Connected</Text>
                </View>

                <Text style={styles.timerText}>{formatTime(duration)}</Text>

                <TouchableOpacity style={styles.disconnectButton} onPress={handleDisconnect}>
                    <Text style={styles.disconnectButtonText}>Disconnect</Text>
                </TouchableOpacity>
            </View>

            <MockAd type="banner" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e8f5e9', // Light green bg
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 60,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    indicator: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#4CAF50',
        marginRight: 10,
    },
    statusText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    timerText: {
        fontSize: 48,
        fontWeight: '300',
        color: '#333',
        marginBottom: 50,
        fontVariant: ['tabular-nums'],
    },
    disconnectButton: {
        paddingVertical: 15,
        paddingHorizontal: 40,
        backgroundColor: '#f44336',
        borderRadius: 30,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    disconnectButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
