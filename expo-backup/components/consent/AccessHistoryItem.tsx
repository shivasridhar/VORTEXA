import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, RiskColors } from '../../constants/theme';
import { AccessHistory, RecordType } from '../../types/health';

interface AccessHistoryItemProps {
  item: AccessHistory;
  isLast?: boolean;
  isDark?: boolean;
}

const recordLabels: Partial<Record<RecordType, string>> = {
  prescription: 'Rx',
  lab_report: 'Lab',
  scan: 'Scan',
  diagnosis: 'Dx',
  allergy: 'Allergy',
  vaccination: 'Vax',
};

const statusConfig = {
  active: { color: Colors.success, label: 'Active', icon: 'radio-button-on' as const },
  expired: { color: Colors.dark.textMuted, label: 'Expired', icon: 'time-outline' as const },
  revoked: { color: Colors.danger, label: 'Revoked', icon: 'ban-outline' as const },
};

export function AccessHistoryItem({ item, isLast = false, isDark = true }: AccessHistoryItemProps) {
  const colors = isDark ? Colors.dark : Colors.light;
  const status = statusConfig[item.status];

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <View style={styles.container}>
      {/* Timeline dot */}
      <View style={styles.timelineCol}>
        <View style={[styles.dot, { backgroundColor: status.color }]}>
          <Ionicons name={status.icon} size={10} color="#fff" />
        </View>
        {!isLast && <View style={[styles.line, { backgroundColor: colors.border }]} />}
      </View>

      {/* Card */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.hospitalInfo}>
            <Text style={[styles.hospital, { color: colors.text }]} numberOfLines={1}>
              {item.hospitalName}
            </Text>
            <Text style={[styles.doctor, { color: colors.textSecondary }]}>{item.doctorName}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: `${status.color}20`, borderColor: `${status.color}30` }]}>
            <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
          </View>
        </View>

        {/* Reason */}
        <Text style={[styles.reason, { color: colors.textSecondary }]} numberOfLines={2}>
          {item.reason}
        </Text>

        {/* Records accessed */}
        <View style={styles.recordsRow}>
          {item.recordsAccessed.map((r) => (
            <View key={r} style={[styles.recordChip, { backgroundColor: colors.surface2 }]}>
              <Text style={[styles.recordChipText, { color: colors.textSecondary }]}>
                {recordLabels[r] ?? r}
              </Text>
            </View>
          ))}
        </View>

        {/* Dates */}
        <View style={styles.datesRow}>
          <View style={styles.dateItem}>
            <Ionicons name="log-in-outline" size={11} color={colors.textMuted} />
            <Text style={[styles.dateText, { color: colors.textMuted }]}>{formatDate(item.accessedAt)}</Text>
          </View>
          <View style={[styles.dateSep, { backgroundColor: colors.border }]} />
          <View style={styles.dateItem}>
            <Ionicons name="log-out-outline" size={11} color={colors.textMuted} />
            <Text style={[styles.dateText, { color: colors.textMuted }]}>{formatDate(item.expiresAt)}</Text>
          </View>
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
    width: 24,
    paddingTop: 4,
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: 4,
    marginBottom: -4,
  },
  card: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  hospitalInfo: {
    flex: 1,
    gap: 2,
  },
  hospital: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  doctor: {
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  reason: {
    fontSize: 12,
    lineHeight: 17,
  },
  recordsRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  recordChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  recordChipText: {
    fontSize: 11,
    fontWeight: '500',
  },
  datesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 2,
  },
  dateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 11,
  },
  dateSep: {
    width: 1,
    height: 12,
  },
});
