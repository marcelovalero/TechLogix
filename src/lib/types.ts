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
};

export type MeetingMinute = {
  id: string;
  logId: string;
  date: string;
  participants: string[];
  agenda: string;
  decisions: string;
  actions: string;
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


export type ChecklistItem = {
  id: string;
  description: string;
  category: 'Verification' | 'Pendency' | 'Approval';
  status: 'Pending' | 'Completed' | 'Not Applicable';
  logId: string;
};

export type HistoryLog = {
  id: string;
  date: string;
  action: string;
  origin: string;
  impact: string;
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
