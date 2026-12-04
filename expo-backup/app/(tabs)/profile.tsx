import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Colors, Gradients } from '../../constants/theme';
import { MOCK_PATIENT } from '../../constants/mockData';

interface SettingRowProps {
  icon: any;
  label: string;
  value?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  destructive?: boolean;
}

function SettingRow({ icon, label, value, onPress, rightElement, destructive }: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.settingIcon, { backgroundColor: destructive ? 'rgba(239,68,68,0.12)' : Colors.dark.surface2 }]}>
          <Ionicons name={icon} size={17} color={destructive ? Colors.danger : Colors.dark.textSecondary} />
        </View>
        <Text style={[styles.settingLabel, destructive && { color: Colors.danger }]}>{label}</Text>
      </View>
      <View style={styles.settingRight}>
        {value && <Text style={styles.settingValue}>{value}</Text>}
        {rightElement}
        {!rightElement && onPress && (
          <Ionicons name="chevron-forward" size={16} color={Colors.dark.textMuted} />
        )}
      </View>
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const [biometric, setBiometric] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out of your Health Twin?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => router.replace('/(auth)/login'),
        },
      ]
    );
  };

  return (
    <SafeScreen isDark scrollable>
      {/* Header */}
      <LinearGradient colors={['#DDF82A', '#FAFDF2']} style={styles.heroSection}>
        <View style={styles.profileTop}>
          <Avatar name={MOCK_PATIENT.name} size={72} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{MOCK_PATIENT.name}</Text>
            <View style={styles.healthIdRow}>
              <Ionicons name="shield-checkmark" size={12} color={Colors.success} />
              <Text style={styles.profileHealthId}>{MOCK_PATIENT.healthId}</Text>
            </View>
          </View>
        </View>

        {/* Bio chips */}
        <View style={styles.bioChips}>
          {[
            { icon: 'water', value: MOCK_PATIENT.bloodGroup, label: 'Blood Group', color: Colors.danger },
            { icon: 'calendar', value: '31 yrs', label: 'Age', color: Colors.primary },
            { icon: 'heart', value: '82/100', label: 'Health Score', color: Colors.success },
          ].map((chip, idx) => (
            <View key={idx} style={[styles.bioChip, { borderColor: `${chip.color}25` }]}>
              <Ionicons name={chip.icon as any} size={14} color={chip.color} />
              <Text style={[styles.bioValue, { color: chip.color }]}>{chip.value}</Text>
              <Text style={styles.bioLabel}>{chip.label}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* Emergency contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Contact</Text>
        <Card variant="elevated" isDark style={styles.emergencyCard}>
          <View style={styles.emergencyTop}>
            <View style={styles.emergencyIconBg}>
              <Ionicons name="call" size={20} color={Colors.danger} />
            </View>
            <View>
              <Text style={styles.emergencyName}>{MOCK_PATIENT.emergencyContact.name}</Text>
              <Text style={styles.emergencyRelation}>
                {MOCK_PATIENT.emergencyContact.relation} · {MOCK_PATIENT.emergencyContact.phone}
              </Text>
            </View>
          </View>
        </Card>
      </View>

      {/* Security */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <Card variant="elevated" isDark style={styles.settingsCard}>
          <SettingRow
            icon="finger-print"
            label="Biometric Lock"
            rightElement={
              <Switch
                value={biometric}
                onValueChange={setBiometric}
                trackColor={{ true: Colors.primary }}
                thumbColor="#fff"
              />
            }
          />
          <View style={[styles.settingDivider, { backgroundColor: Colors.dark.border }]} />
          <SettingRow
            icon="key-outline"
            label="Change PIN"
            onPress={() => {}}
          />
          <View style={[styles.settingDivider, { backgroundColor: Colors.dark.border }]} />
          <SettingRow
            icon="document-text-outline"
            label="Audit Log"
            onPress={() => router.push('/consent/history')}
          />
        </Card>
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <Card variant="elevated" isDark style={styles.settingsCard}>
          <SettingRow
            icon="moon-outline"
            label="Dark Mode"
            rightElement={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ true: Colors.accent }}
                thumbColor="#fff"
              />
            }
          />
          <View style={[styles.settingDivider, { backgroundColor: Colors.dark.border }]} />
          <SettingRow
            icon="notifications-outline"
            label="Notifications"
            rightElement={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ true: Colors.primary }}
                thumbColor="#fff"
              />
            }
          />
          <View style={[styles.settingDivider, { backgroundColor: Colors.dark.border }]} />
          <SettingRow
            icon="language-outline"
            label="Language"
            value="English"
            onPress={() => {}}
          />
        </Card>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Card variant="elevated" isDark style={styles.settingsCard}>
          <SettingRow
            icon="information-circle-outline"
            label="App Version"
            value="1.0.0"
          />
          <View style={[styles.settingDivider, { backgroundColor: Colors.dark.border }]} />
          <SettingRow
            icon="shield-outline"
            label="Privacy Policy"
            onPress={() => {}}
          />
          <View style={[styles.settingDivider, { backgroundColor: Colors.dark.border }]} />
          <SettingRow
            icon="document-outline"
            label="Terms of Service"
            onPress={() => {}}
          />
        </Card>
      </View>

      {/* Logout */}
      <View style={[styles.section, { marginBottom: 100 }]}>
        <Card variant="elevated" isDark style={styles.settingsCard}>
          <SettingRow
            icon="log-out-outline"
            label="Sign Out"
            onPress={handleLogout}
            destructive
          />
        </Card>
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  heroSection: {
    padding: 24,
    paddingTop: 20,
    gap: 20,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  profileInfo: {
    flex: 1,
    gap: 6,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0B0E17',
    letterSpacing: -0.5,
  },
  healthIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  profileHealthId: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    fontFamily: 'SpaceMono_400Regular',
    letterSpacing: 0.5,
  },
  bioChips: {
    flexDirection: 'row',
    gap: 10,
  },
  bioChip: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.dark.surface,
    borderRadius: 14,
    paddingVertical: 12,
    borderWidth: 1,
  },
  bioValue: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  bioLabel: {
    fontSize: 10,
    color: Colors.dark.textMuted,
    fontWeight: '500',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  emergencyCard: {
    padding: 16,
  },
  emergencyTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  emergencyIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(239,68,68,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B0E17',
  },
  emergencyRelation: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    marginTop: 3,
  },
  settingsCard: {
    padding: 0,
    gap: 0,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#0B0E17',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingValue: {
    fontSize: 13,
    color: Colors.dark.textMuted,
  },
  settingDivider: {
    height: 1,
    marginLeft: 62,
  },
});
