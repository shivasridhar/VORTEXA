import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, RiskColors } from '../../constants/theme';
import { SafetyAlert } from '../../types/health';

interface AlertCardProps {
  alert: SafetyAlert;
  onDismiss?: () => void;
  isDark?: boolean;
}

const alertTypeLabels = {
  drug_interaction: 'Drug Interaction',
  duplicate_medication: 'Duplicate Medication',
  allergy_conflict: 'Allergy Conflict',
  dosage_warning: 'Dosage Warning',
};

const alertTypeIcons = {
  drug_interaction: 'swap-horizontal' as const,
  duplicate_medication: 'copy-outline' as const,
  allergy_conflict: 'warning' as const,
  dosage_warning: 'alert-circle' as const,
};

export function AlertCard({ alert, onDismiss, isDark = true }: AlertCardProps) {
  const [expanded, setExpanded] = useState(false);
  const colors = isDark ? Colors.dark : Colors.light;
  const severityColor = RiskColors[alert.severity];

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: `${severityColor}30` }]}>
      {/* Severity bar */}
      <View style={[styles.severityBar, { backgroundColor: severityColor }]} />

      <View style={styles.content}>
        {/* Header */}
        <TouchableOpacity onPress={() => setExpanded(!expanded)} activeOpacity={0.9}>
          <View style={styles.header}>
            <View style={[styles.iconBg, { backgroundColor: `${severityColor}20` }]}>
              <Ionicons name={alertTypeIcons[alert.type]} size={18} color={severityColor} />
            </View>
            <View style={styles.headerText}>
              <View style={styles.typeRow}>
                <Text style={[styles.typeLabel, { color: severityColor }]}>
                  {alertTypeLabels[alert.type]}
                </Text>
                <View style={[styles.severityChip, { backgroundColor: `${severityColor}20` }]}>
                  <Text style={[styles.severityText, { color: severityColor }]}>
                    {alert.severity.toUpperCase()}
                  </Text>
                </View>
              </View>
              <Text style={[styles.title, { color: colors.text }]}>{alert.title}</Text>
            </View>
            <Ionicons
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={colors.textMuted}
            />
          </View>
        </TouchableOpacity>

        {/* Description (always visible) */}
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={expanded ? undefined : 2}>
          {alert.description}
        </Text>

        {/* Expanded content */}
        {expanded && (
          <View style={styles.expandedContent}>
            {/* Medications involved */}
            {alert.medications && (
              <View style={[styles.medBox, { backgroundColor: colors.surface2 }]}>
                <Text style={[styles.medLabel, { color: colors.textMuted }]}>Medications Involved</Text>
                <View style={styles.medList}>
                  {alert.medications.map((med, idx) => (
                    <View key={idx} style={styles.medItem}>
                      <View style={[styles.medDot, { backgroundColor: severityColor }]} />
                      <Text style={[styles.medText, { color: colors.text }]}>{med}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Recommendation */}
            <View style={[styles.recommendBox, { backgroundColor: `${Colors.primary}12`, borderColor: `${Colors.primary}25` }]}>
              <Ionicons name="bulb-outline" size={14} color={Colors.primary} />
              <Text style={[styles.recommendText, { color: Colors.primary }]}>
                {alert.recommendation}
              </Text>
            </View>
          </View>
        )}

        {/* Dismiss */}
        <TouchableOpacity style={styles.dismissRow} onPress={onDismiss} activeOpacity={0.7}>
          <Ionicons name="close-circle-outline" size={14} color={colors.textMuted} />
          <Text style={[styles.dismissText, { color: colors.textMuted }]}>Dismiss</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
    overflow: 'hidden',
  },
  severityBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: 14,
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typeLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  severityChip: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  severityText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  description: {
    fontSize: 12,
    lineHeight: 18,
  },
  expandedContent: {
    gap: 10,
  },
  medBox: {
    padding: 12,
    borderRadius: 10,
    gap: 8,
  },
  medLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  medList: {
    gap: 6,
  },
  medItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  medDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  medText: {
    fontSize: 13,
    fontWeight: '500',
  },
  recommendBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  recommendText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '500',
  },
  dismissRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-end',
    marginTop: 2,
  },
  dismissText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
