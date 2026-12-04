import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Gradients } from '../../constants/theme';
import { Button } from '../../components/ui/Button';
import { Header } from '../../components/layout/Header';

export default function AadhaarScreen() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [step, setStep] = useState<'input' | 'verifying' | 'success'>('input');
  const [timer, setTimer] = useState(30);
  const inputRefs = useRef<TextInput[]>([]);
  const successScale = useSharedValue(0);
  const successOpacity = useSharedValue(0);

  useEffect(() => {
    if (timer > 0 && step === 'input') {
      const t = setTimeout(() => setTimer((v) => v - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer, step]);

  const successStyle = useAnimatedStyle(() => ({
    transform: [{ scale: successScale.value }],
    opacity: successOpacity.value,
  }));

  const handleOtp = (val: string, idx: number) => {
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
    if (next.every((d) => d !== '') && val) {
      handleVerify(next.join(''));
    }
  };

  const handleVerify = (code: string) => {
    setStep('verifying');
    setTimeout(() => {
      setStep('success');
      successScale.value = withSequence(withSpring(1.2), withSpring(1));
      successOpacity.value = withTiming(1, { duration: 400 });
      setTimeout(() => router.replace('/(auth)/health-id'), 2000);
    }, 2000);
  };

  return (
    <LinearGradient colors={['#DDF82A', '#FAFDF2']} style={styles.container}>
      <Header title="Aadhaar Verification" subtitle="Step 3 of 4" showBack isDark backHref="/(auth)/signup" />

      <View style={styles.content}>
        {/* Phone display */}
        <View style={styles.phoneCard}>
          <Ionicons name="phone-portrait-outline" size={20} color={Colors.primary} />
          <Text style={styles.phoneLabelText}>OTP sent to</Text>
          <Text style={styles.phoneNumber}>+91 98765 XXXXX</Text>
        </View>

        {step !== 'success' ? (
          <>
            <Text style={styles.otpLabel}>Enter 6-digit OTP</Text>

            {/* OTP inputs */}
            <View style={styles.otpRow}>
              {otp.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={(r) => { if (r) inputRefs.current[idx] = r; }}
                  style={[
                    styles.otpInput,
                    digit ? styles.otpInputFilled : null,
                    { borderColor: digit ? Colors.primary : Colors.dark.border },
                  ]}
                  value={digit}
                  onChangeText={(v) => handleOtp(v.replace(/\D/, ''), idx)}
                  keyboardType="numeric"
                  maxLength={1}
                  textAlign="center"
                  onKeyPress={({ nativeEvent }) => {
                    if (nativeEvent.key === 'Backspace' && !digit && idx > 0) {
                      inputRefs.current[idx - 1]?.focus();
                    }
                  }}
                />
              ))}
            </View>

            {/* Timer + Resend */}
            <View style={styles.resendRow}>
              {timer > 0 ? (
                <Text style={styles.timerText}>
                  Resend OTP in{' '}
                  <Text style={{ color: Colors.primary, fontWeight: '700' }}>{timer}s</Text>
                </Text>
              ) : (
                <TouchableOpacity onPress={() => setTimer(30)}>
                  <Text style={styles.resendText}>Resend OTP</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Demo note */}
            <View style={styles.demoNote}>
              <Ionicons name="bulb-outline" size={14} color={Colors.warning} />
              <Text style={styles.demoText}>
                Demo mode: Enter any 6 digits to verify
              </Text>
            </View>

            {step === 'verifying' && (
              <View style={styles.verifyingState}>
                <Ionicons name="sync" size={24} color={Colors.primary} />
                <Text style={styles.verifyingText}>Verifying with UIDAI...</Text>
              </View>
            )}
          </>
        ) : (
          <Animated.View style={[styles.successState, successStyle]}>
            <LinearGradient colors={['#10B981', '#059669']} style={styles.successCircle}>
              <Ionicons name="checkmark" size={40} color="#fff" />
            </LinearGradient>
            <Text style={styles.successTitle}>Identity Verified!</Text>
            <Text style={styles.successSubtitle}>
              Aadhaar KYC successful. Generating your HealthID...
            </Text>
          </Animated.View>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    alignItems: 'center',
    gap: 24,
  },
  phoneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.dark.surface,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    width: '100%',
  },
  phoneLabelText: {
    color: Colors.dark.textSecondary,
    fontSize: 13,
    flex: 1,
  },
  phoneNumber: {
    color: '#0B0E17',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'SpaceMono_400Regular',
  },
  otpLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B0E17',
    alignSelf: 'flex-start',
  },
  otpRow: {
    flexDirection: 'row',
    gap: 10,
  },
  otpInput: {
    width: 48,
    height: 60,
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: Colors.dark.surface,
    color: '#0B0E17',
    fontSize: 22,
    fontWeight: '800',
  },
  otpInputFilled: {
    backgroundColor: 'rgba(59,130,246,0.1)',
  },
  resendRow: {
    alignItems: 'center',
  },
  timerText: {
    color: Colors.dark.textSecondary,
    fontSize: 14,
  },
  resendText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  demoNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(245,158,11,0.12)',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.25)',
    width: '100%',
  },
  demoText: {
    color: Colors.warning,
    fontSize: 12,
    flex: 1,
  },
  verifyingState: {
    alignItems: 'center',
    gap: 12,
  },
  verifyingText: {
    color: Colors.dark.textSecondary,
    fontSize: 14,
  },
  successState: {
    alignItems: 'center',
    gap: 16,
    paddingTop: 32,
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },
  successTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0B0E17',
    letterSpacing: -0.5,
  },
  successSubtitle: {
    color: Colors.dark.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
});
