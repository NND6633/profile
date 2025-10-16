import React from 'react';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Platform, StatusBar } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useTheme } from '../context/ThemeContext';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { themeMode } = useTheme();

  // 🎨 Enhanced Dark Theme với màu sắc hiện đại
  const enhancedDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: '#6366F1', // Indigo modern
      background: '#0F0F0F',
      card: '#1A1A1A',
      text: '#F5F5F5',
      border: '#2A2A2A',
      notification: '#6366F1',
    },
  };

  // 🎨 Enhanced Light Theme với màu sắc tinh tế
  const enhancedLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: '#6366F1', // Indigo modern
      background: '#F8F9FA',
      card: '#FFFFFF',
      text: '#1F2937',
      border: '#E5E7EB',
      notification: '#6366F1',
    },
  };

  const navigationTheme = themeMode === 'dark' ? enhancedDarkTheme : enhancedLightTheme;

  // 🎯 Screen options với animation và style nâng cao
  const getScreenOptions = () => ({
    headerStyle: {
      backgroundColor: navigationTheme.colors.card,
      elevation: 0,
      shadowOpacity: 0,
      borderBottomWidth: 1,
      borderBottomColor: navigationTheme.colors.border,
    },
    headerTintColor: navigationTheme.colors.primary,
    headerTitleStyle: {
      fontWeight: '700',
      fontSize: 18,
      color: navigationTheme.colors.text,
    },
    headerShadowVisible: false,
    headerBackTitleVisible: false,
    contentStyle: {
      backgroundColor: navigationTheme.colors.background,
    },
    animation: 'slide_from_right',
    animationDuration: 300,
  });

  return (
    <>
      <StatusBar
        barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={navigationTheme.colors.background}
      />
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={getScreenOptions}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: '🏠 Trang chủ',
              headerLargeTitle: true,
              headerStyle: {
                backgroundColor: navigationTheme.colors.background,
              },
            }}
          />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              title: '👤 Hồ sơ',
              headerBackTitle: 'Quay lại',
            }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{
              title: '✏️ Chỉnh sửa hồ sơ',
              headerBackTitle: 'Hủy',
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              title: '⚙️ Cài đặt',
              headerBackTitle: 'Quay lại',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}