// ─── Health Record Types ───────────────────────────────────────────────────

export type RecordType =
  | 'prescription'
  | 'lab_report'
  | 'scan'
  | 'diagnosis'
  | 'allergy'
  | 'vaccination';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type ConsentStatus = 'pending' | 'approved' | 'rejected' | 'expired' | 'revoked';
export type AlertType = 'drug_interaction' | 'duplicate_medication' | 'allergy_conflict' | 'dosage_warning';

export interface Patient {
  id: string;
  healthId: string;
  name: string;
  dob: string;
  bloodGroup: string;
  phone: string;
  email: string;
  avatar?: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  healthScore: number;
}

export interface HealthRecord {
  id: string;
  type: RecordType;
  title: string;
  hospital: string;
  doctor: string;
  date: string;
  verified: boolean;
  summary?: string;
  tags?: string[];
}

export interface Prescription extends HealthRecord {
  type: 'prescription';
  medications: Medication[];
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface LabReport extends HealthRecord {
  type: 'lab_report';
  labName: string;
  results?: string;
}

export interface ConsentRequest {
  id: string;
  hospitalName: string;
  hospitalId: string;
  doctorName: string;
  doctorSpecialty: string;
  reason: string;
  requestedRecords: RecordType[];
  duration: string;
  durationDays: number;
  riskLevel: RiskLevel;
  requestedAt: string;
  status: ConsentStatus;
  recommendation?: string;
}

export interface AccessHistory {
  id: string;
  hospitalName: string;
  doctorName: string;
  accessedAt: string;
  expiresAt: string;
  recordsAccessed: RecordType[];
  reason: string;
  status: 'active' | 'expired' | 'revoked';
}

export interface SafetyAlert {
  id: string;
  type: AlertType;
  title: string;
  description: string;
  severity: RiskLevel;
  medications?: string[];
  recommendation: string;
  detectedAt: string;
  dismissed: boolean;
}

export interface TimelineEvent {
  id: string;
  type: RecordType;
  title: string;
  subtitle: string;
  hospital: string;
  date: string;
  icon: string;
}
