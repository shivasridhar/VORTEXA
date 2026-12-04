import React from 'react';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { AccessHistoryItem } from '../../components/consent/AccessHistoryItem';
import { MOCK_ACCESS_HISTORY } from '../../constants/mockData';

export default function ConsentHistory() {
  const active = MOCK_ACCESS_HISTORY.filter((h) => h.status === 'active');
  const past = MOCK_ACCESS_HISTORY.filter((h) => h.status !== 'active');

  return (
    <SafeScreen className="px-0!" scrollable>
      <Header
        title="Access History"
        subtitle={`${MOCK_ACCESS_HISTORY.length} access events`}
        showBack
        backHref="/profile"
      />

      <div className="pt-2 pb-24 flex flex-col gap-6 text-left">
        {/* Active sessions */}
        {active.length > 0 && (
          <div className="flex flex-col">
            <div className="flex items-center gap-2 px-5 mb-3.5 select-none">
              <div className="w-2 h-2 rounded-full bg-success" />
              <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider">
                Active Sessions
              </h3>
              <span className="bg-success/15 text-success text-[10px] font-bold px-2 py-0.5 rounded-full">
                {active.length}
              </span>
            </div>
            {active.map((item, idx) => (
              <AccessHistoryItem
                key={item.id}
                item={item}
                isLast={idx === active.length - 1}
              />
            ))}
          </div>
        )}

        {/* Past access */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 px-5 mb-3.5 select-none">
            <div className="w-2 h-2 rounded-full bg-dark-text-muted" />
            <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider">
              Past Access
            </h3>
          </div>
          {past.map((item, idx) => (
            <AccessHistoryItem
              key={item.id}
              item={item}
              isLast={idx === past.length - 1}
            />
          ))}
        </div>

        {/* Privacy audit note */}
        <div className="mx-5 bg-dark-surface border border-dark-border rounded-2xl p-4 flex select-none mt-1">
          <p className="text-[11px] text-dark-text-muted leading-relaxed text-center w-full font-medium">
            🔒 All access events are permanently logged and cannot be modified. You can revoke any active session at any time.
          </p>
        </div>
      </div>
    </SafeScreen>
  );
}
