import {
  Patient,
  Prescription,
  LabReport,
  HealthRecord,
  ConsentRequest,
  AccessHistory,
  SafetyAlert,
  TimelineEvent,
} from '../types/health';

// ─── Patient ─────────────────────────────────────────────────────────────────

export const MOCK_PATIENT: Patient = {
  id: 'p-001',
  healthId: 'MFG-2026-IN-084521',
  name: 'Arjun Sharma',
  dob: '1992-07-14',
  bloodGroup: 'B+',
  phone: '+91 98765 43210',
  email: 'arjun.sharma@gmail.com',
  healthScore: 82,
  emergencyContact: {
    name: 'Priya Sharma',
    relation: 'Spouse',
    phone: '+91 98765 12340',
  },
};

// ─── Prescriptions ───────────────────────────────────────────────────────────

export const MOCK_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx-001',
    type: 'prescription',
    title: 'Hypertension Management',
    hospital: 'Apollo Hospitals',
    doctor: 'Dr. Kavitha Rao',
    date: '2026-05-28',
    verified: true,
    summary: 'Routine prescription for blood pressure control',
    tags: ['cardiac', 'chronic'],
    medications: [
      { name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', duration: '90 days' },
      { name: 'Telmisartan', dosage: '40mg', frequency: 'Once daily', duration: '90 days' },
    ],
  },
  {
    id: 'rx-002',
    type: 'prescription',
    title: 'Respiratory Infection',
    hospital: 'Fortis Healthcare',
    doctor: 'Dr. Ramesh Iyer',
    date: '2026-04-12',
    verified: true,
    summary: 'Antibiotics and supportive care for bronchitis',
    tags: ['acute', 'respiratory'],
    medications: [
      { name: 'Azithromycin', dosage: '500mg', frequency: 'Once daily', duration: '5 days' },
      { name: 'Montelukast', dosage: '10mg', frequency: 'Once daily', duration: '10 days' },
      { name: 'Salbutamol Inhaler', dosage: '100mcg', frequency: 'As needed', duration: '14 days' },
    ],
  },
  {
    id: 'rx-003',
    type: 'prescription',
    title: 'Vitamin D Deficiency',
    hospital: 'Max Healthcare',
    doctor: 'Dr. Sunita Mehta',
    date: '2025-08-05',
    verified: true,
    summary: 'Supplementation for Vitamin D and B12',
    tags: ['nutritional'],
    medications: [
      { name: 'Cholecalciferol', dosage: '60000 IU', frequency: 'Weekly', duration: '8 weeks' },
      { name: 'Methylcobalamin', dosage: '1500mcg', frequency: 'Once daily', duration: '30 days' },
    ],
  },
];

// ─── Lab Reports ─────────────────────────────────────────────────────────────

export const MOCK_LAB_REPORTS: LabReport[] = [
  {
    id: 'lab-001',
    type: 'lab_report',
    title: 'Complete Blood Count (CBC)',
    hospital: 'Apollo Hospitals',
    doctor: 'Dr. Kavitha Rao',
    labName: 'Apollo Diagnostics',
    date: '2026-05-20',
    verified: true,
    summary: 'HB: 13.2 g/dL | WBC: 7800/μL | Platelets: 2.1L/μL',
    tags: ['routine'],
  },
  {
    id: 'lab-002',
    type: 'lab_report',
    title: 'Lipid Profile',
    hospital: 'Fortis Healthcare',
    doctor: 'Dr. Ramesh Iyer',
    labName: 'SRL Diagnostics',
    date: '2025-09-15',
    verified: true,
    summary: 'Total Cholesterol: 195 mg/dL | LDL: 118 mg/dL | HDL: 42 mg/dL',
    tags: ['cardiac', 'routine'],
  },
  {
    id: 'lab-003',
    type: 'lab_report',
    title: 'HbA1c & Fasting Glucose',
    hospital: 'Max Healthcare',
    doctor: 'Dr. Sunita Mehta',
    labName: 'Thyrocare',
    date: '2025-08-01',
    verified: true,
    summary: 'HbA1c: 5.6% | Fasting Glucose: 98 mg/dL',
    tags: ['diabetes', 'routine'],
  },
];

// ─── Other Records ────────────────────────────────────────────────────────────

export const MOCK_SCANS: HealthRecord[] = [
  {
    id: 'sc-001',
    type: 'scan',
    title: 'Chest X-Ray PA View',
    hospital: 'Fortis Healthcare',
    doctor: 'Dr. Ramesh Iyer',
    date: '2026-04-10',
    verified: true,
    summary: 'Mild hyperinflation noted. No active consolidation.',
    tags: ['respiratory', 'radiology'],
  },
];

