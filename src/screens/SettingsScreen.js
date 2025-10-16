import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ThemeToggleSwitch from '../components/ThemeToggleSwitch';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { theme, themeMode } = useTheme();

  // We move inline styles to a StyleSheet for better organization
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      padding: 24, // Add some padding for better spacing
    },
    header: {
      marginBottom: 40,
      marginTop: 20,
    },
    title: {
      fontSize: 32,
      fontWeight: '800',
      color: theme.text,
      letterSpacing: -0.5,
    },
    subtitle: {
      fontSize: 16,
      color: theme.text,
      opacity: 0.6,
      marginTop: 8,
    },
    settingsCard: {
      // Changed to a card-like design
      backgroundColor: themeMode === 'dark' ? '#2C3E50' : '#F5F5F5', // Slate in dark, soft gray in light
      borderRadius: 16,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.border,
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    settingLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.text,
    },
  });

  return (
    <View style={styles.container}>
      {/* Added a header section for a more structured look */}
      <View style={styles.header}>
        <Text style={styles.title}>Cài đặt</Text>
        <Text style={styles.subtitle}>Tùy chỉnh giao diện ứng dụng</Text>
      </View>

      {/* Settings are now inside a styled card */}
      <View style={styles.settingsCard}>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Giao diện Sáng/Tối</Text>
          <ThemeToggleSwitch />
        </View>
      </View>
    </View>
  );
}