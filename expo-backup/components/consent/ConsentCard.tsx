import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Card } from '../ui/Card';
import { Badge, riskToVariant } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Colors, RiskColors } from '../../constants/theme';
import { ConsentRequest, RecordType } from '../../types/health';

interface ConsentCardProps {
  consent: ConsentRequest;
  onApprove?: () => void;
  onReject?: () => void;
  isDark?: boolean;
}

const recordLabels: Record<RecordType, string> = {
  prescription: 'Prescriptions',
  lab_report: 'Lab Reports',
  scan: 'Scans',
  diagnosis: 'Diagnoses',
  allergy: 'Allergies',
  vaccination: 'Vaccinations',
};

export function ConsentCard({ consent, onApprove, onReject, isDark = true }: ConsentCardProps) {
  const router = useRouter();
  const colors = isDark ? Colors.dark : Colors.light;
  const riskColor = RiskColors[consent.riskLevel];

  const handleApprove = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onApprove?.();
  };

  const handleReject = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    onReject?.();
  };

  return (
    <TouchableOpacity
      onPress={() => router.push(`/consent/${consent.id}`)}
      activeOpacity={0.9}
      style={styles.wrapper}
    >
      <Card variant="elevated" isDark={isDark} style={styles.card}>
        {/* Risk indicator strip */}
        <View style={[styles.riskStrip, { backgroundColor: `${riskColor}25`, borderBottomColor: `${riskColor}30` }]}>
          <View style={[styles.riskDot, { backgroundColor: riskColor }]} />
          <Text style={[styles.riskLabel, { color: riskColor }]}>
            Risk Level: {consent.riskLevel.toUpperCase()}
          </Text>
          <Badge label={consent.duration} variant="default" size="sm" style={styles.durationBadge} />
        </View>

        {/* Hospital info */}
        <View style={styles.hospitalRow}>
          <Avatar name={consent.hospitalName} size={44} />
          <View style={styles.hospitalInfo}>
            <Text style={[styles.hospitalName, { color: colors.text }]} numberOfLines={1}>
              {consent.hospitalName}
            </Text>
            <Text style={[styles.doctorName, { color: colors.textSecondary }]}>
              {consent.doctorName} · {consent.doctorSpecialty}
            </Text>
          </View>
          <Badge label={consent.status.toUpperCase()} variant="warning" size="sm" />
        </View>

        {/* Reason */}
        <View style={[styles.reasonBox, { backgroundColor: colors.surface2 }]}>
          <Ionicons name="information-circle-outline" size={15} color={colors.textMuted} />
          <Text style={[styles.reasonText, { color: colors.textSecondary }]} numberOfLines={3}>
            {consent.reason}
          </Text>
        </View>

        {/* Requested records */}
        <View style={styles.recordsRow}>
          <Text style={[styles.recordsLabel, { color: colors.textMuted }]}>Requesting access to:</Text>
          <View style={styles.recordsBadges}>
            {consent.requestedRecords.map((r) => (
              <Badge key={r} label={recordLabels[r]} variant="info" size="sm" />
            ))}
          </View>
        </View>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Action buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.rejectBtn, { borderColor: `${Colors.danger}50` }]}
            onPress={handleReject}
            activeOpacity={0.8}
          >
            <Ionicons name="close" size={16} color={Colors.danger} />
            <Text style={[styles.rejectText, { color: Colors.danger }]}>Reject</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.approveBtn} onPress={handleApprove} activeOpacity={0.85}>
            <LinearGradient
              colors={['#10B981', '#059669']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.approveGradient}
            >
              <Ionicons name="checkmark" size={16} color="#fff" />
              <Text style={styles.approveText}>Approve</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Recommendation */}
        {consent.recommendation && (
          <View style={[styles.recommendation, { backgroundColor: `${RiskColors[consent.riskLevel]}12`, borderColor: `${RiskColors[consent.riskLevel]}25` }]}>
            <Ionicons name="shield-checkmark-outline" size={13} color={riskColor} />
            <Text style={[styles.recommendationText, { color: riskColor }]}>
              {consent.recommendation}
            </Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  card: {
    padding: 0,
    gap: 0,
  },
  riskStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    gap: 8,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  riskDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  riskLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    flex: 1,
  },
  durationBadge: {},
  hospitalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  hospitalInfo: {
    flex: 1,
    gap: 3,
  },
  hospitalName: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  doctorName: {
    fontSize: 12,
    fontWeight: '400',
  },
  reasonBox: {
    flexDirection: 'row',
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 10,
  },
  reasonText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
  recordsRow: {
    paddingHorizontal: 16,
    marginBottom: 14,
    gap: 8,
  },
  recordsLabel: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  recordsBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
    marginBottom: 14,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  rejectBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  rejectText: {
    fontSize: 14,
    fontWeight: '700',
  },
  approveBtn: {
    flex: 2,
    borderRadius: 12,
    overflow: 'hidden',
  },
  approveGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
  },
  approveText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  recommendation: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginHorizontal: 16,
    marginBottom: 14,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  recommendationText: {
    fontSize: 11,
    flex: 1,
    lineHeight: 16,
    fontWeight: '500',
  },
});
