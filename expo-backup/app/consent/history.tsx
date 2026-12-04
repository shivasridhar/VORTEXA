import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { AccessHistoryItem } from '../../components/consent/AccessHistoryItem';
import { Colors } from '../../constants/theme';
import { MOCK_ACCESS_HISTORY } from '../../constants/mockData';

export default function AccessHistoryScreen() {
  const active = MOCK_ACCESS_HISTORY.filter((h) => h.status === 'active');
  const past = MOCK_ACCESS_HISTORY.filter((h) => h.status !== 'active');

  return (
    <SafeScreen isDark>
      <Header
        title="Access History"
        subtitle={`${MOCK_ACCESS_HISTORY.length} access events`}
        showBack
        backHref="/(tabs)/profile"
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Active sessions */}
        {active.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.dot, { backgroundColor: Colors.success }]} />
              <Text style={styles.sectionTitle}>Active Sessions</Text>
              <View style={styles.countPill}>
                <Text style={[styles.countText, { color: Colors.success }]}>{active.length}</Text>
              </View>
            </View>
            {active.map((item, idx) => (
              <AccessHistoryItem
                key={item.id}
                item={item}
                isLast={idx === active.length - 1}
                isDark
              />
            ))}
          </View>
        )}

        {/* Past access */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.dot, { backgroundColor: Colors.dark.textMuted }]} />
            <Text style={styles.sectionTitle}>Past Access</Text>
          </View>
          {past.map((item, idx) => (
            <AccessHistoryItem
              key={item.id}
              item={item}
              isLast={idx === past.length - 1}
              isDark
            />
          ))}
        </View>

        {/* Privacy note */}
        <View style={styles.privacyNote}>
          <Text style={styles.privacyText}>
            🔒 All access events are permanently logged and cannot be modified. You can revoke any active session at any time.
          </Text>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingTop: 8,
    paddingBottom: 48,
    gap: 24,
  },
  section: {
    gap: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  dot: {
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
    flex: 1,
  },
  countPill: {
    backgroundColor: 'rgba(16,185,129,0.15)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
  },
  privacyNote: {
    marginHorizontal: 20,
    backgroundColor: Colors.dark.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  privacyText: {
    fontSize: 12,
    color: Colors.dark.textMuted,
    lineHeight: 18,
    textAlign: 'center',
  },
});
