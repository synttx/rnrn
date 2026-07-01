import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { globalStyles, COLORS, FONTS } from '../styles/global';

export default function ProfileScreen() {
  return (
    <ScrollView style={globalStyles.container} contentContainerStyle={localStyles.scrollContent}>
      <View style={localStyles.profileHeader}>
        <View style={localStyles.avatarWrapper}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80' }}
            style={localStyles.avatar}
          />
          <View style={localStyles.statusIndicator} />
        </View>
        <Text style={[FONTS.largeTitle, localStyles.name]}>Jane Doe</Text>
        <Text style={[FONTS.subtitle, localStyles.role]}>Product Designer</Text>
      </View>

      <View style={globalStyles.card}>
        <Text style={[FONTS.title, localStyles.sectionTitle]}>Personal Information</Text>
        <View style={localStyles.infoRow}>
          <Text style={[FONTS.body, localStyles.infoLabel]}>Email</Text>
          <Text style={[FONTS.body, localStyles.infoValue]}>jane.doe@example.com</Text>
        </View>
        <View style={localStyles.infoRow}>
          <Text style={[FONTS.body, localStyles.infoLabel]}>Location</Text>
          <Text style={[FONTS.body, localStyles.infoValue]}>San Francisco, CA</Text>
        </View>
        <View style={localStyles.infoRow}>
          <Text style={[FONTS.body, localStyles.infoLabel]}>Phone</Text>
          <Text style={[FONTS.body, localStyles.infoValue]}>+1 (555) 019-2834</Text>
        </View>
      </View>

      <View style={globalStyles.card}>
        <Text style={[FONTS.title, localStyles.sectionTitle]}>Bio</Text>
        <Text style={[FONTS.body, localStyles.bioText]}>
          Passionate about crafting intuitive user experiences and building modern mobile interfaces.
          Enjoys coffee, photography, and exploring natural trails.
        </Text>
      </View>

      <TouchableOpacity style={[globalStyles.button, localStyles.signOutButton]}>
        <Text style={globalStyles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const localStyles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: COLORS.primary,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.success,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  name: {
    marginBottom: 4,
  },
  role: {
    fontSize: 15,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 16,
    color: COLORS.primary,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoLabel: {
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  infoValue: {
    color: COLORS.text,
  },
  bioText: {
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  signOutButton: {
    backgroundColor: COLORS.error,
  },
});
