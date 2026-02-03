'use client';

import * as React from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import type { Task, Comment, TaskPriority } from '@/lib/types';
import { teamMembers } from '@/lib/data';
import { format } from 'date-fns';
import { Flag, Calendar, Users, MessageSquare, Edit, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: Task | null;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskDialog({ open, onOpenChange, task, onEdit, onDelete }: TaskDialogProps) {
  const [comments, setComments] = React.useState<Comment[]>(task?.comments || []);
  const [newComment, setNewComment] = React.useState('');

  React.useEffect(() => {
    if (task) {
      setComments(task.comments);
    }
  }, [task]);

  const handleAddComment = () => {
    if (newComment.trim() === '') return;
    const newCommentObj: Comment = {
      id: `CM${Date.now()}`,
      author: teamMembers[0], // Mocking current user
      date: new Date().toISOString(),
      text: newComment,
    };
    setComments([...comments, newCommentObj]);
    setNewComment('');
  };
  
  const priorityColors: Record<TaskPriority, string> = {
    High: 'text-red-500 bg-red-500/10 border-red-500/20',
    Medium: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
    Low: 'text-green-500 bg-green-500/10 border-green-500/20',
    None: 'text-muted-foreground bg-muted/50 border-border/50',
  };

  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-headline text-primary">{task.subject}</DialogTitle>
          <DialogDescription>
            No projeto <span className="text-foreground">{task.project}</span> • Disciplina: <span className="text-foreground">{task.discipline.join(', ')}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-6 mt-4 text-sm">
            <div className="col-span-2 space-y-6">
                <div>
                    <h4 className="font-semibold mb-2">Descrição</h4>
                    <p className="text-muted-foreground">{task.summary || 'N/A'}</p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4 flex items-center"><MessageSquare className="w-4 h-4 mr-2"/> Comentários</h4>
                    <div className="space-y-4">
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
                                    <p className="text-muted-foreground text-sm">{comment.text}</p>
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
                      <Button onClick={handleAddComment} className="self-end" size="sm">Enviar</Button>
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
                    {task.assignees.map(assignee => (
                        <div key={assignee.id} className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={assignee.avatarUrl} alt={assignee.name} data-ai-hint={assignee.avatarHint} />
                                <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium text-foreground/90">{assignee.name}</p>
                                <p className="text-xs text-muted-foreground">{assignee.function}</p>
                            </div>
                        </div>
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
