'use client';

import * as React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import type { MeetingProcessingResult, SuggestedTask, Task, Ata, TeamMember } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Check, X, FileText, ListTodo, RotateCcw } from 'lucide-react';
import { teamMembers } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

interface CurationViewProps {
  result: MeetingProcessingResult;
  onSaveTask: (task: Task) => void;
  onSaveAta: (ata: Ata) => void;
  onReset: () => void;
}

export function CurationView({ result, onSaveTask, onSaveAta, onReset }: CurationViewProps) {
  const { toast } = useToast();
  const [editedMarkdown, setEditedMarkdown] = React.useState(result.ata_markdown);
  const [suggestedTasks, setSuggestedTasks] = React.useState(result.suggested_tasks);

  const handleConfirmTask = (taskToConfirm: SuggestedTask) => {
    const assigneeName = taskToConfirm.assignee.toLowerCase();
    const assigneeMember = teamMembers.find(m => m.name.toLowerCase().includes(assigneeName.split(' ')[0]));

    const newTask: Task = {
      id: `TSK-AI-${uuidv4().substring(0, 8)}`,
      subject: taskToConfirm.title,
      summary: taskToConfirm.description,
      date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0], // Default 7 days
      project: "Reunião Processada por IA",
      status: 'Aberto',
      discipline: ['IA Gerado'],
      responsibles: [taskToConfirm.assignee],
      assignees: assigneeMember ? [{ member: assigneeMember, status: 'Pendente' }] : [],
      priority: taskToConfirm.priority,
      comments: [],
    };

    onSaveTask(newTask);
    toast({ title: "Tarefa Criada!", description: `"${newTask.subject}" foi adicionada ao Logbook.` });

    setSuggestedTasks(current => current.filter(t => t.title !== taskToConfirm.title));
  };

  const handleDiscardTask = (taskToDiscard: SuggestedTask) => {
    setSuggestedTasks(current => current.filter(t => t.title !== taskToDiscard.title));
    toast({ title: 'Sugestão Descartada' });
  };
  
  const handleSaveAta = () => {
    const newAta: Ata = {
        id: `ATA-AI-${uuidv4().substring(0, 8)}`,
        date: format(new Date(), 'yyyy-MM-dd'),
        project: "Reunião Processada por IA",
        discipline: ['IA Gerado'],
        subject: `Ata da Reunião: ${format(new Date(), 'dd/MM/yyyy')}`,
        summary: editedMarkdown,
        responsibles: [...new Set(result.suggested_tasks.map(t => t.assignee))],
        status: 'Concluído',
        isGenerated: true,
    };
    onSaveAta(newAta);
    toast({ title: "Ata Salva!", description: "A ata da reunião foi salva no Logbook." });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Column: Editable Minutes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><FileText /> Ata da Reunião (Editável)</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea 
            value={editedMarkdown} 
            onChange={(e) => setEditedMarkdown(e.target.value)} 
            className="h-[calc(100vh-24rem)] font-mono text-xs"
            placeholder="Edite a ata gerada pela IA aqui..."
          />
        </CardContent>
        <CardFooter className="justify-between">
          <Button variant="ghost" onClick={onReset}><RotateCcw className="mr-2" /> Processar Outro Vídeo</Button>
          <Button onClick={handleSaveAta}>Salvar Ata Editada</Button>
        </CardFooter>
      </Card>

      {/* Right Column: Suggested Tasks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><ListTodo /> Tarefas Sugeridas pela IA</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 h-[calc(100vh-20rem)] overflow-y-auto pr-2">
          {suggestedTasks.length > 0 ? suggestedTasks.map((task, index) => (
            <Card key={index} className="bg-secondary/50">
              <CardContent className="p-4">
                <h4 className="font-semibold">{task.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                <div className="flex justify-between items-center mt-3">
                  <div className="text-xs space-y-1">
                    <p><span className="font-semibold">Responsável:</span> {task.assignee}</p>
                    <p><span className="font-semibold">Prioridade:</span> <Badge variant="outline">{task.priority}</Badge></p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleDiscardTask(task)}><X className="mr-1 h-4 w-4"/> Descartar</Button>
                    <Button size="sm" onClick={() => handleConfirmTask(task)}><Check className="mr-1 h-4 w-4"/> Aprovar para Logbook</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )) : (
            <div className="text-center text-muted-foreground pt-16 flex flex-col items-center">
                <Check className="w-12 h-12 mb-4 text-green-500" />
                <h3 className="font-semibold text-lg">Curadoria Concluída</h3>
                <p className="text-sm">Nenhuma tarefa sugerida ou todas já foram processadas.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
