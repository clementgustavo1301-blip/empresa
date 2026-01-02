
import React from 'react';
import { Plus, Clock, MoreVertical, AlertCircle, Briefcase } from 'lucide-react';
import { Project } from '../types';

interface ProjectListProps {
  projects: Project[];
  onProjectClick: (id: string) => void;
  onNewClick: () => void;
  searchQuery?: string;
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects, onProjectClick, onNewClick, searchQuery = '' }) => {
  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.client_id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
            <Briefcase size={24} className="text-blue-600 dark:text-blue-500" />
            Projetos <span className="text-blue-600 dark:text-blue-500">Nexos</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs lg:text-sm mt-1">Gestão de pipeline de software e consultoria industrial.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={onNewClick}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl text-xs font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-900/10 dark:shadow-blue-950/40 uppercase tracking-widest"
          >
            <Plus size={18} /> NOVO PROJETO
          </button>
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id}
              name={project.name}
              client={project.client_id}
              status={project.status}
              priority={project.priority}
              date={project.delivery_date}
              progress={project.progress || 0}
              onClick={() => onProjectClick(project.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-slate-900/20 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
          <AlertCircle size={40} className="text-slate-300 dark:text-slate-700 mb-4" />
          <h3 className="text-slate-400 dark:text-slate-500 font-bold uppercase text-sm tracking-widest">Nenhum resultado</h3>
          <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">Ajuste os termos da sua pesquisa.</p>
        </div>
      )}
    </div>
  );
};

const ProjectCard: React.FC<{ name: string, client: string, status: string, priority: string, date: string, progress: number, onClick: () => void }> = ({ name, client, status, priority, date, progress, onClick }) => {
  const statusColors: any = {
    'Briefing': 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-500 bg-slate-50 dark:bg-transparent',
    'Dev': 'border-blue-500/20 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 bg-blue-500/5',
    'Homologação': 'border-purple-500/20 dark:border-purple-500/30 text-purple-600 dark:text-purple-400 bg-purple-500/5',
    'Produção': 'border-emerald-500/20 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5',
  };

  return (
    <div onClick={onClick} className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all cursor-pointer group hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none flex flex-col h-full relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border ${statusColors[status] || statusColors['Briefing']}`}>
          {status}
        </div>
        <button className="text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"><MoreVertical size={18} /></button>
      </div>

      <h3 className="font-black text-base text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate mb-1">{name}</h3>
      <p className="text-[10px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-[0.1em] mb-6 truncate">{client}</p>

      <div className="mt-auto space-y-3">
        <div className="flex justify-between items-center text-[10px] uppercase font-black tracking-widest">
          <span className="text-slate-400 dark:text-slate-500">Saúde Técnica</span>
          <span className="text-blue-600 dark:text-blue-500">{progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 transition-all duration-700 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/50 pt-5">
        <div className="flex items-center gap-1.5 font-bold uppercase tracking-tighter"><Clock size={14} className="text-slate-400" /> <span>{date}</span></div>
        <div className="flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${priority === 'Crítica' ? 'bg-red-500' : priority === 'Alta' ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
          <span className="font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">{priority}</span>
        </div>
      </div>
    </div>
  );
};
