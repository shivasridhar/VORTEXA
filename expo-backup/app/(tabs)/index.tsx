import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { HealthScoreWidget } from '../../components/ui/HealthScoreWidget';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Colors, Gradients, RecordColors } from '../../constants/theme';
import {
  MOCK_PATIENT,
  MOCK_PRESCRIPTIONS,
  MOCK_CONSENT_REQUESTS,
  MOCK_SAFETY_ALERTS,
} from '../../constants/mockData';

const { width } = Dimensions.get('window');

const QUICK_ACTIONS = [
  { id: 'timeline', icon: 'time', label: 'Timeline', color: Colors.primary, route: '/(tabs)/timeline' },
  { id: 'vault', icon: 'cube', label: 'Vault', color: Colors.accent, route: '/(tabs)/vault' },
  { id: 'consent', icon: 'people', label: 'Consents', color: Colors.success, route: '/consent/index' },
  { id: 'history', icon: 'log-in', label: 'Access Log', color: Colors.health, route: '/consent/history' },
];

export default function HomeScreen() {
  const router = useRouter();
  const pendingConsents = MOCK_CONSENT_REQUESTS.filter((c) => c.status === 'pending').length;
  const activeAlerts = MOCK_SAFETY_ALERTS.filter((a) => !a.dismissed).length;

  return (
    <SafeScreen isDark>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ───── Hero Header ───── */}
        <LinearGradient colors={['#DDF82A', '#FAFDF2']} style={styles.hero}>
          {/* Greeting row */}
          <View style={styles.greetingRow}>
            <View style={styles.greetingText}>
              <Text style={styles.greeting}>Good morning 👋</Text>
              <Text style={styles.patientName}>{MOCK_PATIENT.name}</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
              <Avatar name={MOCK_PATIENT.name} size={46} />
            </TouchableOpacity>
          </View>

          {/* HealthID pill */}
          <TouchableOpacity style={[styles.healthIdPill, { backgroundColor: Colors.dark.surface2, borderColor: Colors.dark.border }]} activeOpacity={0.8}>
            <Ionicons name="shield-checkmark" size={14} color={Colors.success} />
            <Text style={styles.healthIdLabel}>HealthID</Text>
            <Text style={styles.healthIdValue}>{MOCK_PATIENT.healthId}</Text>
            <Ionicons name="copy-outline" size={14} color={Colors.dark.textMuted} />
          </TouchableOpacity>

          {/* Stats row */}
          <View style={styles.statsRow}>
            {/* Health score */}
            <Card gradient={['#FFFFFF', '#FFFFFF']} style={styles.scoreCard}>
              <HealthScoreWidget score={MOCK_PATIENT.healthScore} size={110} />
              <Text style={styles.scoreCaption}>out of 100</Text>
            </Card>

            {/* Stat tiles */}
            <View style={styles.statTiles}>
              <TouchableOpacity
                style={[styles.statTile, { backgroundColor: 'rgba(239,68,68,0.12)', borderColor: 'rgba(239,68,68,0.25)' }]}
                onPress={() => router.push('/alerts')}
              >
                <Ionicons name="warning" size={16} color={Colors.danger} />
                <Text style={[styles.statNum, { color: Colors.danger }]}>{activeAlerts}</Text>
                <Text style={styles.statLabel}>Alerts</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.statTile, { backgroundColor: 'rgba(245,158,11,0.12)', borderColor: 'rgba(245,158,11,0.25)' }]}
                onPress={() => router.push('/consent/index')}
              >
                <Ionicons name="people" size={16} color={Colors.warning} />
                <Text style={[styles.statNum, { color: Colors.warning }]}>{pendingConsents}</Text>
                <Text style={styles.statLabel}>Consents</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.statTile, { backgroundColor: 'rgba(16,185,129,0.12)', borderColor: 'rgba(16,185,129,0.25)' }]}
                onPress={() => router.push('/(tabs)/vault')}
              >
                <Ionicons name="documents" size={16} color={Colors.success} />
                <Text style={[styles.statNum, { color: Colors.success }]}>12</Text>
                <Text style={styles.statLabel}>Records</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* ───── Safety Alert Banner ───── */}
        {activeAlerts > 0 && (
          <TouchableOpacity
            style={styles.alertBanner}
            onPress={() => router.push('/alerts')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['rgba(239,68,68,0.15)', 'rgba(239,68,68,0.08)']}
              style={styles.alertBannerGradient}
            >
              <View style={styles.alertBannerLeft}>
                <View style={styles.alertIconBg}>
                  <Ionicons name="warning" size={18} color={Colors.danger} />
                </View>
                <View>
                  <Text style={styles.alertBannerTitle}>Safety Alert</Text>
                  <Text style={styles.alertBannerSub}>{activeAlerts} clinical warning{activeAlerts > 1 ? 's' : ''} detected</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.danger} />
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* ───── Quick Actions ───── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickGrid}>
            {QUICK_ACTIONS.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickCard}
                onPress={() => router.push(action.route as any)}
                activeOpacity={0.8}
              >
                <View style={[styles.quickIconBg, { backgroundColor: `${action.color}18` }]}>
                  <Ionicons name={action.icon as any} size={24} color={action.color} />
                </View>
                <Text style={styles.quickLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ───── Recent Prescriptions ───── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Prescriptions</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/vault')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
            {MOCK_PRESCRIPTIONS.map((rx) => (
              <TouchableOpacity key={rx.id} activeOpacity={0.85} style={styles.rxCard}>
                <LinearGradient colors={['#FFFFFF', '#FFFFFF']} style={styles.rxGradient}>
                  <View style={styles.rxHeader}>
                    <View style={[styles.rxIconBg, { backgroundColor: `${RecordColors.prescription}20` }]}>
                      <Ionicons name="medical" size={16} color={RecordColors.prescription} />
                    </View>
                    <Badge label="Rx" variant="default" size="sm" />
                  </View>
                  <Text style={styles.rxTitle} numberOfLines={2}>{rx.title}</Text>
                  <Text style={styles.rxHospital} numberOfLines={1}>{rx.hospital}</Text>
                  <View style={styles.rxMeta}>
                    <Text style={styles.rxDate}>{rx.date}</Text>
                    <View style={styles.rxMeds}>
                      <Text style={styles.rxMedsText}>{rx.medications.length} meds</Text>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ───── Consent Requests ───── */}
        {pendingConsents > 0 && (
          <View style={[styles.section, { marginBottom: 100 }]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Pending Consents</Text>
              <TouchableOpacity onPress={() => router.push('/consent/index')}>
                <Text style={styles.seeAll}>Review all</Text>
              </TouchableOpacity>
            </View>

            {MOCK_CONSENT_REQUESTS.filter((c) => c.status === 'pending').map((consent) => (
              <TouchableOpacity
                key={consent.id}
                style={styles.consentMini}
                onPress={() => router.push(`/consent/${consent.id}` as any)}
                activeOpacity={0.85}
              >
                <Avatar name={consent.hospitalName} size={40} />
                <View style={styles.consentMiniInfo}>
                  <Text style={styles.consentMiniHospital} numberOfLines={1}>{consent.hospitalName}</Text>
                  <Text style={styles.consentMiniDoctor}>{consent.doctorName} · {consent.doctorSpecialty}</Text>
                </View>
                <Badge
                  label={consent.riskLevel.toUpperCase()}
                  variant={consent.riskLevel === 'low' ? 'success' : consent.riskLevel === 'medium' ? 'warning' : 'danger'}
                  size="sm"
                />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    gap: 16,
  },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingText: { gap: 4 },
  greeting: {
    fontSize: 13,
    color: Colors.dark.textSecondary,
    fontWeight: '400',
  },
  patientName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0B0E17',
    letterSpacing: -0.5,
  },
  healthIdPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  healthIdLabel: {
    fontSize: 11,
    color: Colors.dark.textMuted,
    fontWeight: '600',
  },
  healthIdValue: {
    flex: 1,
    fontSize: 12,
    color: Colors.dark.textSecondary,
    fontFamily: 'SpaceMono_400Regular',
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  scoreCard: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  scoreCaption: {
    fontSize: 10,
    color: Colors.dark.textMuted,
    fontWeight: '500',
  },
  statTiles: {
    flex: 1,
    gap: 8,
  },
  statTile: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
  },
  statNum: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.dark.textMuted,
    fontWeight: '500',
    flex: 1,
  },
  alertBanner: {
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.25)',
  },
  alertBannerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  alertBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  alertIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(239,68,68,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertBannerTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.danger,
  },
  alertBannerSub: {
    fontSize: 11,
    color: Colors.dark.textSecondary,
    marginTop: 2,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
    gap: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0B0E17',
    letterSpacing: -0.3,
  },
  seeAll: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  quickCard: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.dark.surface,
    borderRadius: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  quickIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: {
    fontSize: 11,
    color: Colors.dark.textSecondary,
    fontWeight: '600',
  },
  hScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  rxCard: {
    width: 180,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  rxGradient: {
    padding: 14,
    gap: 8,
    minHeight: 140,
  },
  rxHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rxIconBg: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rxTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0B0E17',
    lineHeight: 18,
    flex: 1,
  },
  rxHospital: {
    fontSize: 11,
    color: Colors.dark.textMuted,
  },
  rxMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  rxDate: {
    fontSize: 10,
    color: Colors.dark.textMuted,
  },
  rxMeds: {
    backgroundColor: 'rgba(59,130,246,0.15)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  rxMedsText: {
    fontSize: 10,
    color: Colors.primary,
    fontWeight: '600',
  },
  consentMini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.dark.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  consentMiniInfo: {
    flex: 1,
    gap: 3,
  },
  consentMiniHospital: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0B0E17',
  },
  consentMiniDoctor: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
  },
});
