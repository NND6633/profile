import React from 'react';
import { Switch, View, Text } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggleSwitch() {
  const { themeMode, toggleTheme } = useTheme();

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
      <Text style={{ marginRight: 8 }}>
        {themeMode === 'light' ? '🌞 Light' : '🌙 Dark'}
      </Text>
      <Switch
        value={themeMode === 'dark'}
        onValueChange={toggleTheme}
        thumbColor={themeMode === 'dark' ? '#0A84FF' : '#f4f3f4'}
      />
    </View>
  );
}
