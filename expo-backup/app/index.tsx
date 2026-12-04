import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
} from 'react-native-reanimated';
import { Colors } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    icon: 'shield-checkmark',
    iconColor: '#0B0E17',
    gradient: ['#DDF82A', '#FAFDF2'] as const,
    accentGradient: ['#0B0E17', '#1E293B'] as const,
    title: 'Own Your\nHealth Data',
    subtitle: 'Your prescriptions, reports, and medical history — secured in your personal Digital Health Twin. No hospital owns your data.',
    badge: 'Patient Sovereignty',
  },
  {
    id: '2',
    icon: 'person-circle',
    iconColor: '#0B0E17',
    gradient: ['#DDF82A', '#FAFDF2'] as const,
    accentGradient: ['#0B0E17', '#1E293B'] as const,
    title: 'Your Digital\nHealth Twin',
    subtitle: 'A verified, real-time digital copy of all your clinical records — prescriptions, scans, lab reports, diagnoses, and vaccinations.',
    badge: 'Complete Health Records',
  },
  {
    id: '3',
    icon: 'lock-closed',
    iconColor: '#0B0E17',
    gradient: ['#DDF82A', '#FAFDF2'] as const,
    accentGradient: ['#0B0E17', '#1E293B'] as const,
    title: 'Intelligent\nConsent Control',
    subtitle: 'Doctors request, you decide. Approve or reject any access request with full transparency on who sees what and for how long.',
    badge: 'You\'re In Control',
  },
  {
    id: '4',
    icon: 'pulse',
    iconColor: '#0B0E17',
    gradient: ['#DDF82A', '#FAFDF2'] as const,
    accentGradient: ['#0B0E17', '#1E293B'] as const,
    title: 'Prescription\nSafety AI',
    subtitle: 'Our clinical intelligence engine detects drug interactions, allergy conflicts, and duplicate medications across all your prescriptions.',
    badge: 'Clinical Safety',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [activeIdx, setActiveIdx] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIdx(idx);
  };

  const handleNext = () => {
    if (activeIdx < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIdx + 1 });
    } else {
      router.replace('/(auth)/login');
    }
  };

  const handleSkip = () => {
    router.replace('/(auth)/login');
  };

  const renderSlide = ({ item }: { item: typeof slides[0] }) => (
    <LinearGradient colors={item.gradient} style={styles.slide}>
      {/* Top decoration */}
      <View style={styles.topDecoration}>
        <View style={[styles.circle1, { borderColor: `${item.iconColor}20` }]} />
        <View style={[styles.circle2, { borderColor: `${item.iconColor}12` }]} />
      </View>

      {/* Icon */}
      <View style={styles.iconArea}>
        <LinearGradient
          colors={item.accentGradient}
          style={styles.iconContainer}
        >
          <Ionicons name={item.icon as any} size={56} color="#fff" />
        </LinearGradient>
        {/* Glow */}
        <View style={[styles.glow, { backgroundColor: item.iconColor, shadowColor: item.iconColor }]} />
      </View>

      {/* Badge */}
      <View style={[styles.badge, { backgroundColor: `${item.iconColor}20`, borderColor: `${item.iconColor}30` }]}>
        <View style={[styles.badgeDot, { backgroundColor: item.iconColor }]} />
        <Text style={[styles.badgeText, { color: item.iconColor }]}>{item.badge}</Text>
      </View>

      {/* Text */}
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </LinearGradient>
  );

  const slide = slides[activeIdx];

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
      />

      {/* Bottom controls */}
      <View style={styles.controls}>
        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((s, idx) => (
            <TouchableOpacity
              key={s.id}
              onPress={() => flatListRef.current?.scrollToIndex({ index: idx })}
            >
              <View
                style={[
                  styles.dot,
                  idx === activeIdx
                    ? [styles.dotActive, { backgroundColor: slide.iconColor }]
                    : styles.dotInactive,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleNext} activeOpacity={0.85}>
            <LinearGradient
              colors={slide.accentGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.nextBtn}
            >
              <Text style={styles.nextText}>
                {activeIdx === slides.length - 1 ? "Get Started" : "Next"}
              </Text>
              <Ionicons
                name={activeIdx === slides.length - 1 ? 'checkmark' : 'arrow-forward'}
                size={18}
                color="#fff"
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFDF2',
  },
  slide: {
    width,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 80,
    paddingBottom: 160,
    gap: 20,
  },
  topDecoration: {
    position: 'absolute',
    top: -80,
    right: -80,
    width: 300,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 1,
  },
  circle2: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 1,
  },
  iconArea: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 20,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  glow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    opacity: 0.15,
    bottom: -10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 40,
    fontWeight: '800',
    color: '#0B0E17',
    textAlign: 'center',
    lineHeight: 48,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.dark.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingBottom: 48,
    paddingTop: 20,
    gap: 20,
    backgroundColor: 'rgba(250,253,242,0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    borderRadius: 4,
    height: 6,
  },
  dotActive: {
    width: 24,
  },
  dotInactive: {
    width: 6,
    backgroundColor: Colors.dark.border,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  skipBtn: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  skipText: {
    color: Colors.dark.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 20,
    minWidth: 160,
    justifyContent: 'center',
  },
  nextText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
});
