import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeScreen } from '../components/layout/SafeScreen';
import { Header } from '../components/layout/Header';
import { AlertCard } from '../components/alerts/AlertCard';
import { Colors, RiskColors } from '../constants/theme';
import { MOCK_SAFETY_ALERTS } from '../constants/mockData';
import { SafetyAlert } from '../types/health';

export default function AlertsScreen() {
  const [alerts, setAlerts] = useState<SafetyAlert[]>(MOCK_SAFETY_ALERTS);

  const active = alerts.filter((a) => !a.dismissed);
  const dismissed = alerts.filter((a) => a.dismissed);

  const handleDismiss = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, dismissed: true } : a))
    );
  };

  const highCount = active.filter((a) => a.severity === 'high' || a.severity === 'critical').length;

  return (
    <SafeScreen isDark>
      <Header
        title="Safety Alerts"
        subtitle={`${active.length} active warning${active.length !== 1 ? 's' : ''}`}
        showBack
        backHref="/(tabs)"
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Summary bar */}
        {active.length > 0 && (
          <View style={styles.summaryBar}>
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryNum, { color: Colors.danger }]}>{highCount}</Text>
              <Text style={styles.summaryLabel}>High Priority</Text>
            </View>
            <View style={[styles.summarySep, { backgroundColor: Colors.dark.border }]} />
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryNum, { color: Colors.warning }]}>
                {active.filter((a) => a.severity === 'medium').length}
              </Text>
              <Text style={styles.summaryLabel}>Medium</Text>
            </View>
            <View style={[styles.summarySep, { backgroundColor: Colors.dark.border }]} />
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryNum, { color: Colors.success }]}>
                {active.filter((a) => a.severity === 'low').length}
              </Text>
              <Text style={styles.summaryLabel}>Low</Text>
            </View>
          </View>
        )}

        {/* Active alerts */}
        {active.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Warnings</Text>
            {active.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onDismiss={() => handleDismiss(alert.id)}
                isDark
              />
            ))}
          </View>
        ) : (
          <View style={styles.clearState}>
            <View style={styles.clearIcon}>
              <Text style={{ fontSize: 40 }}>✅</Text>
            </View>
            <Text style={styles.clearTitle}>All Clear!</Text>
            <Text style={styles.clearSubtitle}>
              No safety alerts detected. Your medication profile looks clean.
            </Text>
          </View>
        )}

        {/* Dismissed */}
        {dismissed.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: Colors.dark.textMuted }]}>Dismissed</Text>
            {dismissed.map((alert) => (
              <AlertCard key={alert.id} alert={alert} isDark />
            ))}
          </View>
        )}

        {/* Footer note */}
        <View style={styles.footerNote}>
          <Text style={styles.footerText}>
            ⚕️ Powered by MedFlow Clinical Intelligence Engine. Always consult your physician before making medication decisions.
          </Text>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    gap: 20,
    paddingBottom: 48,
  },
  summaryBar: {
    flexDirection: 'row',
    backgroundColor: Colors.dark.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  summaryNum: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.dark.textMuted,
    fontWeight: '500',
  },
  summarySep: {
    width: 1,
    marginVertical: 4,
  },
  section: {
    gap: 0,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 14,
  },
  clearState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 16,
  },
  clearIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(16,185,129,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.dark.text,
  },
  clearSubtitle: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 32,
  },
  footerNote: {
    backgroundColor: Colors.dark.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  footerText: {
    fontSize: 11,
    color: Colors.dark.textMuted,
    lineHeight: 17,
    textAlign: 'center',
  },
});
