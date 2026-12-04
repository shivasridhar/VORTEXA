import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../ui/Card';
import { VerifiedBadge, Badge } from '../ui/Badge';
import { Colors, RecordColors, RecordIcons } from '../../constants/theme';
import { HealthRecord, RecordType } from '../../types/health';

interface RecordCardProps {
  record: HealthRecord;
  onPress?: () => void;
  isDark?: boolean;
}

const recordTypeLabels: Record<RecordType, string> = {
  prescription: 'Prescription',
  lab_report: 'Lab Report',
  scan: 'Scan',
  diagnosis: 'Diagnosis',
  allergy: 'Allergy',
  vaccination: 'Vaccination',
};

export function RecordCard({ record, onPress, isDark = true }: RecordCardProps) {
  const colors = isDark ? Colors.dark : Colors.light;
  const accentColor = RecordColors[record.type];
  const iconName = RecordIcons[record.type] as any;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
      <Card variant="elevated" isDark={isDark} style={styles.card}>
        {/* Left accent bar */}
        <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

        <View style={styles.content}>
          {/* Icon + type */}
          <View style={styles.header}>
            <View style={[styles.iconBg, { backgroundColor: `${accentColor}20` }]}>
              <Ionicons name={iconName} size={18} color={accentColor} />
            </View>
            <View style={styles.typeRow}>
              <Text style={[styles.typeLabel, { color: accentColor }]}>
                {recordTypeLabels[record.type]}
              </Text>
              {record.verified && <VerifiedBadge />}
            </View>
          </View>

          {/* Title */}
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {record.title}
          </Text>

          {/* Hospital + Doctor */}
          <View style={styles.meta}>
            <Ionicons name="business-outline" size={13} color={colors.textMuted} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]} numberOfLines={1}>
              {record.hospital}
            </Text>
            <Text style={[styles.dot, { color: colors.textMuted }]}>·</Text>
            <Text style={[styles.metaText, { color: colors.textMuted }]}>{record.date}</Text>
          </View>

          {/* Summary */}
          {record.summary && (
            <Text style={[styles.summary, { color: colors.textMuted }]} numberOfLines={2}>
              {record.summary}
            </Text>
          )}

          {/* Tags */}
          {record.tags && record.tags.length > 0 && (
            <View style={styles.tags}>
              {record.tags.map((tag) => (
                <Badge key={tag} label={tag} variant="default" size="sm" />
              ))}
            </View>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 0,
    marginBottom: 12,
    overflow: 'hidden',
  },
  accentBar: {
    width: 4,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  content: {
    flex: 1,
    padding: 14,
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBg: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  typeLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '400',
  },
  dot: {
    fontSize: 12,
  },
  summary: {
    fontSize: 12,
    lineHeight: 18,
  },
  tags: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
});
