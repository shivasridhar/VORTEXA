import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/theme';

interface AvatarProps {
  name: string;
  size?: number;
  style?: ViewStyle;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

const avatarColors = [
  ['#3B82F6', '#6366F1'],
  ['#10B981', '#06B6D4'],
  ['#F59E0B', '#F97316'],
  ['#8B5CF6', '#EC4899'],
];

export function Avatar({ name, size = 44, style }: AvatarProps) {
  const colorIdx = name.charCodeAt(0) % avatarColors.length;
  const [bg1, bg2] = avatarColors[colorIdx];
  const fontSize = size * 0.38;

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg1,
        },
        style,
      ]}
    >
      <Text style={[styles.initials, { fontSize, color: '#fff' }]}>
        {getInitials(name)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
