
export type Role = 'ASN' | 'SUPERVISOR' | 'REVIEWER';

export interface User {
  id: number;
  email: string;
  password?: string; // Should not be stored long-term
  role: Role;
  name: string;
  asnId?: number; // Link to ASN data if user is an ASN
  subordinateIds?: number[]; // Link to ASN data for supervisors
}

export type AsnStatus = 'PNS' | 'CPNS';
export type ValidationStatus = 'AI_SCORED' | 'PENDING_REVIEW' | 'REVIEW_COMPLETE' | 'APPROVED' | 'APPEALED';

export interface PerformanceScore {
  kinerja: number;
  kompetensi: number;
  perilaku: number;
  pelatihan: number;
}

export interface PerformanceHistory {
  period: string;
  score: number;
}

export interface Review {
  reviewerId: number;
  decision: 'VALID' | 'INVALID';
  comment: string;
}

export interface ASN {
  id: number;
  name: string;
  jabatan: string;
  unitKerja: string;
  status: AsnStatus;
  scores: PerformanceScore;
  aiScore: number;
  finalScore?: number;
  history: PerformanceHistory[];
  aiRecommendation: 'Promosi' | 'Pelatihan' | 'Rotasi' | 'Pembinaan';
  validationStatus: ValidationStatus;
  supervisorReason?: string;
  reviews?: Review[];
}

export interface CpnsCheckpoint {
  month: number;
  title: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  aiFeedback: string;
  tasks: string[];
}
