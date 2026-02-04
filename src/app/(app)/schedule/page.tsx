'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScheduleTable } from './_components/schedule-table';
import { scheduleTasks as initialScheduleTasks } from '@/lib/schedule-data';
import type { ScheduleTask } from '@/lib/types';
import { AddMeetingLinkDialog } from './_components/add-meeting-link-dialog';
import { TranscribeAudioDialog } from './_components/transcribe-audio-dialog';
import { useToast } from '@/hooks/use-toast';

export default function SchedulePage() {
  const [tasks, setTasks] = React.useState<ScheduleTask[]>(initialScheduleTasks);
  const [taskForLink, setTaskForLink] = React.useState<ScheduleTask | null>(
    null
  );
  const [taskToTranscribe, setTaskToTranscribe] =
    React.useState<ScheduleTask | null>(null);
  const { toast } = useToast();

  // Load state from localStorage on initial render
  React.useEffect(() => {
    try {
      const storedTasks = localStorage.getItem('scheduleTasksData');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (e) {
      console.error("Failed to load schedule tasks from localStorage", e);
    }
  }, []);

  // Save state to localStorage whenever it changes
  React.useEffect(() => {
    try {
      localStorage.setItem('scheduleTasksData', JSON.stringify(tasks));
    } catch (e) {
      console.error("Failed to save schedule tasks to localStorage", e);
    }
  }, [tasks]);

  const updateTaskInTree = (
    nodes: ScheduleTask[],
    taskId: number,
    updates: Partial<ScheduleTask>
  ): ScheduleTask[] => {
    return nodes.map((node) => {
      if (node.id === taskId) {
        return { ...node, ...updates };
      }
      if (node.children) {
        return {
          ...node,
          children: updateTaskInTree(node.children, taskId, updates),
        };
      }
      return node;
    });
  };

  const handleSaveLink = (taskId: number, link: string) => {
    setTasks((prevTasks) =>
      updateTaskInTree(prevTasks, taskId, { meetingLink: link })
    );
     toast({
      title: 'Link Adicionado',
      description: 'O link da reunião foi salvo com sucesso na tarefa.',
    });
  };

  const handleTranscriptionComplete = () => {
    // This function can be used to trigger a re-fetch or state update if needed.
    // For now, the minutes page will pick up the new entry from localStorage on next load.
    toast({
        title: 'Ata em Processamento',
        description: 'A ata gerada por IA estará disponível no Logbook em instantes.',
    });
  };

  return (
    <>
      <PageHeader title="Cronograma" navId="planning" />
      <Card>
        <CardHeader>
          <CardTitle>Cronograma do Projeto</CardTitle>
        </CardHeader>
        <CardContent>
          <ScheduleTable
            data={tasks}
            onSetMeetingLink={setTaskForLink}
            onTranscribe={setTaskToTranscribe}
          />
        </CardContent>
      </Card>
      <AddMeetingLinkDialog
        open={!!taskForLink}
        onOpenChange={(open) => !open && setTaskForLink(null)}
        task={taskForLink}
        onSave={handleSaveLink}
      />
      <TranscribeAudioDialog
        open={!!taskToTranscribe}
        onOpenChange={(open) => !open && setTaskToTranscribe(null)}
        task={taskToTranscribe}
        onTranscriptionComplete={handleTranscriptionComplete}
      />
    </>
  );
}
