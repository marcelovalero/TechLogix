'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import type { Task, Comment, TaskPriority, AssigneeStatus, TeamMember } from '@/lib/types';
import { teamMembers } from '@/lib/data';
import { format } from 'date-fns';
import { Flag, Calendar, Users, MessageSquare, Edit, Trash2, CheckCircle, Paperclip, Ruler, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface TaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: Task | null;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onUpdateTask: (updatedTask: Task) => void;
  onArchiveTask: (taskId: string) => void;
}

// Mock current user for permission checks
const currentUser: TeamMember = teamMembers[0];

export function TaskDialog({ open, onOpenChange, task, onEdit, onDelete, onUpdateTask, onArchiveTask }: TaskDialogProps) {
  const { toast } = useToast();
  const [comments, setComments] = React.useState<Comment[]>(task?.comments || []);
  const [newComment, setNewComment] = React.useState('');

  React.useEffect(() => {
    if (task) {
      setComments(task.comments);
      setNewComment(''); // Reset comment input when a new task is opened
    }
  }, [task]);

  const handleAddComment = () => {
    if (newComment.trim() === '' || !task) return;
    const newCommentObj: Comment = {
      id: `CM${Date.now()}`,
      author: currentUser,
      date: new Date().toISOString(),
      text: newComment,
    };
    const updatedTask = { ...task, comments: [...task.comments, newCommentObj] };
    onUpdateTask(updatedTask);
    setNewComment('');
  };

  const handleAssigneeStatusChange = (assigneeMemberId: string, newStatus: AssigneeStatus) => {
    if (!task) return;

    const updatedAssignees = task.assignees.map(assignee => 
      assignee.member.id === assigneeMemberId ? { ...assignee, status: newStatus } : assignee
    );

    const updatedTask = { ...task, assignees: updatedAssignees };
    onUpdateTask(updatedTask);
    
    // Check for auto-archiving
    const allCompleted = updatedAssignees.every(a => a.status === 'Concluído');
    if (allCompleted) {
        toast({
            title: 'Tarefa Concluída!',
            description: 'Todos os designados concluíram suas partes. A tarefa será arquivada.',
        });
        setTimeout(() => {
            onArchiveTask(task.id);
            onOpenChange(false); // Close dialog after archiving
        }, 2000);
    }
  };
  
  const priorityColors: Record<TaskPriority, string> = {
    High: 'text-red-500 bg-red-500/10 border-red-500/20',
    Medium: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
    Low: 'text-green-500 bg-green-500/10 border-green-500/20',
    None: 'text-muted-foreground bg-muted/50 border-border/50',
  };

  if (!task) return null;

  const isManager = currentUser.role === 'Admin' || currentUser.role.includes('Gestor');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-headline text-primary">{task.subject}</DialogTitle>
          <DialogDescription>
            No projeto <span className="text-foreground">{task.project}</span> • Disciplina: <span className="text-foreground">{task.discipline.join(', ')}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-8 mt-4 text-sm max-h-[60vh] overflow-y-auto pr-4">
            <div className="col-span-2 space-y-6">
                <div>
                    <h4 className="font-semibold mb-2">Descrição</h4>
                    <p className="text-muted-foreground whitespace-pre-wrap">{task.summary || 'N/A'}</p>
                </div>

                {task.attachments && task.attachments.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2"><Paperclip/> Evidências Anexadas</h4>
                     <div className="grid grid-cols-2 gap-2">
                        {task.attachments.map((attachment, index) => (
                            <div key={index} className="relative aspect-video w-full border rounded-lg overflow-hidden">
                            <Image src={attachment} alt={`Anexo ${index + 1}`} layout="fill" objectFit="contain" />
                            </div>
                        ))}
                    </div>
                  </div>
                )}
                
                {(!task.attachments || task.attachments.length === 0) && task.note && (
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><Paperclip/> Evidências Anexadas</h4>
                        <div className="p-3 bg-secondary/50 rounded-md border border-border/50 text-xs text-muted-foreground italic">
                            {task.note}
                        </div>
                    </div>
                )}

                {task.technicalSpecs && (
                  <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2 text-muted-foreground"><Ruler className="w-4 h-4"/> Medição Técnica</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm p-3 bg-secondary/50 rounded-md border">
                          <div>
                              <p className="text-muted-foreground text-xs">Planejado</p>
                              <p className="font-bold">{task.technicalSpecs.plannedQuantity} {task.technicalSpecs.unit}</p>
                          </div>
                          <div>
                              <p className="text-muted-foreground text-xs">Medido</p>
                              <p className="font-bold">{task.technicalSpecs.measuredQuantity} {task.technicalSpecs.unit}</p>
                          </div>
                          {task.technicalSpecs.isVerified && (
                              <div className="col-span-2 flex items-center gap-2 text-green-400">
                                  <ShieldCheck className="w-4 h-4"/>
                                  <p className="text-xs font-semibold">Verificado pela Engenharia</p>
                              </div>
                          )}
                      </div>
                  </div>
                )}

                {/* Shared Task Progress */}
                {task.assignees && task.assignees.length > 1 && (
                    <div>
                        <h4 className="font-semibold mb-3 flex items-center"><Users className="w-4 h-4 mr-2"/> Progresso dos Designados</h4>
                        <div className="space-y-3">
                            {task.assignees.map(assignee => {
                                if (!assignee || !assignee.member) return null;
                                const canToggle = isManager || assignee.member.id === currentUser.id;
                                return (
                                    <div key={assignee.member.id} className="flex items-center gap-3 p-2 rounded-md bg-secondary/50">
                                        <Checkbox 
                                            id={`assignee-${assignee.member.id}`} 
                                            checked={assignee.status === 'Concluído'}
                                            disabled={!canToggle}
                                            onCheckedChange={(checked) => handleAssigneeStatusChange(assignee.member.id, checked ? 'Concluído' : 'Pendente')}
                                        />
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={assignee.member.avatarUrl} alt={assignee.member.name} data-ai-hint={assignee.member.avatarHint} />
                                            <AvatarFallback>{assignee.member.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <label htmlFor={`assignee-${assignee.member.id}`} className={cn("flex-1 font-medium", !canToggle && "cursor-not-allowed")}>{assignee.member.name}</label>
                                        <Badge variant={assignee.status === 'Concluído' ? 'secondary' : 'outline'} className="w-24 justify-center">
                                            {assignee.status}
                                        </Badge>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                <div>
                    <h4 className="font-semibold mb-4 flex items-center"><MessageSquare className="w-4 h-4 mr-2"/> Comentários</h4>
                    <div className="space-y-4 max-h-48 overflow-y-auto pr-2">
                        {comments.map(comment => (
                            <div key={comment.id} className="flex items-start space-x-3">
                                <Avatar className="w-8 h-8">
                                    <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} data-ai-hint={comment.author.avatarHint}/>
                                    <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold">{comment.author.name}</p>
                                        <p className="text-xs text-muted-foreground">{format(new Date(comment.date), "MMM d, yyyy 'at' h:mm a")}</p>
                                    </div>
                                    <p className="text-muted-foreground text-sm whitespace-pre-wrap">{comment.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 flex flex-col gap-2">
                      <Textarea 
                        placeholder="Adicionar um comentário..." 
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="bg-secondary"
                      />
                      <Button onClick={handleAddComment} className="self-end" size="sm">Enviar Comentário</Button>
                    </div>
                </div>
            </div>
            <div className="col-span-1 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h4 className="font-semibold mb-2 text-muted-foreground">Status</h4>
                        <Badge variant={task.status === 'Concluído' ? 'secondary' : 'default'}>{task.status}</Badge>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2 text-muted-foreground flex items-center gap-1"><Flag className="w-4 h-4"/> Prioridade</h4>
                        <Badge variant="outline" className={cn("font-medium", priorityColors[task.priority])}>{task.priority}</Badge>
                    </div>
                </div>
                 <div>
                    <h4 className="font-semibold mb-2 text-muted-foreground flex items-center"><Calendar className="w-4 h-4 mr-2"/> Prazo</h4>
                    <p className="text-foreground">{format(new Date(task.date), 'MMMM d, yyyy')}</p>
                </div>
                <div>
                    <h4 className="font-semibold mb-2 text-muted-foreground flex items-center"><Users className="w-4 h-4 mr-2"/> Designados</h4>
                    <div className="space-y-2">
                    {task.assignees?.map(assignee => (
                      assignee && assignee.member && (
                        <div key={assignee.member.id} className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={assignee.member.avatarUrl} alt={assignee.member.name} data-ai-hint={assignee.member.avatarHint} />
                                <AvatarFallback>{assignee.member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium text-foreground/90">{assignee.member.name}</p>
                                <p className="text-xs text-muted-foreground">{assignee.member.function}</p>
                            </div>
                        </div>
                      )
                    ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold mb-2 text-muted-foreground">Responsáveis</h4>
                     <p className="text-foreground">{task.responsibles.join(', ')}</p>
                </div>
            </div>
        </div>
        <DialogFooter className="justify-between mt-4">
            <Button variant="ghost" className="text-destructive hover:text-destructive" onClick={() => onDelete(task)}>
              <Trash2 className="mr-2" />
              Excluir
            </Button>
            <Button variant="outline" onClick={() => onEdit(task)}>
              <Edit className="mr-2" />
              Editar Tarefa
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
