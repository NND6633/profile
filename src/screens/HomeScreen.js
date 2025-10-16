import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import CustomButton from '../components/CustomButton';
import ThemeToggleSwitch from '../components/ThemeToggleSwitch';
import { useTheme } from '../context/ThemeContext';

export default function HomeScreen({ navigation }) {
  const { theme, themeMode } = useTheme();

  // 🎨 Menu items with icons and descriptions
  const menuItems = [
    {
      id: 1,
      title: 'Hồ sơ của tôi',
      icon: '👤',
      description: 'Xem và chỉnh sửa thông tin cá nhân',
      screen: 'Profile',
      // Changed gradient colors to a blue-green theme
      gradient: ['#20B2AA', '#48D1CC'], // LightSeaGreen to MediumTurquoise
    },
    {
      id: 2,
      title: 'Cài đặt',
      icon: '⚙️',
      description: 'Tùy chỉnh ứng dụng theo ý bạn',
      screen: 'Settings',
      // Changed gradient colors to an orange-yellow theme
      gradient: ['#FFA500', '#FFD700'], // Orange to Gold
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background, // Uses theme context for dynamic background
    },
    scrollContent: {
      flexGrow: 1,
      padding: 20,
    },
    headerSection: {
      marginTop: 1,
      marginBottom: 50,
    },
    welcomeText: {
      fontSize: 32,
      fontWeight: '800',
      color: theme.text, // Uses theme context for dynamic text color
      marginBottom: 8,
      letterSpacing: -0.5,
    },
    subtitleText: {
      fontSize: 16,
      color: theme.text, // Uses theme context for dynamic text color
      opacity: 0.6,
      fontWeight: '400',
    },
    themeToggleContainer: {
      marginTop: 5,
      alignItems: 'flex-end',
    },
    menuSection: {
      marginTop: 30,
      gap: 16,
    },
    menuCard: {
      borderRadius: 20,
      overflow: 'hidden',
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
    },
    menuCardInner: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 20,
      minHeight: 100,
    },
    menuIcon: {
      fontSize: 36,
      marginRight: 16,
    },
    menuContent: {
      flex: 1,
    },
    menuTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#FFFFFF', // Stays white for contrast on gradients
      marginBottom: 4,
    },
    menuDescription: {
      fontSize: 14,
      color: '#FFFFFF', // Stays white for contrast on gradients
      opacity: 0.9,
      fontWeight: '400',
    },
    menuArrow: {
      fontSize: 20,
      color: '#FFFFFF', // Stays white for contrast on gradients
      opacity: 0.8,
    },
    statsSection: {
      marginTop: 30,
      // Changed background for stats section
      backgroundColor: themeMode === 'dark' ? '#2C2C2C' : '#F0F8FF', // Dark gray for dark, AliceBlue for light
      borderRadius: 20,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.border,
    },
    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: 24,
      fontWeight: '800',
      color: '#00CED1', // Changed to DarkTurquoise for a fresh look
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: theme.text, // Uses theme context for dynamic text color
      opacity: 0.6,
      fontWeight: '500',
    },
    footer: {
      marginTop: 40,
      alignItems: 'center',
      paddingBottom: 20,
    },
    footerText: {
      fontSize: 12,
      color: theme.text, // Uses theme context for dynamic text color
      opacity: 0.4,
      fontWeight: '400',
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.themeToggleContainer}>
            <ThemeToggleSwitch />
          </View>
          <Text style={styles.welcomeText}>
            Chào mừng bạn! 👋
          </Text>
          <Text style={styles.subtitleText}>
            Quản lý hồ sơ và cài đặt của bạn
          </Text>
          
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>24</Text>
              <Text style={styles.statLabel}>Bài viết</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>1.2</Text>
              <Text style={styles.statLabel}>Theo dõi</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>3.5k</Text>
              <Text style={styles.statLabel}>Đang theo dõi</Text>
            </View>
          </View>
        </View>

        {/* Menu Section */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => navigation.navigate(item.screen)}
            >
              <View style={styles.menuCard}>
                <LinearGradient
                  colors={item.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.menuCardInner}
                >
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                  <View style={styles.menuContent}>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                    <Text style={styles.menuDescription}>
                      {item.description}
                    </Text>
                  </View>
                  <Text style={styles.menuArrow}>›</Text>
                </LinearGradient>
              </View>
            </TouchableOpacity>
          ))}
        </View>        
      </ScrollView>
    </View>
  );
}