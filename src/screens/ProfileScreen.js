import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useProfile } from '../context/ProfileContext';
import { useTheme } from '../context/ThemeContext';
import ProfileCard from '../components/ProfileCard';
import CustomButton from '../components/CustomButton';

export default function ProfileScreen({ navigation }) {
  const { profile } = useProfile();
  const { theme, themeMode } = useTheme();

  // 🎯 Profile stats data
  const stats = [
    { label: 'Bài viết', value: '24', icon: '📝' },
    { label: 'Theo dõi', value: '1.2K', icon: '👥' },
    { label: 'Lượt thích', value: '3.5K', icon: '❤️' },
  ];
  // 🏆 Achievements/Badges
  const achievements = [
    { id: 1, icon: '⚛️', title: 'React Rookie', unlocked: true },
    { id: 2, icon: '🧠', title: 'Hook Master', unlocked: true },
    { id: 3, icon: '🚀', title: 'Performance Booster', unlocked: false },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    scrollContent: {
      flexGrow: 1,
      paddingBottom: 30,
    },
    headerGradient: {
      height: 200,
      justifyContent: 'flex-end',
      paddingBottom: 60,
    },
    profileSection: {
      alignItems: 'center',
      marginTop: -50,
      paddingHorizontal: 20,
    },
    avatarContainer: {
      position: 'relative',
      marginBottom: 16,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      borderWidth: 4,
      borderColor: theme.background,
      backgroundColor: themeMode === 'dark' ? '#2A2A2A' : '#E5E7EB',
    },
    avatarBadge: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      // Changed badge color to match the new theme
      backgroundColor: '#14B8A6', // Teal color
      width: 28,
      height: 28,
      borderRadius: 14,
      borderWidth: 3,
      borderColor: theme.background,
      justifyContent: 'center',
      alignItems: 'center',
    },
    badgeText: {
      fontSize: 12,
    },
    nameText: {
      fontSize: 24,
      fontWeight: '800',
      color: theme.text,
      marginBottom: 6,
      letterSpacing: -0.3,
    },
    bioText: {
      fontSize: 15,
      color: theme.text,
      opacity: 0.7,
      textAlign: 'center',
      lineHeight: 22,
      marginBottom: 20,
      paddingHorizontal: 30,
    },
    statsContainer: {
      flexDirection: 'row',
      // Changed card background for a softer look
      backgroundColor: themeMode === 'dark' ? '#1E293B' : '#F8FAFC', // Slate colors
      borderRadius: 16,
      padding: 20,
      marginHorizontal: 20,
      marginTop: 20,
      borderWidth: 1,
      borderColor: theme.border,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
      gap: 8,
    },
    statDivider: {
      width: 1,
      backgroundColor: theme.border,
      marginHorizontal: 0,
    },
    statIcon: {
      fontSize: 20,
    },
    statValue: {
      fontSize: 20,
      fontWeight: '800',
      // Changed stat value color to be the accent color
      color: '#14B8A6', // Teal accent
    },
    statLabel: {
      fontSize: 12,
      color: theme.text,
      opacity: 0.6,
      fontWeight: '500',
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: theme.text,
      marginHorizontal: 20,
      marginTop: 30,
      marginBottom: 16,
    },
    achievementsContainer: {
      paddingHorizontal: 20,
      gap: 12,
    },
    achievementCard: {
      flexDirection: 'row',
      alignItems: 'center',
      // Changed card background to match stats container
      backgroundColor: themeMode === 'dark' ? '#1E293B' : '#F8FAFC', // Slate colors
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: theme.border,
      gap: 12,
    },
    achievementCardLocked: {
      opacity: 0.4,
    },
    achievementIcon: {
      fontSize: 32,
      width: 40,
      textAlign: 'center',
    },
    achievementText: {
      flex: 1,
      fontSize: 15,
      fontWeight: '600',
      color: theme.text,
    },
    achievementBadge: {
      // Changed unlocked badge color to the new accent color
      backgroundColor: '#14B8A6', // Teal color
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
    },
    achievementBadgeText: {
      color: '#FFFFFF',
      fontSize: 11,
      fontWeight: '700',
    },
    lockedBadge: {
      backgroundColor: theme.border,
    },
    editButton: {
      marginHorizontal: 20,
      marginTop: 20,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Gradient - Changed to a Teal/Cyan theme */}
        <LinearGradient
          colors={['#14B8A6', '#0891B2']} // Teal to Cyan gradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        />

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            {profile.avatar ? (
              <Image
                source={{ uri: profile.avatar }}
                style={styles.avatar}
              />
            ) : (
              <View style={styles.avatar}>
                <Text style={{ fontSize: 40, textAlign: 'center', marginTop: 20 }}>
                  👤
                </Text>
              </View>
            )}
            <View style={styles.avatarBadge}>
              <Text style={styles.badgeText}>✓</Text>
            </View>
          </View>

          <Text style={styles.nameText}>{profile.name}</Text>
          <Text style={styles.bioText}>{profile.bio}</Text>
        </View>

        {/* Stats Container */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <React.Fragment key={stat.label}>
              <View style={styles.statItem}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
              {index < stats.length - 1 && (
                <View style={styles.statDivider} />
              )}
            </React.Fragment>
          ))}
        </View>

        {/* Achievements */}
        <Text style={styles.sectionTitle}>Thành tích 🏆</Text>
        <View style={styles.achievementsContainer}>
          {achievements.map((achievement) => (
            <View
              key={achievement.id}
              style={[
                styles.achievementCard,
                !achievement.unlocked && styles.achievementCardLocked,
              ]}
            >
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <Text style={styles.achievementText}>{achievement.title}</Text>
              <View
                style={[
                  styles.achievementBadge,
                  !achievement.unlocked && styles.lockedBadge,
                ]}
              >
                <Text style={styles.achievementBadgeText}>
                  {achievement.unlocked ? 'Đã mở' : '🔒'}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Edit Profile Button */}
        <View style={styles.editButton}>
          <CustomButton
            title="✏️ Chỉnh sửa hồ sơ"
            onPress={() => navigation.navigate('EditProfile')}
          />
        </View>
      </ScrollView>
    </View>
  );
}