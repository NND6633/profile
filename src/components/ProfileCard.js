import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function ProfileCard({ name, bio, avatar }) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.primary },
      ]}
    >
      <Image source={{ uri: avatar }} style={styles.avatar} />
      <Text style={[styles.name, { color: theme.text }]}>{name}</Text>
      <Text style={[styles.bio, { color: theme.text }]}>{bio}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginVertical: 10,
    width: '85%',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  bio: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
});
