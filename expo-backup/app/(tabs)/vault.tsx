import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { RecordCard } from '../../components/records/RecordCard';
import { Colors, RecordColors } from '../../constants/theme';
import { RecordType, HealthRecord } from '../../types/health';
import {
  MOCK_PRESCRIPTIONS,
  MOCK_LAB_REPORTS,
  MOCK_SCANS,
  MOCK_DIAGNOSES,
  MOCK_ALLERGIES,
  MOCK_VACCINATIONS,
} from '../../constants/mockData';

type VaultTab = {
  key: RecordType;
  label: string;
  icon: string;
  records: HealthRecord[];
};

const VAULT_TABS: VaultTab[] = [
  { key: 'prescription', label: 'Prescriptions', icon: 'medical', records: MOCK_PRESCRIPTIONS as HealthRecord[] },
  { key: 'lab_report', label: 'Lab Reports', icon: 'flask', records: MOCK_LAB_REPORTS as HealthRecord[] },
  { key: 'scan', label: 'Scans', icon: 'scan', records: MOCK_SCANS },
  { key: 'diagnosis', label: 'Diagnoses', icon: 'heart', records: MOCK_DIAGNOSES },
  { key: 'allergy', label: 'Allergies', icon: 'warning', records: MOCK_ALLERGIES },
  { key: 'vaccination', label: 'Vaccinations', icon: 'shield-checkmark', records: MOCK_VACCINATIONS },
];

export default function VaultScreen() {
  const [activeTab, setActiveTab] = useState<RecordType>('prescription');

  const currentTab = VAULT_TABS.find((t) => t.key === activeTab)!;
  const totalRecords = VAULT_TABS.reduce((sum, t) => sum + t.records.length, 0);

  return (
    <SafeScreen isDark>
      <Header
        title="Health Twin"
        subtitle={`${totalRecords} verified records`}
        rightAction={
          <View style={styles.verifiedChip}>
            <Ionicons name="shield-checkmark" size={13} color={Colors.success} />
            <Text style={styles.verifiedChipText}>Verified</Text>
          </View>
        }
      />

      {/* Tab bar */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabScroll}
        contentContainerStyle={styles.tabContent}
      >
        {VAULT_TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          const color = RecordColors[tab.key];
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[
                styles.tab,
                isActive && [styles.tabActive, { borderColor: color, backgroundColor: `${color}12` }],
              ]}
              activeOpacity={0.8}
            >
              <Ionicons
                name={tab.icon as any}
                size={15}
                color={isActive ? color : Colors.dark.textMuted}
              />
              <Text style={[styles.tabLabel, { color: isActive ? color : Colors.dark.textMuted }]}>
                {tab.label}
              </Text>
              {tab.records.length > 0 && (
                <View style={[styles.tabCount, { backgroundColor: isActive ? color : Colors.dark.surface2 }]}>
                  <Text style={[styles.tabCountText, { color: isActive ? '#fff' : Colors.dark.textMuted }]}>
                    {tab.records.length}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Records list */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.recordsList}
        showsVerticalScrollIndicator={false}
      >
        {currentTab.records.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name={currentTab.icon as any} size={48} color={Colors.dark.textMuted} />
            <Text style={styles.emptyTitle}>No {currentTab.label}</Text>
            <Text style={styles.emptySubtitle}>
              Records are automatically added when a verified hospital uploads them to your Health Twin.
            </Text>
          </View>
        ) : (
          currentTab.records.map((record) => (
            <RecordCard key={record.id} record={record} isDark />
          ))
        )}
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  verifiedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(16,185,129,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(16,185,129,0.3)',
  },
  verifiedChipText: {
    fontSize: 11,
    color: Colors.success,
    fontWeight: '700',
  },
  tabScroll: {
    maxHeight: 52,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.border,
  },
  tabContent: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
    paddingVertical: 8,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabActive: {
    borderWidth: 1,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  tabCount: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  tabCountText: {
    fontSize: 10,
    fontWeight: '700',
  },
  recordsList: {
    padding: 16,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 16,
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
