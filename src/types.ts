export interface EPIOption {
  id: string;
  name: string;
  caDefault: string;
  lifetimeDays: number;
  category: string;
}

export interface Employee {
  id: string;
  name: string;
  cpf: string;
  role: string;
  sector: string;
  asoStatus: "Válido" | "Vencido" | "Pendente";
  asoDueDate: string;
}

export interface EPIReceipt {
  id: string;
  employeeName: string;
  employeeCpf: string;
  epiName: string;
  caNumber: string;
  issueDate: string;
  expiryDate: string;
  verificationType: "facial" | "digital" | "signature";
  signatureData?: string; // canvas draw URL or photo url
  verificationToken: string;
}

export interface SafetyAlert {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "warning" | "info";
  date: string;
  resolved: boolean;
  refNorm: string;
  costImpact?: number;
}

export interface SafetyDeviation {
  id: string;
  sector: string;
  description: string;
  reportedBy: string;
  reportedAt: string;
  riskLevel: "Baixo" | "Médio" | "Alto" | "Crítico";
  status: "Pendente" | "Em Análise" | "Resolvido";
  actionTaken?: string;
}

export interface APRHazard {
  id: string;
  label: string;
  category: "Físico" | "Químico" | "Biológico" | "Ergonômico" | "Acidente";
}

export interface APRMeasure {
  id: string;
  label: string;
}

export interface APRDocument {
  id: string;
  title: string;
  sector: string;
  description: string;
  hazards: string[];
  measures: string[];
  team: string[];
  riskLevel: "Baixo" | "Médio" | "Alto";
  approvedBy: string;
  createdAt: string;
}

export interface Course {
  id: string;
  title: string;
  norm: string;
  duration: string;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: number; // index of correct option
}

export interface Certificate {
  id: string;
  studentName: string;
  courseTitle: string;
  date: string;
  certCode: string;
}
