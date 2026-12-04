import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { Badge, riskToVariant } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Colors, RiskColors } from '../../constants/theme';
import { MOCK_CONSENT_REQUESTS } from '../../constants/mockData';
import { RecordType } from '../../types/health';

const recordLabels: Record<RecordType, string> = {
  prescription: 'Prescriptions',
  lab_report: 'Lab Reports',
  scan: 'Medical Scans',
  diagnosis: 'Diagnoses',
  allergy: 'Allergy Records',
  vaccination: 'Vaccination Records',
};

const recordIcons: Record<RecordType, string> = {
  prescription: 'medical',
  lab_report: 'flask',
  scan: 'scan',
  diagnosis: 'heart',
  allergy: 'warning',
  vaccination: 'shield-checkmark',
};

export default function ConsentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const consent = MOCK_CONSENT_REQUESTS.find((c) => c.id === id) ?? MOCK_CONSENT_REQUESTS[0];
  const [decision, setDecision] = useState<'pending' | 'approved' | 'rejected'>(consent.status as any);

  const riskColor = RiskColors[consent.riskLevel];

  const handleApprove = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setDecision('approved');
    setTimeout(() => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/consent/index' as any);
      }
    }, 1500);
  };

  const handleReject = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    setDecision('rejected');
    setTimeout(() => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/consent/index' as any);
      }
    }, 1500);
  };

  return (
    <SafeScreen isDark>
      <Header title="Consent Details" subtitle="AI-powered risk analysis" showBack isDark backHref="/consent/index" />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hospital card */}
        <LinearGradient colors={['#FFFFFF', '#FFFFFF']} style={styles.hospitalCard}>
          <Avatar name={consent.hospitalName} size={56} />
          <View style={styles.hospitalInfo}>
            <Text style={styles.hospitalName}>{consent.hospitalName}</Text>
            <Text style={styles.doctorName}>{consent.doctorName}</Text>
            <Text style={styles.doctorSpecialty}>{consent.doctorSpecialty}</Text>
          </View>
          <Badge label={`ID: ${consent.hospitalId}`} variant="default" size="sm" />
        </LinearGradient>

        {/* Risk analysis card */}
        <View style={[styles.riskCard, { borderColor: `${riskColor}30`, backgroundColor: `${riskColor}08` }]}>
          <View style={styles.riskHeader}>
            <View style={[styles.riskIconBg, { backgroundColor: `${riskColor}20` }]}>
              <Ionicons name="shield-half" size={20} color={riskColor} />
            </View>
            <View>
              <Text style={styles.riskCardTitle}>Risk Analysis</Text>
              <View style={styles.riskLevelRow}>
                <View style={[styles.riskDot, { backgroundColor: riskColor }]} />
                <Text style={[styles.riskLevel, { color: riskColor }]}>
                  {consent.riskLevel.toUpperCase()} RISK
                </Text>
              </View>
            </View>
          </View>
          {consent.recommendation && (
            <Text style={[styles.recommendation, { color: riskColor }]}>
              ✦ {consent.recommendation}
            </Text>
          )}
        </View>

        {/* Why section */}
        <View style={styles.infoSection}>
          <View style={styles.infoHeader}>
            <Ionicons name="help-circle-outline" size={16} color={Colors.primary} />
            <Text style={styles.infoTitle}>Why are they requesting?</Text>
          </View>
          <Text style={styles.infoText}>{consent.reason}</Text>
        </View>

        {/* What records */}
        <View style={styles.infoSection}>
          <View style={styles.infoHeader}>
            <Ionicons name="documents-outline" size={16} color={Colors.accent} />
            <Text style={styles.infoTitle}>Records Being Requested</Text>
          </View>
          <View style={styles.recordsList}>
            {consent.requestedRecords.map((r) => (
              <View key={r} style={styles.recordItem}>
                <View style={[styles.recordItemIcon, { backgroundColor: Colors.dark.surface2 }]}>
                  <Ionicons name={recordIcons[r] as any} size={15} color={Colors.dark.textSecondary} />
                </View>
                <Text style={styles.recordItemLabel}>{recordLabels[r]}</Text>
                <Ionicons name="checkmark-circle" size={15} color={Colors.success} />
              </View>
            ))}
          </View>
        </View>

        {/* Duration */}
        <View style={styles.infoSection}>
          <View style={styles.infoHeader}>
            <Ionicons name="time-outline" size={16} color={Colors.warning} />
            <Text style={styles.infoTitle}>Access Duration</Text>
          </View>
          <View style={styles.durationBar}>
            <View style={styles.durationTrack}>
              <View
                style={[
                  styles.durationFill,
                  {
                    width: `${Math.min((consent.durationDays / 30) * 100, 100)}%`,
                    backgroundColor: riskColor,
                  },
                ]}
              />
            </View>
            <Text style={[styles.durationLabel, { color: Colors.dark.textSecondary }]}>
              {consent.duration} access
            </Text>
          </View>
        </View>

        {/* Explanation cards */}
        <View style={styles.explanationGrid}>
          {[
            { icon: 'eye-outline', label: 'What they see', value: `${consent.requestedRecords.length} record types` },
            { icon: 'hourglass-outline', label: 'Access expires', value: `After ${consent.duration}` },
            { icon: 'close-circle-outline', label: 'Revoke anytime', value: 'Yes, instantly' },
          ].map((item, idx) => (
            <View key={idx} style={styles.explanationCard}>
              <Ionicons name={item.icon as any} size={18} color={Colors.primary} />
              <Text style={styles.explanationLabel}>{item.label}</Text>
              <Text style={styles.explanationValue}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Decision buttons */}
        {decision === 'pending' ? (
          <View style={styles.decisionRow}>
            <TouchableOpacity
              style={styles.rejectBtn}
              onPress={handleReject}
              activeOpacity={0.85}
            >
              <Ionicons name="close" size={18} color={Colors.danger} />
              <Text style={[styles.rejectText, { color: Colors.danger }]}>Reject Access</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.approveBtn} onPress={handleApprove} activeOpacity={0.85}>
              <LinearGradient
                colors={['#10B981', '#059669']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.approveBtnGradient}
              >
                <Ionicons name="checkmark" size={18} color="#fff" />
                <Text style={styles.approveText}>Approve Access</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={[
            styles.decisionResult,
            {
              backgroundColor: decision === 'approved' ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
              borderColor: decision === 'approved' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)',
            }
          ]}>
            <Ionicons
              name={decision === 'approved' ? 'checkmark-circle' : 'close-circle'}
              size={24}
              color={decision === 'approved' ? Colors.success : Colors.danger}
            />
            <Text style={[styles.decisionResultText, { color: decision === 'approved' ? Colors.success : Colors.danger }]}>
              Request {decision === 'approved' ? 'Approved' : 'Rejected'}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    gap: 16,
    paddingBottom: 48,
  },
  hospitalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  hospitalInfo: {
    flex: 1,
    gap: 3,
  },
  hospitalName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B0E17',
  },
  doctorName: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    fontWeight: '500',
  },
  doctorSpecialty: {
    fontSize: 12,
    color: Colors.dark.textMuted,
  },
  riskCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    gap: 12,
  },
  riskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  riskIconBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  riskCardTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.dark.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  riskLevelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  riskDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  riskLevel: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  recommendation: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 20,
  },
  infoSection: {
    backgroundColor: Colors.dark.surface,
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
  },
  infoText: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    lineHeight: 21,
  },
  recordsList: {
    gap: 8,
  },
  recordItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  recordItemIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordItemLabel: {
    flex: 1,
    fontSize: 14,
    color: '#0B0E17',
    fontWeight: '500',
  },
  durationBar: {
    gap: 8,
  },
  durationTrack: {
    height: 6,
    backgroundColor: Colors.dark.surface2,
    borderRadius: 3,
    overflow: 'hidden',
  },
  durationFill: {
    height: '100%',
    borderRadius: 3,
  },
  durationLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  explanationGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  explanationCard: {
    flex: 1,
    backgroundColor: Colors.dark.surface,
    borderRadius: 14,
    padding: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    alignItems: 'center',
  },
  explanationLabel: {
    fontSize: 10,
    color: Colors.dark.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  explanationValue: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
  },
  decisionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  rejectBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.4)',
    backgroundColor: 'rgba(239,68,68,0.08)',
  },
  rejectText: {
    fontSize: 14,
    fontWeight: '700',
  },
  approveBtn: {
    flex: 2,
    borderRadius: 14,
    overflow: 'hidden',
  },
  approveBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  approveText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },
  decisionResult: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 8,
  },
  decisionResultText: {
    fontSize: 16,
    fontWeight: '800',
  },
});
