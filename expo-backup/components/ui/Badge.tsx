import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Radius } from '../../constants/theme';
import { RiskLevel } from '../../types/health';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'teal';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string; border: string }> = {
  default: { bg: 'rgba(59,130,246,0.15)', text: Colors.primary, border: 'rgba(59,130,246,0.3)' },
  success: { bg: 'rgba(16,185,129,0.15)', text: Colors.success, border: 'rgba(16,185,129,0.3)' },
  warning: { bg: 'rgba(245,158,11,0.15)', text: Colors.warning, border: 'rgba(245,158,11,0.3)' },
  danger: { bg: 'rgba(239,68,68,0.15)', text: Colors.danger, border: 'rgba(239,68,68,0.3)' },
  info: { bg: 'rgba(6,182,212,0.15)', text: Colors.health, border: 'rgba(6,182,212,0.3)' },
  purple: { bg: 'rgba(139,92,246,0.15)', text: Colors.purple, border: 'rgba(139,92,246,0.3)' },
  teal: { bg: 'rgba(20,184,166,0.15)', text: Colors.teal, border: 'rgba(20,184,166,0.3)' },
};

export function Badge({ label, variant = 'default', size = 'sm', style }: BadgeProps) {
  const vc = variantColors[variant];
  return (
    <View
      style={[
        styles.badge,
        size === 'md' && styles.badgeMd,
        { backgroundColor: vc.bg, borderColor: vc.border },
        style,
      ]}
    >
      <Text style={[styles.label, size === 'md' && styles.labelMd, { color: vc.text }]}>
        {label}
      </Text>
    </View>
  );
}

export function VerifiedBadge() {
  return (
    <View style={styles.verified}>
      <Text style={styles.verifiedText}>✓ Verified</Text>
    </View>
  );
}

export function riskToVariant(risk: RiskLevel): BadgeVariant {
  const map: Record<RiskLevel, BadgeVariant> = {
    low: 'success',
    medium: 'warning',
    high: 'danger',
    critical: 'danger',
  };
  return map[risk];
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeMd: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  labelMd: {
    fontSize: 13,
  },
  verified: {
    backgroundColor: 'rgba(16,185,129,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16,185,129,0.3)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.success,
    letterSpacing: 0.3,
  },
});
