'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScheduleTable } from './_components/schedule-table';
import { scheduleTasks as initialScheduleTasks } from '@/lib/schedule-data';
import type { ScheduleTask, Ata } from '@/lib/types';
import { AddMeetingLinkDialog } from './_components/add-meeting-link-dialog';
import { transcribeMeeting } from '@/ai/flows/transcribe-meeting-flow';
import { useToast } from '@/hooks/use-toast';

export default function SchedulePage() {
  const [tasks, setTasks] = React.useState<ScheduleTask[]>(initialScheduleTasks);
  const [taskForLink, setTaskForLink] = React.useState<ScheduleTask | null>(null);
  const [transcribingTaskId, setTranscribingTaskId] = React.useState<number | null>(null);
  const { toast } = useToast();

  const updateTaskInTree = (nodes: ScheduleTask[], taskId: number, updates: Partial<ScheduleTask>): ScheduleTask[] => {
    return nodes.map(node => {
      if (node.id === taskId) {
        return { ...node, ...updates };
      }
      if (node.children) {
        return { ...node, children: updateTaskInTree(node.children, taskId, updates) };
      }
      return node;
    });
  };

  const handleSaveLink = (taskId: number, link: string) => {
    setTasks(prevTasks => updateTaskInTree(prevTasks, taskId, { meetingLink: link }));
  };

  const handleTranscribe = async (task: ScheduleTask) => {
    setTranscribingTaskId(task.id);
    try {
      const newMinute = await transcribeMeeting({ taskName: task.name });

      const storedMinutes: Ata[] = JSON.parse(localStorage.getItem('generatedMinutes') || '[]');
      storedMinutes.push(newMinute);
      localStorage.setItem('generatedMinutes', JSON.stringify(storedMinutes));

      toast({
        title: "Transcrição Concluída!",
        description: `A ata da reunião para "${task.name}" foi gerada.`,
      });

    } catch (error) {
      console.error("Failed to transcribe meeting:", error);
      toast({
        variant: 'destructive',
        title: 'Erro na Transcrição',
        description: 'Não foi possível gerar a ata da reunião. Tente novamente.',
      });
    } finally {
      setTranscribingTaskId(null);
    }
  };

  return (
    <>
      <PageHeader title="Cronograma" navId="schedule" />
      <Card>
        <CardHeader>
          <CardTitle>Cronograma do Projeto</CardTitle>
        </CardHeader>
        <CardContent>
          <ScheduleTable 
            data={tasks} 
            onSetMeetingLink={setTaskForLink}
            onTranscribe={handleTranscribe}
            transcribingTaskId={transcribingTaskId}
          />
        </CardContent>
      </Card>
      <AddMeetingLinkDialog
        open={!!taskForLink}
        onOpenChange={(open) => !open && setTaskForLink(null)}
        task={taskForLink}
        onSave={handleSaveLink}
      />
    </>
  );
}
