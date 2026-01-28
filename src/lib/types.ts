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
  discipline: 'Engineering' | 'Design' | 'Management' | 'QA';
  company: string;
  status: 'Active' | 'Inactive';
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
