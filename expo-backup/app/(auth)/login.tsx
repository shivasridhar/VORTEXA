import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Gradients } from '../../constants/theme';
import { Button } from '../../components/ui/Button';

export default function LoginScreen() {
  const router = useRouter();
  const [healthId, setHealthId] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 1500);
  };

  return (
    <LinearGradient colors={['#DDF82A', '#FAFDF2']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {/* Logo area */}
          <View style={styles.logoArea}>
            <LinearGradient colors={Gradients.primary} style={styles.logo}>
              <Ionicons name="pulse" size={32} color="#fff" />
            </LinearGradient>
            <Text style={styles.appName}>MedFlow Guardian</Text>
            <Text style={styles.tagline}>Your Digital Health Twin</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome Back</Text>
            <Text style={styles.cardSubtitle}>Sign in to your health sovereignty account</Text>

            {/* Health ID field */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>HealthID</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="id-card-outline" size={18} color={Colors.dark.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={healthId}
                  onChangeText={setHealthId}
                  placeholder="MFG-2026-IN-000000"
                  placeholderTextColor={Colors.dark.textMuted}
                  autoCapitalize="characters"
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* PIN field */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Security PIN</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="lock-closed-outline" size={18} color={Colors.dark.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={pin}
                  onChangeText={setPin}
                  placeholder="6-digit PIN"
                  placeholderTextColor={Colors.dark.textMuted}
                  secureTextEntry={!showPin}
                  keyboardType="number-pad"
                  maxLength={6}
                />
                <TouchableOpacity onPress={() => setShowPin(!showPin)} style={styles.eyeBtn}>
                  <Ionicons name={showPin ? 'eye-off-outline' : 'eye-outline'} size={18} color={Colors.dark.textMuted} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Biometric */}
            <View style={styles.biometricRow}>
              <TouchableOpacity style={styles.biometricBtn}>
                <Ionicons name="finger-print" size={20} color={Colors.primary} />
                <Text style={styles.biometricText}>Use Biometrics</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={styles.forgotText}>Forgot PIN?</Text>
              </TouchableOpacity>
            </View>

            {/* Login button */}
            <Button
              label="Sign In to Health Twin"
              onPress={handleLogin}
              loading={loading}
              fullWidth
              size="lg"
              style={{ marginTop: 8 }}
            />

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Sign up */}
            <TouchableOpacity
              style={styles.signupBtn}
              onPress={() => router.push('/(auth)/signup')}
            >
              <Text style={styles.signupText}>
                New patient?{' '}
                <Text style={{ color: Colors.primary, fontWeight: '700' }}>Create HealthID</Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Security note */}
          <View style={styles.secureNote}>
            <Ionicons name="shield-checkmark" size={13} color={Colors.success} />
            <Text style={styles.secureText}>
              256-bit encrypted · HIPAA compliant · Aadhaar verified
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 60,
    gap: 32,
  },
  logoArea: {
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0B0E17',
    letterSpacing: -0.5,
    marginTop: 4,
  },
  tagline: {
    fontSize: 13,
    color: Colors.dark.textSecondary,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: Colors.dark.surface,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    gap: 16,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0B0E17',
    letterSpacing: -0.5,
  },
  cardSubtitle: {
    fontSize: 13,
    color: Colors.dark.textSecondary,
    marginTop: -8,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.surface2,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    paddingHorizontal: 14,
    height: 52,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#0B0E17',
    fontSize: 15,
    fontWeight: '500',
  },
  eyeBtn: {
    padding: 4,
  },
  biometricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  biometricBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  biometricText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  forgotText: {
    color: Colors.dark.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.dark.border,
  },
  dividerText: {
    color: Colors.dark.textMuted,
    fontSize: 13,
  },
  signupBtn: {
    alignItems: 'center',
  },
  signupText: {
    color: Colors.dark.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  secureNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    justifyContent: 'center',
  },
  secureText: {
    color: Colors.dark.textMuted,
    fontSize: 11,
  },
});
