import React from 'react';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { TimelineItem } from '../../components/records/TimelineItem';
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

export default function Timeline() {
  const grouped = groupByMonth(MOCK_TIMELINE);
  const months = Object.keys(grouped);

  return (
    <SafeScreen className="px-0!" scrollable>
      <Header
        title="Health Timeline"
        subtitle={`${MOCK_TIMELINE.length} clinical events`}
      />

      <div className="pt-2 pb-24">
        {months.map((month) => {
          const events = grouped[month];
          return (
            <div key={month} className="flex flex-col">
              {/* Month Header Pill */}
              <div className="flex items-center px-5 my-4 gap-2.5 select-none">
                <div className="flex-1 h-[1px] bg-dark-border" />
                <div className="bg-dark-surface2 border border-dark-border px-3.5 py-1.5 rounded-full">
                  <span className="text-[11px] font-bold text-dark-text-secondary tracking-wider uppercase">
                    {month}
                  </span>
                </div>
                <div className="flex-1 h-[1px] bg-dark-border" />
              </div>

              {/* Monthly Events List */}
              <div className="flex flex-col">
                {events.map((event, idx) => (
                  <TimelineItem
                    key={event.id}
                    event={event}
                    isFirst={idx === 0}
                    isLast={idx === events.length - 1}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {/* End Timeline Marker */}
        <div className="flex flex-col items-center gap-1.5 py-6 select-none">
          <div className="w-0.5 h-6 bg-dark-border" />
          <div className="w-2.5 h-2.5 rounded-full bg-dark-border" />
          <p className="text-xs text-dark-text-muted mt-1 font-medium">Health record begins here</p>
        </div>
      </div>
    </SafeScreen>
  );
}
