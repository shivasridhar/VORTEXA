import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Gradients } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { MOCK_PATIENT } from '../../constants/mockData';

export default function HealthIdScreen() {
  const router = useRouter();

  const handleShare = async () => {
    await Share.share({
      message: `My MedFlow Guardian HealthID: ${MOCK_PATIENT.healthId}`,
    });
  };

  return (
    <LinearGradient colors={['#DDF82A', '#FAFDF2']} style={styles.container}>
      <View style={styles.content}>
        {/* Celebration icon */}
        <LinearGradient colors={Gradients.primary} style={styles.celebCircle}>
          <Ionicons name="star" size={40} color="#fff" />
        </LinearGradient>

        <Text style={styles.congratsText}>Welcome to</Text>
        <Text style={styles.appTitle}>MedFlow Guardian</Text>
        <Text style={styles.subtitle}>Your Digital Health Twin is ready</Text>

        {/* HealthID card */}
        <View style={styles.healthIdCard}>
          <LinearGradient
            colors={['#FFFFFF', '#FFFFFF']}
            style={styles.cardGradient}
          >
            {/* Card header */}
            <View style={styles.cardHeader}>
              <LinearGradient colors={Gradients.primary} style={styles.cardLogo}>
                <Ionicons name="pulse" size={14} color="#fff" />
              </LinearGradient>
              <Text style={styles.cardBrand}>MedFlow Guardian</Text>
              <View style={styles.verifiedPill}>
                <Ionicons name="shield-checkmark" size={10} color={Colors.success} />
                <Text style={styles.verifiedPillText}>Verified</Text>
              </View>
            </View>

            {/* Divider */}
            <View style={styles.cardDivider} />

            {/* HealthID display */}
            <Text style={styles.healthIdLabel}>NATIONAL HEALTH ID</Text>
            <Text style={styles.healthIdValue}>{MOCK_PATIENT.healthId}</Text>

            {/* Patient name */}
            <View style={styles.patientRow}>
              <View>
                <Text style={styles.patientLabel}>PATIENT NAME</Text>
                <Text style={styles.patientName}>{MOCK_PATIENT.name}</Text>
              </View>
              <View>
                <Text style={styles.patientLabel}>BLOOD GROUP</Text>
                <Text style={[styles.patientName, { color: Colors.danger }]}>{MOCK_PATIENT.bloodGroup}</Text>
              </View>
            </View>

            {/* Bottom decoration */}
            <View style={styles.cardDecoration}>
              <View style={[styles.decorDot, { backgroundColor: Colors.primary, opacity: 0.3 }]} />
              <View style={[styles.decorDot, { backgroundColor: Colors.accent, opacity: 0.2 }]} />
            </View>
          </LinearGradient>
        </View>

        {/* Info list */}
        <View style={styles.infoList}>
          {[
            { icon: 'shield-checkmark', color: Colors.success, text: 'Aadhaar verified identity' },
            { icon: 'lock-closed', color: Colors.primary, text: 'End-to-end encrypted vault' },
            { icon: 'people', color: Colors.accent, text: 'Full consent control over access' },
          ].map((item, idx) => (
            <View key={idx} style={styles.infoItem}>
              <View style={[styles.infoIcon, { backgroundColor: `${item.color}20` }]}>
                <Ionicons name={item.icon as any} size={16} color={item.color} />
              </View>
              <Text style={styles.infoText}>{item.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
            <Ionicons name="share-outline" size={18} color={Colors.primary} />
            <Text style={styles.shareText}>Share HealthID</Text>
          </TouchableOpacity>

          <Button
            label="Enter Health Twin"
            onPress={() => router.replace('/(tabs)')}
            fullWidth
            size="lg"
          />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 48,
    alignItems: 'center',
    gap: 20,
  },
  celebCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  congratsText: {
    fontSize: 16,
    color: Colors.dark.textSecondary,
    fontWeight: '400',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0B0E17',
    letterSpacing: -0.5,
    marginTop: -12,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    marginTop: -8,
  },
  healthIdCard: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.3)',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  cardGradient: {
    padding: 20,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardLogo: {
    width: 24,
    height: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBrand: {
    color: '#0B0E17',
    fontSize: 12,
    fontWeight: '700',
    flex: 1,
    letterSpacing: 0.3,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(16,185,129,0.15)',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: 'rgba(16,185,129,0.3)',
  },
  verifiedPillText: {
    color: Colors.success,
    fontSize: 10,
    fontWeight: '700',
  },
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  healthIdLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.dark.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  healthIdValue: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 1,
    fontFamily: 'SpaceMono_400Regular',
  },
  patientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  patientLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.dark.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  patientName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0B0E17',
  },
  cardDecoration: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    flexDirection: 'row',
    gap: -40,
  },
  decorDot: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  infoList: {
    width: '100%',
    gap: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    color: Colors.dark.textSecondary,
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  buttons: {
    width: '100%',
    gap: 12,
    marginTop: 8,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(11,14,23,0.15)',
    backgroundColor: 'rgba(11,14,23,0.02)',
  },
  shareText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});
