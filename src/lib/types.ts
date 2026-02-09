'use client';

import type { LucideIcon } from 'lucide-react';

export type UserRole = 'Admin' | 'Gestor de Projetos' | 'Gestor de Obra' | 'Projetos' | 'Obra';

export type Skill = {
  name: string;
  score: number; // 1-5
  description: string;
};

export type CollaborationMetric = {
  name: 'Mentoria Ativa' | 'Contribuição Cross-Team' | 'Feedback Construtivo';
  value: string; // e.g., "5 sessões" or "3 PRs"
  description: string;
}

export type CulturalFit = {
  name: 'Proatividade' | 'Ownership' | 'Foco no Cliente';
  description: string;
  evidence: string; // Example of behavior
}

export type Competency = Skill;
export type Objective = {
  title: string;
  keyResults: {
    description: string;
    progress: number;
  }[];
};
export type DevelopmentPoint = {
  type: 'strength' | 'opportunity';
  text: string;
};


export type TeamMember = {
  id: string;
  name: string;
  avatarUrl: string;
  avatarHint: string;
  function: string;
  discipline: string;
  company: string;
  status: 'Active' | 'Inactive';
  role: UserRole;
  email: string;
  whatsapp?: string;
  competencies?: Competency[];
  objectives?: Objective[];
  developmentPlan?: DevelopmentPoint[];
  collaborationMetrics?: CollaborationMetric[];
  culturalFit?: CulturalFit[];
};

export type Comment = {
  id: string;
  author: TeamMember;
  date: string;
  text: string;
};

// Represents the minutes of a meeting or a logbook entry
export type AtaStatus = 'Informativo' | 'Concluído' | 'Pendente' | 'Em Andamento' | 'Cancelado' | 'Aberto';
export type Ata = {
  id: string;
  date: string;
  project: string;
  discipline: string[];
  subject: string;
  responsibles: string[];
  status: AtaStatus;
  summary?: string;
  isGenerated?: boolean;
  suggestedTasks?: SuggestedTask[];
};

export type TaskStatus = 'Aberto' | 'Em Andamento' | 'Concluído' | 'Cancelado' | 'Pendente' | 'Arquivado';
export type TaskPriority = 'High' | 'Medium' | 'Low' | 'None';

export type AssigneeStatus = 'Pendente' | 'Concluído';

export type Assignee = {
  member: TeamMember;
  status: AssigneeStatus;
};

export type Task = {
  id: string;
  date: string; // Due Date
  project: string;
  discipline: string[];
  subject: string; // Title
  responsibles: string[]; // Main responsible people
  status: TaskStatus;
  summary?: string; // Description
  priority: TaskPriority;
  assignees: Assignee[];
  comments: Comment[];
  origin: 'manual' | 'ata';
  isGenerated?: boolean;
  imageUrl?: string;
  imageHint?: string;
  referenciaAta?: string;
};

export type ScheduleTask = {
  id: number;
  predecessors?: string;
  name: string;
  resource?: string;
  duration: string;
  start: string;
  end: string;
  baselineStart?: string;
  baselineEnd?: string;
  revisionCount?: number;
  progress: number;
  isSummary?: boolean;
  isSubHeader?: boolean;
  meetingLink?: string;
  children?: ScheduleTask[];
};

export type RenovationItem = {
  id: string;
  name: string;
  done: boolean;
};

export type RenovationStage = {
  id: string;
  title: string;
  description: string;
  materials: RenovationItem[];
  processes: RenovationItem[];
  clientUpdate?: {
    photoUrl: string;
    photoHint: string;
    notes: string;
  };
};

export type BudgetStatus = 'Em Estudo' | 'Fechado' | 'Revisado';

export type BudgetItem = {
  id: string;
  code: string;
  category: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  deadline?: string;
  paymentCondition?: string;
  supplier?: string;
  contactName?: string;
  contactPhone?: string;
  notes?: string;
};

export type Revision = {
  version: string;
  date: string;
  author: string;
  status: BudgetStatus;
  changes: string[];
};

export type Budget = {
  id: string;
  projectName: string;
  projectType: string;
  clients: string[];
  responsibleOffice: string;
  architect: string;
  address: string;
  revisionDate: string;
  version: string;
  status: BudgetStatus;
  items: BudgetItem[];
  total: number;
  area?: number;
  revisions?: Revision[];
};

