// ─── Color Palette ────────────────────────────────────────────────────────────

export const Colors = {
  dark: {
    bg: '#FAFDF2',
    surface: '#FFFFFF',
    surface2: '#F2F6DC',
    surface3: '#EBF0CE',
    border: '#E3EAD0',
    borderLight: '#EDF2DB',
    text: '#0B0E17',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
  },
  light: {
    bg: '#FAFDF2',
    surface: '#FFFFFF',
    surface2: '#F2F6DC',
    surface3: '#EBF0CE',
    border: '#E3EAD0',
    borderLight: '#EDF2DB',
    text: '#0B0E17',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
  },
  primary: '#0B0E17',
  primaryDark: '#000000',
  primaryLight: '#2C3E50',
  accent: '#D2FA15',
  accentDark: '#B2D40B',
  accentLight: '#E4FC3C',
  success: '#10B981',
  successDark: '#059669',
  successLight: '#34D399',
  warning: '#F59E0B',
  warningDark: '#D97706',
  warningLight: '#FCD34D',
  danger: '#EF4444',
  dangerDark: '#DC2626',
  dangerLight: '#F87171',
  health: '#06B6D4',
  healthDark: '#0891B2',
  purple: '#8B5CF6',
  teal: '#14B8A6',
  orange: '#F97316',
} as const;

// ─── Gradients ────────────────────────────────────────────────────────────────

export const Gradients = {
  primary: ['#0B0E17', '#1E293B'] as const,
  health: ['#D2FA15', '#0B0E17'] as const,
  success: ['#10B981', '#D2FA15'] as const,
  warning: ['#F59E0B', '#D2FA15'] as const,
  danger: ['#EF4444', '#DC2626'] as const,
  hero: ['#DDF82A', '#F5F9DF', '#FAFDF2'] as const,
  card: ['#FFFFFF', '#FFFFFF'] as const,
  purple: ['#D2FA15', '#0B0E17'] as const,
  onboarding1: ['#DDF82A', '#FAFDF2'] as const,
  onboarding2: ['#DDF82A', '#FAFDF2'] as const,
  onboarding3: ['#DDF82A', '#FAFDF2'] as const,
} as const;

// ─── Typography ───────────────────────────────────────────────────────────────

export const Typography = {
  display: 'SpaceGrotesk_700Bold',
  displayMedium: 'SpaceGrotesk_500Medium',
  bold: 'Inter_700Bold',
  semibold: 'Inter_600SemiBold',
  medium: 'Inter_500Medium',
  regular: 'Inter_400Regular',
  mono: 'SpaceMono_400Regular',
} as const;

// ─── Spacing ──────────────────────────────────────────────────────────────────

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

// ─── Border Radius ────────────────────────────────────────────────────────────

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

// ─── Shadows ──────────────────────────────────────────────────────────────────

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  lg: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
  },
} as const;

// ─── Record type colors ───────────────────────────────────────────────────────

export const RecordColors = {
  prescription: '#3B82F6',
  lab_report: '#10B981',
  scan: '#8B5CF6',
  diagnosis: '#F59E0B',
  allergy: '#EF4444',
  vaccination: '#06B6D4',
} as const;

export const RecordIcons = {
  prescription: 'medical',
  lab_report: 'flask',
  scan: 'scan',
  diagnosis: 'heart',
  allergy: 'warning',
  vaccination: 'shield-checkmark',
} as const;

export const RiskColors = {
  low: '#10B981',
  medium: '#F59E0B',
  high: '#F97316',
  critical: '#EF4444',
} as const;
