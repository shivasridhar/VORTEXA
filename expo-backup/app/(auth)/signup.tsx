import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { Header } from '../../components/layout/Header';

export default function SignupScreen() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    dob: '',
    phone: '',
    aadhaar: '',
    pin: '',
    confirmPin: '',
  });
  const [loading, setLoading] = useState(false);

  const handleContinue = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/(auth)/aadhaar');
    }, 800);
  };

  const field = (label: string, key: keyof typeof form, opts: {
    placeholder?: string;
    keyboardType?: any;
    maxLength?: number;
    secureTextEntry?: boolean;
    icon: any;
  }) => (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <Ionicons name={opts.icon} size={17} color={Colors.dark.textMuted} style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          value={form[key]}
          onChangeText={(v) => setForm((f) => ({ ...f, [key]: v }))}
          placeholder={opts.placeholder ?? label}
          placeholderTextColor={Colors.dark.textMuted}
          keyboardType={opts.keyboardType ?? 'default'}
          maxLength={opts.maxLength}
          secureTextEntry={opts.secureTextEntry}
          autoCapitalize="words"
        />
      </View>
    </View>
  );

  return (
    <LinearGradient colors={['#DDF82A', '#FAFDF2']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <Header
          title="Create HealthID"
          subtitle="Register your Digital Health Twin"
          showBack
          isDark
          backHref="/(auth)/login"
        />

        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Info banner */}
          <View style={styles.infoBanner}>
            <Ionicons name="information-circle" size={18} color={Colors.primary} />
            <Text style={styles.infoText}>
              Your HealthID is a unique national identifier linked to your Aadhaar. This is permanent and cannot be changed.
            </Text>
          </View>

          {/* Personal info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Information</Text>

            {field('Full Name', 'name', { placeholder: 'As per Aadhaar', icon: 'person-outline' })}
            {field('Date of Birth', 'dob', {
              placeholder: 'DD/MM/YYYY',
              keyboardType: 'numeric',
              maxLength: 10,
              icon: 'calendar-outline',
            })}
            {field('Mobile Number', 'phone', {
              placeholder: '+91 XXXXX XXXXX',
              keyboardType: 'phone-pad',
              icon: 'call-outline',
            })}
          </View>

          {/* Aadhaar */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Aadhaar Verification</Text>
            {field('Aadhaar Number', 'aadhaar', {
              placeholder: 'XXXX XXXX XXXX',
              keyboardType: 'numeric',
              maxLength: 14,
              icon: 'card-outline',
            })}
            <View style={styles.aadhaarNote}>
              <Ionicons name="shield-checkmark" size={13} color={Colors.success} />
              <Text style={styles.aadhaarNoteText}>
                Your Aadhaar is masked and never stored. Used only for one-time KYC.
              </Text>
            </View>
          </View>

          {/* PIN setup */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Security PIN</Text>
            {field('Create PIN', 'pin', {
              placeholder: '6-digit PIN',
              keyboardType: 'numeric',
              maxLength: 6,
              secureTextEntry: true,
              icon: 'lock-closed-outline',
            })}
            {field('Confirm PIN', 'confirmPin', {
              placeholder: 'Re-enter PIN',
              keyboardType: 'numeric',
              maxLength: 6,
              secureTextEntry: true,
              icon: 'lock-open-outline',
            })}
          </View>

          <Button
            label="Continue to Aadhaar OTP"
            onPress={handleContinue}
            loading={loading}
            fullWidth
            size="lg"
          />

          <TouchableOpacity
            style={styles.loginLink}
            onPress={() => router.replace('/(auth)/login')}
          >
            <Text style={styles.loginText}>
              Already have HealthID?{' '}
              <Text style={{ color: Colors.primary, fontWeight: '700' }}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: {
    padding: 20,
    gap: 20,
    paddingBottom: 48,
  },
  infoBanner: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: 'rgba(59,130,246,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.25)',
    borderRadius: 14,
    padding: 14,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    color: Colors.primary,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  section: {
    gap: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.dark.textSecondary,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.surface,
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
  aadhaarNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -4,
  },
  aadhaarNoteText: {
    color: Colors.success,
    fontSize: 11,
    flex: 1,
  },
  loginLink: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  loginText: {
    color: Colors.dark.textSecondary,
    fontSize: 14,
  },
});
