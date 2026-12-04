import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Radius, Shadows } from '../../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  gradient?: readonly [string, string];
  variant?: 'default' | 'elevated' | 'outlined' | 'glass';
  isDark?: boolean;
}

export function Card({ children, style, gradient, variant = 'default', isDark = true }: CardProps) {
  const colors = isDark ? Colors.dark : Colors.light;

  if (gradient) {
    return (
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.base, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  const variantStyle: ViewStyle = {
    default: { backgroundColor: colors.surface },
    elevated: { backgroundColor: colors.surface2, ...Shadows.md },
    outlined: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.border },
    glass: {
      backgroundColor: isDark ? 'rgba(17, 24, 39, 0.7)' : 'rgba(255,255,255,0.7)',
      borderWidth: 1,
      borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
    },
  }[variant];

  return (
    <View style={[styles.base, variantStyle, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.lg,
    padding: 16,
    overflow: 'hidden',
  },
});
