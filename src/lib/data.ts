import type { LogEntry, TeamMember, MeetingMinute, ChecklistItem, HistoryLog } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getAvatar = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return {
    url: img?.imageUrl ?? "https://picsum.photos/seed/default/100/100",
    hint: img?.imageHint ?? "person"
  }
}

export const teamMembers: TeamMember[] = [
  { id: 'TM01', name: 'Alice Johnson', avatarUrl: getAvatar('avatar-1').url, avatarHint: getAvatar('avatar-1').hint, function: 'Lead Engineer', discipline: 'Engineering', company: 'TechLogix', status: 'Active' },
  { id: 'TM02', name: 'Bob Williams', avatarUrl: getAvatar('avatar-2').url, avatarHint: getAvatar('avatar-2').hint, function: 'Project Manager', discipline: 'Management', company: 'TechLogix', status: 'Active' },
  { id: 'TM03', name: 'Charlie Brown', avatarUrl: getAvatar('avatar-3').url, avatarHint: getAvatar('avatar-3').hint, function: 'UI/UX Designer', discipline: 'Design', company: 'Client Inc.', status: 'Active' },
  { id: 'TM04', name: 'Diana Prince', avatarUrl: getAvatar('avatar-4').url, avatarHint: getAvatar('avatar-4').hint, function: 'QA Specialist', discipline: 'QA', company: 'TechLogix', status: 'Active' },
  { id: 'TM05', name: 'Ethan Hunt', avatarUrl: getAvatar('avatar-5').url, avatarHint: getAvatar('avatar-5').hint, function: 'Backend Developer', discipline: 'Engineering', company: 'TechLogix', status: 'Inactive' },
];

export const logEntries: LogEntry[] = [
  { id: 'L001', date: '2024-07-22', project: 'Project Phoenix', discipline: 'Engineering', responsible: 'Alice Johnson', type: 'Decision', status: 'Done', observations: 'Database schema finalized.' },
  { id: 'L002', date: '2024-07-22', project: 'Project Phoenix', discipline: 'Management', responsible: 'Bob Williams', type: 'Meeting', status: 'Done', observations: 'Sprint planning meeting.' },
  { id: 'L003', date: '2024-07-23', project: 'Project Apollo', discipline: 'Design', responsible: 'Charlie Brown', type: 'Action', status: 'In Progress', observations: 'Create new wireframes for user dashboard.' },
  { id: 'L004', date: '2024-07-24', project: 'Project Phoenix', discipline: 'QA', responsible: 'Diana Prince', type: 'Occurrence', status: 'Open', observations: 'Critical bug found in authentication flow.' },
  { id: 'L005', date: '2024-07-25', project: 'Project Apollo', discipline: 'Engineering', responsible: 'Alice Johnson', type: 'Action', status: 'Open', observations: 'Implement new API endpoint for user profiles.' },
  { id: 'L006', date: '2024-06-15', project: 'Project Phoenix', discipline: 'Engineering', responsible: 'Alice Johnson', type: 'Decision', status: 'Done', observations: 'Adopted new caching strategy.' },
  { id: 'L007', date: '2024-06-20', project: 'Project Apollo', discipline: 'Management', responsible: 'Bob Williams', type: 'Meeting', status: 'Done', observations: 'Mid-sprint review.' },
  { id: 'L008', date: '2024-05-30', project: 'Project Phoenix', discipline: 'Design', responsible: 'Charlie Brown', type: 'Action', status: 'Done', observations: 'Finalized color palette.' },
];

export const meetingMinutes: MeetingMinute[] = [
  { id: 'M001', logId: 'L002', date: '2024-07-22', participants: ['Bob Williams', 'Alice Johnson', 'Charlie Brown'], agenda: 'Sprint 5 Planning', decisions: 'Focus on dashboard and auth flow.', actions: 'Alice to lead backend, Charlie to finalize mocks.' },
  { id: 'M002', logId: 'L007', date: '2024-06-20', participants: ['Bob Williams', 'Ethan Hunt'], agenda: 'API performance review', decisions: 'Need to optimize user query.', actions: 'Ethan to investigate bottlenecks.' },
];

export const checklistItems: ChecklistItem[] = [
  { id: 'C001', description: 'Review new database schema with team', category: 'Approval', status: 'Completed', logId: 'L001' },
  { id: 'C002', description: 'Deploy hotfix for authentication bug', category: 'Pendency', status: 'Pending', logId: 'L004' },
  { id: 'C003', description: 'Verify mobile responsiveness of new wireframes', category: 'Verification', status: 'Pending', logId: 'L003' },
  { id: 'C004', description: 'Get stakeholder approval on new designs', category: 'Approval', status: 'Not Applicable', logId: 'L003' },
];

export const historyLogs: HistoryLog[] = [
  { id: 'H001', date: '2024-07-25 10:00', action: 'Created Log Entry', origin: 'Logbook Module', impact: 'New record L005 added.' },
  { id: 'H002', date: '2024-07-24 15:30', action: 'Updated Log Status', origin: 'Logbook Module', impact: 'Record L003 status changed to In Progress.' },
  { id: 'H003', date: '2024-07-24 09:15', action: 'Added Team Member', origin: 'Team Module', impact: 'Diana Prince added to team.' },
  { id: 'H004', date: '2024-07-22 14:00', action: 'Generated Meeting Minute', origin: 'Minutes Module', impact: 'New minute M001 linked to L002.' },
];
