import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import { globalStyles, COLORS, FONTS } from '../styles/global';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={globalStyles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=600&auto=format&fit=crop&q=80' }}
        style={localStyles.heroBanner}
        imageStyle={localStyles.heroImage}
      >
        <Text style={[FONTS.largeTitle, localStyles.heroTitle]}>Welcome Back</Text>
        <Text style={[FONTS.subtitle, localStyles.heroSubtitle]}>Explore your dashboard</Text>
      </ImageBackground>

      <View style={[globalStyles.card, localStyles.cardSpacing]}>
        <Text style={[FONTS.title, localStyles.sectionHeader]}>Quick Statistics</Text>
        <View style={localStyles.statsGrid}>
          <View style={localStyles.statItem}>
            <Text style={localStyles.statValue}>12</Text>
            <Text style={[FONTS.caption, localStyles.statLabel]}>Active Orders</Text>
          </View>
          <View style={localStyles.statItem}>
            <Text style={localStyles.statValue}>4</Text>
            <Text style={[FONTS.caption, localStyles.statLabel]}>Wishlist Items</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[globalStyles.button, localStyles.navigationButton]}
        onPress={() => router.push('/profile')}
      >
        <Text style={globalStyles.buttonText}>View Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const localStyles = StyleSheet.create({
  heroBanner: {
    height: 180,
    width: '100%',
    justifyContent: 'center',
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
  },
  heroImage: {
    borderRadius: 16,
    opacity: 0.85,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 26,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginTop: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  cardSpacing: {
    padding: 20,
  },
  sectionHeader: {
    fontSize: 18,
    marginBottom: 16,
    color: COLORS.primary,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    marginHorizontal: 4,
    backgroundColor: COLORS.background,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statLabel: {
    marginTop: 4,
    textAlign: 'center',
  },
  navigationButton: {
    marginTop: 'auto',
    marginBottom: 16,
  },
});
