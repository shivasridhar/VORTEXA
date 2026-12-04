import React, { useState } from 'react';
import { SafeScreen } from '../../components/layout/SafeScreen';
import { Header } from '../../components/layout/Header';
import { ConsentCard } from '../../components/consent/ConsentCard';
import { MOCK_CONSENT_REQUESTS } from '../../constants/mockData';
import { ConsentRequest } from '../../types/health';

export default function ConsentList() {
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
    <SafeScreen scrollable>
      <Header
        title="Consent Requests"
        subtitle={`${pending.length} pending review`}
        showBack
      />

      <div className="flex flex-col gap-6 pt-2 pb-24">
        {/* Pending approvals section */}
        {pending.length > 0 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 select-none">
              <div className="w-2 h-2 rounded-full bg-warning" />
              <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider text-left">
                Pending Approval
              </h3>
            </div>
            {pending.map((consent) => (
              <ConsentCard
                key={consent.id}
                consent={consent}
                onApprove={() => handleApprove(consent.id)}
                onReject={() => handleReject(consent.id)}
              />
            ))}
          </div>
        )}

        {/* Reviewed consents section */}
        {reviewed.length > 0 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 select-none">
              <div className="w-2 h-2 rounded-full bg-dark-text-muted" />
              <h3 className="text-xs font-bold text-dark-text-secondary uppercase tracking-wider text-left">
                Reviewed
              </h3>
            </div>
            {reviewed.map((consent) => (
              <ConsentCard key={consent.id} consent={consent} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {pending.length === 0 && reviewed.length === 0 && (
          <div className="flex flex-col items-center text-center py-16 px-6 gap-3.5 select-none">
            <h3 className="text-base font-bold text-dark-text-secondary">No Consent Requests</h3>
            <p className="text-xs text-dark-text-muted leading-relaxed max-w-xs">
              You'll see requests from doctors and hospitals here when they need access to your Health Twin.
            </p>
          </div>
        )}
      </div>
    </SafeScreen>
  );
}
