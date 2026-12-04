import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, RecordColors } from '../../constants/theme';
import { TimelineEvent } from '../../types/health';

interface TimelineItemProps {
  event: TimelineEvent;
  isFirst?: boolean;
  isLast?: boolean;
  isDark?: boolean;
}

export function TimelineItem({ event, isFirst = false, isLast = false, isDark = true }: TimelineItemProps) {
  const colors = isDark ? Colors.dark : Colors.light;
  const accentColor = RecordColors[event.type];

  return (
    <View style={styles.container}>
      {/* Timeline column */}
      <View style={styles.timelineCol}>
        {!isFirst && <View style={[styles.line, { backgroundColor: colors.border }]} />}
        <View style={[styles.dot, { backgroundColor: accentColor, shadowColor: accentColor }]}>
          <Ionicons name={event.icon as any} size={12} color="#fff" />
        </View>
        {!isLast && <View style={[styles.lineBottom, { backgroundColor: colors.border }]} />}
      </View>

      {/* Card */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardHeader}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {event.title}
          </Text>
          <Text style={[styles.date, { color: accentColor }]}>{event.date}</Text>
        </View>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]} numberOfLines={2}>
          {event.subtitle}
        </Text>
        <View style={styles.hospitalRow}>
          <Ionicons name="business-outline" size={11} color={colors.textMuted} />
          <Text style={[styles.hospital, { color: colors.textMuted }]}>{event.hospital}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 14,
    paddingHorizontal: 20,
  },
  timelineCol: {
    alignItems: 'center',
    width: 28,
  },
  line: {
    width: 2,
    height: 14,
  },
  lineBottom: {
    width: 2,
    flex: 1,
    minHeight: 12,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  card: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    gap: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
    letterSpacing: -0.2,
  },
  date: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 18,
  },
  hospitalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  hospital: {
    fontSize: 11,
  },
});
