
import React, { useState } from 'react';
import { CheckCircle2, Circle, Clock, Tag, Plus, CheckSquare } from 'lucide-react';
import { Project, ProjectTask } from '../types';

interface TasksProps {
  tasks: ProjectTask[];
  projects: Project[];
  onToggleTask: (id: string) => void;
}

export const Tasks: React.FC<TasksProps> = ({ tasks, projects, onToggleTask }) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const filteredTasks = tasks.filter(t => {
    if (filter === 'pending') return !t.is_completed;
    if (filter === 'completed') return t.is_completed;
    return true;
  });

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-3">
            <CheckSquare className="text-blue-600 dark:text-blue-500" /> Painel de <span className="text-blue-600 dark:text-blue-500">Tasks</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs lg:text-sm mt-1">Minhas responsabilidades e prazos contratuais.</p>
        </div>
        <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 shadow-sm">
          <FilterTab active={filter === 'all'} label="Todas" onClick={() => setFilter('all')} />
          <FilterTab active={filter === 'pending'} label="Pendentes" onClick={() => setFilter('pending')} />
          <FilterTab active={filter === 'completed'} label="Concluídas" onClick={() => setFilter('completed')} />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredTasks.map(t => {
            const project = projects.find(p => p.id === t.project_id);
            return (
              <div key={t.id} className="group flex items-center gap-6 p-5 lg:p-6 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                <button 
                  onClick={() => onToggleTask(t.id)} 
                  className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all shrink-0 ${t.is_completed ? 'bg-emerald-500 border-emerald-500' : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 hover:border-blue-600'}`}
                >
                  {t.is_completed ? <CheckCircle2 size={16} className="text-white" /> : <Circle size={14} className="text-slate-200 dark:text-slate-800 group-hover:text-blue-600" />}
                </button>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-bold uppercase tracking-tight transition-all ${t.is_completed ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-slate-200'}`}>{t.title}</h4>
                  <div className="flex flex-wrap items-center gap-4 mt-2">
                    <span className="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-lg border border-slate-100 dark:border-slate-800">
                      <Tag size={12} className="text-blue-600" /> {project?.name || 'Interno'}
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest">
                      <Clock size={12} className="text-slate-300" /> {t.due_date || 'Agendamento pendente'}
                    </span>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <span className={`text-[10px] px-3 py-1.5 rounded-xl font-black uppercase tracking-widest border transition-all ${project?.priority === 'Crítica' ? 'bg-red-500/5 text-red-600 border-red-500/20' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-100 dark:border-slate-700'}`}>
                    {project?.priority || 'Média'}
                  </span>
                </div>
              </div>
            );
          })}
          {filteredTasks.length === 0 && (
            <div className="py-24 text-center">
              <p className="text-slate-400 dark:text-slate-600 text-xs font-black uppercase tracking-[0.2em]">Otimização de tarefas: Nada a exibir.</p>
            </div>
          )}
        </div>
      </div>

      <button className="flex items-center justify-center gap-3 py-6 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-500 hover:border-blue-500/50 hover:bg-white dark:hover:bg-slate-900 transition-all font-black uppercase text-xs tracking-[0.2em] group shadow-sm">
        <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Criar nova task rápida
      </button>
    </div>
  );
};

const FilterTab: React.FC<{ active: boolean, label: string, onClick: () => void }> = ({ active, label, onClick }) => (
  <button onClick={onClick} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}>
    {label}
  </button>
);
