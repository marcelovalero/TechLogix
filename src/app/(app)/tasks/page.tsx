import { PageHeader } from '@/components/page-header';
import { KanbanBoard } from './_components/kanban-board';
import { tasks } from '@/lib/data';

export default function TasksPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-80px)]">
      <PageHeader title="Controle de Tarefas" />
      <div className="flex-1 overflow-x-auto">
        <KanbanBoard initialTasks={tasks} />
      </div>
    </div>
  );
}