export const MOCK_DIAGNOSES: HealthRecord[] = [
  {
    id: 'dx-001',
    type: 'diagnosis',
    title: 'Essential Hypertension (Stage 1)',
    hospital: 'Apollo Hospitals',
    doctor: 'Dr. Kavitha Rao',
    date: '2025-06-15',
    verified: true,
    summary: 'BP: 138/88 mmHg. Lifestyle modifications + pharmacotherapy initiated.',
    tags: ['chronic', 'cardiac'],
  },
];

export const MOCK_ALLERGIES: HealthRecord[] = [
  {
    id: 'al-001',
    type: 'allergy',
    title: 'Penicillin Allergy',
    hospital: 'Apollo Hospitals',
    doctor: 'Dr. Kavitha Rao',
    date: '2023-03-12',
    verified: true,
    summary: 'Severe allergic reaction (anaphylaxis) documented. Avoid all penicillin-class antibiotics.',
    tags: ['critical', 'allergy'],
  },
  {
    id: 'al-002',
    type: 'allergy',
    title: 'Dust Mite Sensitivity',
    hospital: 'Max Healthcare',
    doctor: 'Dr. Sunita Mehta',
    date: '2025-01-20',
    verified: true,
    summary: 'Mild allergic rhinitis. Antihistamine PRN recommended.',
    tags: ['environmental'],
  },
];

export const MOCK_VACCINATIONS: HealthRecord[] = [
  {
    id: 'vx-001',
    type: 'vaccination',
    title: 'COVID-19 Booster (Covishield)',
    hospital: 'AIIMS Delhi',
    doctor: 'Vaccination Drive',
    date: '2023-09-01',
    verified: true,
    summary: 'Precautionary dose administered. Next due: 2026.',
    tags: ['covid'],
  },
  {
    id: 'vx-002',
    type: 'vaccination',
    title: 'Influenza Vaccine',
    hospital: 'Max Healthcare',
    doctor: 'Dr. Sunita Mehta',
    date: '2025-09-20',
    verified: true,
    summary: 'Annual flu vaccine (Quadrivalent). Next due: Sept 2026.',
    tags: ['annual'],
  },
];

// ─── Consent Requests ─────────────────────────────────────────────────────────

export const MOCK_CONSENT_REQUESTS: ConsentRequest[] = [
  {
    id: 'cr-001',
    hospitalName: 'Narayana Health',
    hospitalId: 'NH-BLR-042',
    doctorName: 'Dr. Pradeep Nair',
    doctorSpecialty: 'Cardiologist',
    reason: 'Pre-operative cardiac assessment for upcoming knee replacement surgery.',
    requestedRecords: ['prescription', 'lab_report', 'diagnosis'],
    duration: '7 days',
    durationDays: 7,
    riskLevel: 'low',
    requestedAt: '2026-06-01T10:30:00Z',
    status: 'pending',
    recommendation: 'Safe to Approve — Limited scope, reputed hospital, short duration.',
  },
  {
    id: 'cr-002',
    hospitalName: 'Medanta The Medicity',
    hospitalId: 'MM-GGN-018',
    doctorName: 'Dr. Ananya Krishnan',
    doctorSpecialty: 'Pulmonologist',
    reason: 'Comprehensive review of respiratory history for chronic management.',
    requestedRecords: ['prescription', 'lab_report', 'scan', 'diagnosis'],
    duration: '30 days',
    durationDays: 30,
    riskLevel: 'medium',
    requestedAt: '2026-05-29T14:15:00Z',
    status: 'pending',
    recommendation: 'Review Carefully — Extended duration, verify with hospital directly.',
  },
];

// ─── Access History ────────────────────────────────────────────────────────────

export const MOCK_ACCESS_HISTORY: AccessHistory[] = [
  {
    id: 'ah-001',
    hospitalName: 'Apollo Hospitals',
    doctorName: 'Dr. Kavitha Rao',
    accessedAt: '2026-06-18T09:00:00Z',
    expiresAt: '2026-06-25T09:00:00Z',
    recordsAccessed: ['prescription', 'lab_report'],
    reason: 'Follow-up consultation for hypertension management',
    status: 'active',
  },
  {
    id: 'ah-002',
    hospitalName: 'Fortis Healthcare',
    doctorName: 'Dr. Ramesh Iyer',
    accessedAt: '2025-10-12T11:00:00Z',
    expiresAt: '2025-10-19T11:00:00Z',
    recordsAccessed: ['prescription', 'scan'],
    reason: 'Respiratory infection treatment',
    status: 'expired',
  },
  {
    id: 'ah-003',
    hospitalName: 'Max Healthcare',
    doctorName: 'Dr. Sunita Mehta',
    accessedAt: '2025-08-05T10:30:00Z',
    expiresAt: '2025-08-12T10:30:00Z',
    recordsAccessed: ['lab_report', 'diagnosis'],
    reason: 'Annual health check-up review',
    status: 'expired',
  },
  {
    id: 'ah-004',
    hospitalName: 'AIIMS Delhi',
    doctorName: 'Dr. Mohan Gupta',
    accessedAt: '2025-07-20T08:00:00Z',
    expiresAt: '2025-07-21T08:00:00Z',
    recordsAccessed: ['allergy', 'prescription'],
    reason: 'Emergency consultation — allergic reaction',
    status: 'revoked',
  },
];

