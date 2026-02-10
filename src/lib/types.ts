'use client';

import type { LucideIcon } from 'lucide-react';

export type EntityId = string; // Alias para facilitar busca/substituição futura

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
  id: EntityId;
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
  id: EntityId;
  author: TeamMember;
  date: string;
  text: string;
};

// Represents the minutes of a meeting or a logbook entry
export type AtaStatus = 'Informativo' | 'Concluído' | 'Pendente' | 'Em Andamento' | 'Cancelado' | 'Aberto';
export type Ata = {
  id: EntityId;
  tenantId?: string;
  date: string;
  project: EntityId;
  discipline: string[];
  subject: string;
  responsibles: EntityId[];
  status: AtaStatus;
  contentOfficial: string;
  contentStrategic?: string;
  hasStrategicAnalysis: boolean;
  isGenerated?: boolean;
  suggestedTasks?: SuggestedTask[];
  createdAt?: string;
  createdBy?: EntityId;
  auditLog?: {
    lastEditedBy: EntityId;
    lastEditedAt: string;
  };
};

export type TaskStatus = 'Aberto' | 'Em Andamento' | 'Concluído' | 'Cancelado' | 'Pendente' | 'Arquivado';
export type TaskPriority = 'High' | 'Medium' | 'Low' | 'None';

export type AssigneeStatus = 'Pendente' | 'Concluído';

export type Assignee = {
  member: TeamMember;
  status: AssigneeStatus;
};

export type Task = {
  id: EntityId;
  date: string; // Due Date
  project: EntityId;
  discipline: string[];
  subject: string; // Title
  responsibles: EntityId[]; // Main responsible people
  status: TaskStatus;
  summary?: string; // Description
  priority: TaskPriority;
  assignees: Assignee[];
  comments: Comment[];
  origin: 'manual' | 'ata' | 'check-list';
  isGenerated?: boolean;
  attachments?: string[]; // Array of base64 strings
  referenciaAta?: EntityId;
  note?: string;
  technicalSpecs?: {
    plannedQuantity: number;
    measuredQuantity: number;
    unit: 'm²' | 'm³' | 'kg' | 'un' | 'm';
    isVerified: boolean;
  };
};

type BaseScheduleTask = {
  id: string;
  predecessors?: string;
  name: string;
  resource?: string;
  duration: string;
  start: string;
  end: string;
  progress: number;
  isSummary?: boolean;
  isSubHeader?: boolean;
  meetingLink?: string;
  children?: ScheduleTask[];
  baselineStart?: string;
  baselineEnd?: string;
  revisionCount?: number;
};

export type DesignTask = BaseScheduleTask & {
  type: 'DESIGN';
  discipline?: 'ARCH' | 'STRUC' | 'MEP';
  revisionStatus?: 'R0' | 'R1' | 'FOR_CONSTRUCTION';
  approver?: string;
};

export type ExecutionTask = BaseScheduleTask & {
  type: 'EXECUTION';
  linkedFVS?: string;
  crew?: string;
  unit?: 'm2' | 'm3' | 'un' | 'kg';
};

export type ScheduleTask = DesignTask | ExecutionTask;


export type BudgetStatus = 'Em Estudo' | 'Fechado' | 'Revisado';

