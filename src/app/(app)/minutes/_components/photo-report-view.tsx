'use client';

import type { Task } from '@/lib/types';

interface Props {
  project: { name: string; client: string };
  tasks: Task[];
}

export function PhotoReportView({ project, tasks }: Props) {
  // Filtramos apenas tarefas que possuem anexos para este relatório
  const tasksWithPhotos = tasks.filter(t => t.attachments && t.attachments.length > 0);

  return (
    <div className="bg-white text-slate-900 p-8 print:p-0" id="report-to-print">
      {/* Cabeçalho do Relatório */}
      <header className="flex justify-between items-center border-b-2 border-slate-900 pb-4 mb-8">
        <div>
          <h1 className="text-2xl font-black uppercase">Relatório de Evidências</h1>
          <p className="text-sm">{project.name} | Cliente: {project.client}</p>
        </div>
        <div className="text-right text-xs">
          <p>Gerado em: {new Date().toLocaleDateString()}</p>
          <p className="font-bold">BERTON OS - GOVERNANÇA</p>
        </div>
      </header>

      {/* Grade de Fotos */}
      <div className="grid grid-cols-2 gap-6">
        {tasksWithPhotos.map((task) => (
          <div key={task.id} className="border border-slate-200 rounded-lg p-4 break-inside-avoid">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-sm leading-tight">{task.subject}</h3>
              <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ${
                task.status === 'Concluído' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {task.status}
              </span>
            </div>

            {/* Galeria da Tarefa */}
            <div className="grid grid-cols-2 gap-2">
              {task.attachments?.map((img, idx) => (
                <img 
                  key={idx} 
                  src={img} 
                  className="w-full h-32 object-cover rounded shadow-sm" 
                  alt="Evidência" 
                />
              ))}
            </div>

            <div className="mt-3 flex justify-between items-end text-[10px] text-slate-500">
              <p>Origem: <span className="uppercase">{task.origin}</span></p>
              <p>{new Date(task.date).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>

      <footer className="mt-12 text-center text-[10px] text-slate-400 border-t pt-4">
        Este documento é um registro técnico gerado pelo sistema de gestão Berton Engenharia. 
        As imagens contidas são evidências de campo imutáveis.
      </footer>
    </div>
  );
}