export type AIIntegrationStatus = 'Inativa' | 'Configurada' | 'Ativa';
export type AIType = 'IA Generativa' | 'IA Analítica' | 'API Externa';
export type AICategory = 'Análise' | 'Classificação' | 'Geração de texto' | 'Validação' | 'Orquestração' | 'Outro';
export type AIAccessMethod = 'api' | 'webhook' | 'sdk';

export type AIIntegration = {
  id: string;
  name: string;
  type: AIType;
  category: AICategory;
  accessMethod: AIAccessMethod;
  status: AIIntegrationStatus;
  description: string;
  config: {
    apiKey?: string;
    endpoint?: string;
    model?: string;
  };
  notes?: string;
};

export type AIOrchestratorConfig = Record<string, string>;

export type ProjectHealthStatus = 'good' | 'warning' | 'danger' | 'neutral';

export type ProjectHealth = {
  id: string;
  name: string;
  isp: number; // Índice de Saúde do Projeto (0-100)
  costDeviation: number; // in percent
  scheduleAdherence: number; // in percent
  reworkIndex: number; // in percent
  pendingDecisions: number;
  status: ProjectHealthStatus;
  mainRisk: 'Custo' | 'Prazo' | 'Qualidade' | 'Escopo';
};

export type FinancialProject = {
  id: string;
  name: string;
  totalRevenue: number;
  budgetedCost: number;
  actualCost: number;
  profit: number;
  margin: number;
};

export type CashFlowData = {
  month: string;
  revenue: number;
  costs: number;
};

export type CostCategory = {
  name: string;
  value: number;
};

export type AccountEntry = {
  id: string;
  description: string;
  dueDate: string;
  amount: number;
  type: 'Payable' | 'Receivable';
  status: 'Pending' | 'Paid' | 'Received' | 'Overdue';
};

export type DisciplineInfo = {
  id: string; // Acronym e.g. 'ARQ'
  name: string; // Full name e.g. 'Arquitetura'
  color: string; // HSL color string for the tag
};

export type ChecklistItemStatus = 'pending' | 'checked' | 'unchecked' | 'not_applicable';

export type Checklist = {
  id: string;
  disciplineId: string;
  name: string; // This is the "Item" from user's request
  description: string;
  imageUrl?: string;
  status: ChecklistItemStatus;
};

export type Prompt = {
  id: string;
  title: string;
  description: string;
  prompt: string;
  version: string;
  purpose: string;
  preferredAIId?: string;
  fallbackAIId?: string;
};

// --- ESTRUTURAS PARA ECOSSISTEMA DE RH ---

export type EvaluationStatus = 'Pendente' | 'Concluído';
export type EvaluatorRole = 'Self' | 'Peer' | 'Manager' | 'Direct Report';

export type EvaluationQuestion = {
  id: string;
  text: string;
  type: 'rating' | 'text'; // Escala de 1-5 ou resposta aberta
};

export type EvaluationAnswer = {
  questionId: string;
  rating?: number; // Para perguntas do tipo 'rating'
  text?: string;   // Para perguntas do tipo 'text'
};

export type Evaluation360 = {
  id: string;
  evaluationCycle: string; // Ex: "Q3 2024"
  evaluated_id: string;   // ID do usuário avaliado
  evaluator_id: string;   // ID do usuário que está avaliando
  evaluator_role: EvaluatorRole;
  status: EvaluationStatus;
  answers: EvaluationAnswer[];
};

export type AssessmentTestType = 'Big Five' | 'DISC' | 'MBTI' | 'Pontos Fortes';

export type AssessmentQuestion = {
  id: string;
  text: string;
  axis: string; // e.g., 'openness', 'dominance'
  direction: 1 | -1; // How the score affects the axis
};

export type AssessmentResult = {
  userId: string;
  testType: AssessmentTestType;
  scores: { subject: string; score: number; fullMark: number }[]; // For radar chart
  completedAt: string;
  request_reset?: boolean;
};

// --- LXP MODULE ---

export type CourseRecommendationMapping = {
  disc?: ('D' | 'I' | 'S' | 'C')[];
  mbti?: string[];
  bigFive?: ('low_openness' | 'high_conscientiousness' | 'low_agreeableness' | 'high_neuroticism')[];
  strengths?: string[];
};

