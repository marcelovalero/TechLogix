import { v4 as uuidv4 } from 'uuid';
import type { Task, SuggestedTask, TeamMember, Assignee } from './types';
import { teamMembers } from './data';

/**
 * Creates a Task object from an AI-suggested task, ready to be injected into the system.
 * @param suggestedTask The task object suggested by the AI.
 * @param project The project context for the new task.
 * @param imageUrl Optional image URL for the task evidence.
 * @param minuteId Optional ID of the minute this task originated from.
 * @returns A complete Task object.
 */
export const createTaskFromSuggestion = (
  suggestedTask: SuggestedTask,
  project: string = "Reunião Processada por IA",
  imageUrl?: string,
  minuteId?: string
): Task => {

  // Find the assignee in the team members list
  const assigneeName = suggestedTask.assignee.toLowerCase();
  const assigneeMember = teamMembers.find(m => m.name.toLowerCase().includes(assigneeName.split(' ')[0]));

  const assignees: Assignee[] = assigneeMember ? [{ member: assigneeMember, status: 'Pendente' }] : [];

  // Create the new task object conforming to the Task type
  const newTask: Task = {
    id: `TSK-AI-${uuidv4().substring(0, 8)}`,
    subject: suggestedTask.title,
    summary: `${suggestedTask.description}\n\n---\nTarefa gerada por IA a partir da análise de reunião.`,
    date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0], // Default 7 days from now
    project: project,
    status: 'Aberto',
    discipline: ['IA Gerado'],
    responsibles: [suggestedTask.assignee],
    assignees: assignees,
    priority: suggestedTask.priority || 'Medium',
    comments: [],
    origin: 'ata',
    isGenerated: true,
    imageUrl: imageUrl,
    imageHint: imageUrl ? 'task evidence' : undefined,
    referenciaAta: minuteId,
  };

  return newTask;
};
