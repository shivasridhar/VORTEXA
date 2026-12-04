import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { TimelineItem } from '../../components/records/TimelineItem';
import { Colors } from '../../constants/theme';
import { MOCK_TIMELINE } from '../../constants/mockData';

// Group events by year-month
function groupByMonth(events: typeof MOCK_TIMELINE) {
  const groups: Record<string, typeof MOCK_TIMELINE> = {};
  events.forEach((event) => {
    const d = new Date(event.date);
    const key = d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    if (!groups[key]) groups[key] = [];
    groups[key].push(event);
  });
  return groups;
}

export default function TimelineScreen() {
  const grouped = groupByMonth(MOCK_TIMELINE);
  const months = Object.keys(grouped);

  return (
    <SafeScreen isDark>
      <Header
        title="Health Timeline"
        subtitle={`${MOCK_TIMELINE.length} clinical events`}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {months.map((month) => {
          const events = grouped[month];
          return (
            <View key={month} style={styles.monthGroup}>
              {/* Month header */}
              <View style={styles.monthHeader}>
                <View style={[styles.monthLine, { backgroundColor: Colors.dark.border }]} />
                <View style={styles.monthPill}>
                  <Text style={styles.monthText}>{month}</Text>
                </View>
                <View style={[styles.monthLine, { backgroundColor: Colors.dark.border }]} />
              </View>

              {/* Events */}
              <View style={styles.events}>
                {events.map((event, idx) => (
                  <TimelineItem
                    key={event.id}
                    event={event}
                    isFirst={idx === 0}
                    isLast={idx === events.length - 1}
                    isDark
                  />
                ))}
              </View>
            </View>
          );
        })}

        {/* End marker */}
        <View style={styles.endMarker}>
          <View style={[styles.endLine, { backgroundColor: Colors.dark.border }]} />
          <View style={[styles.endDot, { backgroundColor: Colors.dark.border }]} />
          <Text style={styles.endText}>Health record begins here</Text>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 100,
    paddingTop: 8,
  },
  monthGroup: {
    gap: 0,
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginVertical: 16,
    gap: 10,
  },
  monthLine: {
    flex: 1,
    height: 1,
  },
  monthPill: {
    backgroundColor: Colors.dark.surface2,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  monthText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.dark.textSecondary,
    letterSpacing: 0.3,
  },
  events: {
    gap: 0,
  },
  endMarker: {
    alignItems: 'center',
    gap: 6,
    paddingVertical: 24,
  },
  endLine: {
    width: 2,
    height: 24,
  },
  endDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  endText: {
    fontSize: 12,
    color: Colors.dark.textMuted,
    marginTop: 4,
  },
});