export type Course = {
  id: string;
  title: string;
  instructor: string;
  type: 'Interno' | 'Externo';
  tags: string[];
  description?: string;
  recommendationMapping: CourseRecommendationMapping;
};

export type UserProgress = {
  status: 'not-started' | 'in-progress' | 'completed';
  completionDate?: string;
  certificateId?: string;
};

// --- INSTITUTIONAL & PORTFOLIO ---

export type InstitutionalValue = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type PortfolioProject = {
  id: string;
  projectName: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  category: string;
  teamMemberIds: string[]; // Array of TeamMember IDs
  clientTestimonial?: string;
  clientAuthor?: string;
};

// --- COMMERCIAL ---

export type GoNoGoCategory = 'Capacidade Técnica' | 'Saúde Financeira' | 'Relação Estratégica' | 'Prazo e Logística' | 'Concorrência';

export type ProposalStatus = 'Em Elaboração' | 'Enviada' | 'Em Negociação' | 'Ganha' | 'Perdida' | 'Expirada';

export type CommercialProposal = {
  id: string;
  projectName: string;
  client: string;
  status: ProposalStatus;
  value: number;
  createdAt: string; // ISO date string
  validityDate?: string; // ISO date string
  discipline?: string;
  scope?: string;
};

export type PartnerType = 'Cliente' | 'Fornecedor' | 'Projetista';
export type PartnerHomologationStatus = 'Em Análise' | 'Homologado' | 'Suspenso';
export type PartnerDocument = {
  contratoSocial: boolean;
  certidoes: boolean;
  portfolio: boolean;
}

export type Partner = {
  id: string;
  name: string;
  cnpj: string;
  type: PartnerType;
  homologationStatus: PartnerHomologationStatus;
  documents: PartnerDocument;
};

// --- IA & Meeting Processing ---

export type SuggestedTask = {
  title: string;
  description: string;
  assignee: string;
  priority: TaskPriority;
  is_final_decision?: boolean;
  pending_conclusion?: boolean;
};

export type PerformanceClimateAnalysis = {
  tensionIndex: number; // 1-10
  stanceAnalysis: string; // e.g., 'Colaborativa', 'Defensiva', 'Ríspida'
  frictionPoints: string[]; // e.g., ['EST vs HID', 'ARQ vs PRAZO']
  subjectiveRiskAlert?: string; // e.g., 'Risco de pleito de custo extra identificado.'
};

export type MeetingProcessingResult = {
  ata_markdown: string;
  suggested_tasks: SuggestedTask[];
  warnings?: string[];
  projectImpacts?: string[];
  performanceClimateAnalysis?: PerformanceClimateAnalysis;
};

// --- Project Analysis ---
export type ConflictStatus = 'Pendente' | 'Em Andamento' | 'Concluído' | 'Cancelado';

export type AnalysisConflict = {
  id: string;
  disciplines: string[];
  description: string;
  severity: 'Baixa' | 'Média' | 'Alta';
  status: ConflictStatus;
};

export type CompatibilityAnalysisResult = {
  projectId: string;
  conflicts: AnalysisConflict[];
};

// --- SCHEDULE AUDITOR ---

export type LogicError = {
    taskId: number;
    taskName: string;
    errorType: 'Tarefa Solta' | 'Restrição Fixa';
    description: string;
};

export type DesignerPerformance = {
    name: string;
    rating: number; // 0-10
    onTimePercentage: number;
    reworkIndex: number; // Correlation with compatibility conflicts
    notes: string;
};

export type ScheduleAuditResult = {
    logicErrors: LogicError[];
    impactPrediction: string; // Summary text
    designerRanking: DesignerPerformance[];
};

// --- Governance ---
export type GovernanceCriticalAction = {
  taskId: string;
  subject: string;
  daysOverdue: number;
  responsible: string;
  project: string;
  dueDate: string;
};

export type GovernanceDeadlineRisk = {
  taskId: string;
  subject: string;
  responsible: string;
  dueDate: string;
  project: string;
};

export type GovernanceUnassignedTask = {
  taskId: string;
  subject: string;
};

export type GovernanceAnalysisResult = {
  criticalActions: GovernanceCriticalAction[];
  deadlineRisks: GovernanceDeadlineRisk[];
  suggestedMessage: string;
  unassignedTasks: GovernanceUnassignedTask[];
};
