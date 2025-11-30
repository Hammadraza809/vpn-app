import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Dimensions } from 'react-native';

interface MockAdProps {
  type: 'banner' | 'interstitial';
  onAdClosed?: () => void;
  visible?: boolean;
}

const { width } = Dimensions.get('window');

export const MockAd: React.FC<MockAdProps> = ({ type, onAdClosed, visible }) => {
  const [interstitialVisible, setInterstitialVisible] = useState(false);

  useEffect(() => {
    if (type === 'interstitial' && visible) {
      setInterstitialVisible(true);
    }
  }, [type, visible]);

  const closeInterstitial = () => {
    setInterstitialVisible(false);
    if (onAdClosed) {
      onAdClosed();
    }
  };

  if (type === 'banner') {
    return (
      <View style={styles.bannerContainer}>
        <Text style={styles.adText}>Mock Banner Ad</Text>
        <Text style={styles.adSubText}>This is a simulated ad space</Text>
      </View>
    );
  }

  if (type === 'interstitial') {
    return (
      <Modal
        animationType="slide"
        transparent={false}
        visible={interstitialVisible}
        onRequestClose={closeInterstitial}
      >
        <View style={styles.interstitialContainer}>
          <View style={styles.adContent}>
            <Text style={styles.interstitialTitle}>Mock Interstitial Ad</Text>
            <Text style={styles.interstitialText}>
              This is a full screen ad.
            </Text>
            <View style={styles.adPlaceholder} />
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={closeInterstitial}>
            <Text style={styles.closeButtonText}>Close Ad</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  bannerContainer: {
    width: '100%',
    height: 60,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    position: 'absolute',
    bottom: 0,
  },
  adText: {
    fontWeight: 'bold',
    color: '#555',
  },
  adSubText: {
    fontSize: 10,
    color: '#777',
  },
  interstitialContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  adContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  interstitialTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  interstitialText: {
    fontSize: 16,
    marginBottom: 40,
    textAlign: 'center',
  },
  adPlaceholder: {
    width: width - 60,
    height: 300,
    backgroundColor: '#ddd',
    borderRadius: 10,
  },
  closeButton: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
