export type UserRole = 'Admin' | 'Gestor de Projetos' | 'Gestor de Obra' | 'Projetos' | 'Obra';

export type LogEntry = {
  id: string;
  date: string;
  project: string;
  discipline: 'Engineering' | 'Design' | 'Management' | 'QA';
  responsible: string;
  type: 'Meeting' | 'Decision' | 'Occurrence' | 'Action';
  status: 'Open' | 'In Progress' | 'Done' | 'Canceled';
  observations: string;
};

export type Competency = {
  name: string;
  score: number; // e.g., 1-5
  description: string;
};

export type KeyResult = {
  description: string;
  progress: number; // 0-100
};

export type Objective = {
  title: string;
  keyResults: KeyResult[];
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
};

export type AtaStatus = 'Informativo' | 'Concluído' | 'Pendente';

export type Ata = {
  id: string;
  date: string;
  discipline: string;
  subject: string;
  responsibles: string[];
  status: AtaStatus;
  summary?: string;
  isGenerated?: boolean;
};

export type Comment = {
  id: string;
  author: TeamMember;
  date: string;
  text: string;
};

export type TaskStatus = 'Open' | 'In Progress' | 'Done';

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  priority: 'High' | 'Medium' | 'Low' | 'None';
  discipline: string;
  responsible: string;
  dueDate: string;
  project: string;
  assignees: TeamMember[];
  comments: Comment[];
  description: string;
};

export type ScheduleTask = {
  id: number;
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
};

export type AIIntegrationStatus = 'active' | 'inactive';
export type AIType = 'transcription' | 'summary' | 'analysis' | 'chatbot' | 'image_generation' | 'other';
export type AIAccessMethod = 'api' | 'webhook' | 'sdk';

export type AIIntegration = {
  id: string;
  name: string;
  type: AIType;
  accessMethod: AIAccessMethod;
  status: AIIntegrationStatus;
  description: string;
  config: Record<string, string>;
  notes?: string;
};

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

export type ChecklistItem = {
  id: string;
  text: string;
  status: ChecklistItemStatus;
};

export type Checklist = {
  id: string;
  disciplineId: string; // e.g., 'ARQ'
  name: string;
  items: ChecklistItem[];
};

export type Prompt = {
  id: string;
  title: string;
  description: string;
  prompt: string;
  author: string;
  tags: string[];
};
