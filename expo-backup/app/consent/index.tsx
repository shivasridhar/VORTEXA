import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { ConsentCard } from '../../components/consent/ConsentCard';
import { Colors } from '../../constants/theme';
import { MOCK_CONSENT_REQUESTS } from '../../constants/mockData';
import { ConsentRequest } from '../../types/health';

export default function ConsentScreen() {
  const [consents, setConsents] = useState<ConsentRequest[]>(MOCK_CONSENT_REQUESTS);

  const pending = consents.filter((c) => c.status === 'pending');
  const reviewed = consents.filter((c) => c.status !== 'pending');

  const handleApprove = (id: string) => {
    setConsents((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'approved' as const } : c))
    );
  };

  const handleReject = (id: string) => {
    setConsents((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'rejected' as const } : c))
    );
  };

  return (
    <SafeScreen isDark>
      <Header
        title="Consent Requests"
        subtitle={`${pending.length} pending review`}
        showBack
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {pending.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionDot, { backgroundColor: Colors.warning }]} />
              <Text style={styles.sectionTitle}>Pending Approval</Text>
            </View>
            {pending.map((consent) => (
              <ConsentCard
                key={consent.id}
                consent={consent}
                onApprove={() => handleApprove(consent.id)}
                onReject={() => handleReject(consent.id)}
                isDark
              />
            ))}
          </View>
        )}

        {reviewed.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionDot, { backgroundColor: Colors.dark.textMuted }]} />
              <Text style={styles.sectionTitle}>Reviewed</Text>
            </View>
            {reviewed.map((consent) => (
              <ConsentCard key={consent.id} consent={consent} isDark />
            ))}
          </View>
        )}

        {pending.length === 0 && reviewed.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No Consent Requests</Text>
            <Text style={styles.emptySubtitle}>
              You'll see requests from doctors and hospitals here when they need access to your Health Twin.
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
    paddingBottom: 48,
    gap: 24,
  },
  section: {
    gap: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 12,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
  },
  emptySubtitle: {
    fontSize: 13,
    color: Colors.dark.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
