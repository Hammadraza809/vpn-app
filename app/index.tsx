import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { MockAd } from '../components/MockAd';

export default function LoadingScreen() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [showAd, setShowAd] = useState(false);

    useEffect(() => {
        // Simulate checking connections
        const timer = setTimeout(() => {
            setLoading(false);
            setShowAd(true);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const handleAdClosed = () => {
        setShowAd(false);
        router.replace('/home');
    };

    return (
        <View style={styles.container}>
            {loading && (
                <>
                    <ActivityIndicator size="large" color="#0000ff" />
                    <Text style={styles.text}>Checking necessary connections...</Text>
                </>
            )}
            <MockAd
                type="interstitial"
                visible={showAd}
                onAdClosed={handleAdClosed}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        marginTop: 20,
        fontSize: 16,
        color: '#333',
    },
});