export type BudgetItem = {
  id: EntityId;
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
  id: EntityId;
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
  id: EntityId;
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

export type AIConfig = {
    dailySpendLimitUSD: number;
};

export type AIUsageLog = {
    id: string;
    timestamp: string;
    userId: string;
    modelId: string;
    costUSD: number;
    latencyMs: number;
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
  id: EntityId;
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
  id: EntityId;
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
  id: EntityId;
  disciplineId: string;
  name: string; // This is the "Item" from user's request
  description: string;
  imageUrl?: string;
  status: ChecklistItemStatus;
};

export type Prompt = {
  id: EntityId;
  title: string;
  description: string;
  prompt: string;
  version: string;
  purpose: string;
  preferredAIId?: string;
  fallbackAIId?: string;
};

// --- ESTRUTURAS PARA ECOSSISTEMA DE RH ---

export type AssessmentTestType = 'Big Five' | 'DISC' | 'MBTI' | 'Pontos Fortes';

export type AssessmentQuestion = {
  id: string;
  text: string;
  axis: string; // e.g., 'openness', 'dominance'
  direction: 1 | -1; // How the score affects the axis
};

export type AssessmentResult = {
  userId: EntityId;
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
  id: EntityId;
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
  id: EntityId;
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
  id: EntityId;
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

export type IssueStatus = 'Draft' | 'SentToACC' | 'Resolved';
export type IssuePriority = 'Baixa' | 'Média' | 'Alta' | 'Crítica';

export interface ProjectIssue {
  id: string;
  projectId: string;
  discipline: 'EST' | 'HID' | 'ELE' | 'ARQ' | 'AC';
  rawInput: string; // O que o usuário escreveu ou falou
  refinedDescription: string; // O texto gerado pela IA
  technicalSuggestion: string; // Proposta de solução da IA
  attachments: string[]; // Base64 ou URLs das imagens/anexos
  status: IssueStatus;
  priority: IssuePriority;
  location: string; // Ex: Pavimento 05 - Setor B
}


// --- SCHEDULE AUDITOR ---

export type LogicError = {
    taskId: string;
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

export type OptimizationSuggestion = {
    type: 'Fast Tracking' | 'Crashing';
    suggestion: string;
    gain: string;
    costImpact?: string;
};


// --- Governance ---
export type GovernanceCriticalAction = {
  taskId: EntityId;
  subject: string;
  daysOverdue: number;
  responsible: string;
  project: string;
  dueDate: string;
};

export type GovernanceDeadlineRisk = {
  taskId: EntityId;
  subject: string;
  responsible: string;
  dueDate: string;
  project: string;
};

export type GovernanceUnassignedTask = {
  taskId: EntityId;
  subject: string;
};

export type GovernanceAnalysisResult = {
  criticalActions: GovernanceCriticalAction[];
  deadlineRisks: GovernanceDeadlineRisk[];
  suggestedMessage: string;
  unassignedTasks: GovernanceUnassignedTask[];
};

// --- Daily Reports (RDO) & Mobile ---

export type WeatherCondition = 'Sol' | 'Chuva' | 'Nublado';

export type ManpowerEntry = { 
  trade: string; 
  qty: number; 
  company: string; 
};

export type ActivityEntry = { 
  taskId: EntityId; 
  description: string; 
  progress: number; // % de avanço do dia
  status: 'Iniciado' | 'Em Andamento' | 'Concluído';
};

export type ChecklistFVSItem = { 
  description: string; 
  status: 'Conforme' | 'Não Conforme' | 'N/A'; 
  observation?: string 
};

export interface DailyReport {
  id: EntityId;
  projectId: EntityId;
  date: string; // YYYY-MM-DD
  weather: { morning: WeatherCondition; afternoon: WeatherCondition; };
  manpower: ManpowerEntry[];
  activities: ActivityEntry[];
  checklist: {
    items: ChecklistFVSItem[];
    completedBy: EntityId; // TeamMember ID
    signatureUrl?: string; // base64
  };
  occurrences: string; // Fatos relevantes, atrasos ou acidentes
}

export type ChecklistType = 'PROJETO' | 'OBRA_FVS';

export interface WorkChecklist {
  id: string;
  projectId: string;
  type: 'OBRA_FVS';
  serviceCategory: string; // Ex: Concretagem, Alvenaria, Impermeabilização
  inspectorName: string;
  status: 'APROVADO' | 'REPROVADO' | 'COM_RESSALVAS';
  pdfUrl: string;
  extractedData?: {
    nonConformities: number;
    completionRate: number;
  };
}

export interface MobileSubmission {
  source: 'BERTON_MOBILE_APP';
  type: 'FVS_OBRA'; // Identificador único para não confundir com Projeto
  projectId: string;
  taskId: string;
  inspector: string;
  timestamp: string;
  location?: { lat: number; lng: number };
  items: Array<{
    id: string;
    label: string;
    result: 'CONFORME' | 'NAO_CONFORME' | 'NA';
    photoUrl?: string;
  }>;
}

export type SyncStatus = {
  id: string;
  taskName: string;
  time: string;
  user: string;
  ic: number;
  status: string;
};