// ─── Safety Alerts ────────────────────────────────────────────────────────────

export const MOCK_SAFETY_ALERTS: SafetyAlert[] = [
  {
    id: 'sa-001',
    type: 'drug_interaction',
    title: 'Potential Drug Interaction Detected',
    description: 'Amlodipine (Apollo, May 2026) and Salbutamol Inhaler (Fortis, Apr 2026) may cause additive hypotensive effects when used together.',
    severity: 'high',
    medications: ['Amlodipine 5mg', 'Salbutamol 100mcg'],
    recommendation: 'Consult Dr. Kavitha Rao or Dr. Ramesh Iyer before continuing both medications simultaneously.',
    detectedAt: '2026-05-28T12:00:00Z',
    dismissed: false,
  },
  {
    id: 'sa-002',
    type: 'allergy_conflict',
    title: 'Allergy Risk: Pending Consent',
    description: 'Dr. Ananya Krishnan (Medanta) has requested access to respiratory records. Penicillin allergy on file — ensure prescribing doctor is aware.',
    severity: 'medium',
    medications: ['Penicillin class'],
    recommendation: 'Confirm allergy information is shared with any new prescribing physician.',
    detectedAt: '2026-05-29T15:00:00Z',
    dismissed: false,
  },
  {
    id: 'sa-003',
    type: 'duplicate_medication',
    title: 'Potential Duplicate Supplementation',
    description: 'Cholecalciferol (Vitamin D) prescribed by Max Healthcare. Check if any other OTC Vitamin D supplement is being taken concurrently.',
    severity: 'low',
    medications: ['Cholecalciferol 60000 IU'],
    recommendation: 'Review OTC supplement intake with your physician to avoid Vitamin D toxicity.',
    detectedAt: '2025-08-06T08:00:00Z',
    dismissed: false,
  },
];

// ─── Timeline Events ──────────────────────────────────────────────────────────

export const MOCK_TIMELINE: TimelineEvent[] = [
  {
    id: 'tl-001',
    type: 'prescription',
    title: 'Hypertension Prescription',
    subtitle: 'Amlodipine + Telmisartan prescribed',
    hospital: 'Apollo Hospitals',
    date: '2026-05-28',
    icon: 'medical',
  },
  {
    id: 'tl-002',
    type: 'lab_report',
    title: 'CBC Report Received',
    subtitle: 'All parameters within normal range',
    hospital: 'Apollo Diagnostics',
    date: '2026-05-20',
    icon: 'flask',
  },
  {
    id: 'tl-003',
    type: 'prescription',
    title: 'Respiratory Infection Treatment',
    subtitle: 'Azithromycin + Montelukast prescribed',
    hospital: 'Fortis Healthcare',
    date: '2026-04-12',
    icon: 'medical',
  },
  {
    id: 'tl-004',
    type: 'scan',
    title: 'Chest X-Ray',
    subtitle: 'Mild hyperinflation, no consolidation',
    hospital: 'Fortis Radiology',
    date: '2026-04-10',
    icon: 'scan',
  },
  {
    id: 'tl-005',
    type: 'vaccination',
    title: 'Flu Vaccine Administered',
    subtitle: 'Quadrivalent Influenza (Annual)',
    hospital: 'Max Healthcare',
    date: '2025-09-20',
    icon: 'shield-checkmark',
  },
  {
    id: 'tl-006',
    type: 'lab_report',
    title: 'Lipid Profile',
    subtitle: 'Cholesterol borderline — dietary changes advised',
    hospital: 'SRL Diagnostics',
    date: '2025-09-15',
    icon: 'flask',
  },
  {
    id: 'tl-007',
    type: 'lab_report',
    title: 'HbA1c & Glucose',
    subtitle: 'Pre-diabetic range — lifestyle counselling given',
    hospital: 'Thyrocare',
    date: '2025-08-01',
    icon: 'flask',
  },
  {
    id: 'tl-008',
    type: 'prescription',
    title: 'Vitamin D Supplementation',
    subtitle: 'Cholecalciferol 60000 IU weekly',
    hospital: 'Max Healthcare',
    date: '2025-08-05',
    icon: 'medical',
  },
  {
    id: 'tl-009',
    type: 'diagnosis',
    title: 'Hypertension Diagnosed',
    subtitle: 'Stage 1 Essential Hypertension',
    hospital: 'Apollo Hospitals',
    date: '2025-06-15',
    icon: 'heart',
  },
  {
    id: 'tl-010',
    type: 'allergy',
    title: 'Penicillin Allergy Recorded',
    subtitle: 'Anaphylaxis risk — critical alert',
    hospital: 'Apollo Hospitals',
    date: '2023-03-12',
    icon: 'warning',
  },
];
