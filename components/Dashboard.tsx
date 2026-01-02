
import React from 'react';
import { Activity, Clock, CheckCircle2, AlertCircle, FileText, Code, ShieldCheck, Rocket, DollarSign, TrendingUp } from 'lucide-react';
import { Project, ProjectTask } from '../types';

interface DashboardProps {
  projects: Project[];
  tasks: ProjectTask[];
  logs: {id: string, text: string, time: string}[];
  onProjectClick: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ projects, tasks, logs, onProjectClick }) => {
  const kpis = {
    briefing: projects.filter(p => p.status === 'Briefing').length,
    dev: projects.filter(p => p.status === 'Dev').length,
    homolog: projects.filter(p => p.status === 'Homologação').length,
    prod: projects.filter(p => p.status === 'Produção').length,
    critical: projects.filter(p => p.priority === 'Crítica').length,
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-in fade-in duration-500">
      {/* KPI Row - Pipeline Operacional */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard 
          icon={<FileText className="text-slate-500 dark:text-slate-400" />} 
          label="Em Briefing" 
          value={kpis.briefing.toString()} 
          color="bg-slate-500/10" 
          borderColor="border-slate-200 dark:border-slate-500/20"
        />
        <KpiCard 
          icon={<Code className="text-blue-600 dark:text-blue-500" />} 
          label="Desenvolvimento" 
          value={kpis.dev.toString()} 
          color="bg-blue-500/10" 
          borderColor="border-slate-200 dark:border-blue-500/20"
        />
        <KpiCard 
          icon={<ShieldCheck className="text-purple-600 dark:text-purple-500" />} 
          label="Homologação" 
          value={kpis.homolog.toString()} 
          color="bg-purple-500/10" 
          borderColor="border-slate-200 dark:border-purple-500/20"
        />
        <KpiCard 
          icon={<Rocket className="text-emerald-600 dark:text-emerald-500" />} 
          label="Em Produção" 
          value={kpis.prod.toString()} 
          color="bg-emerald-500/10" 
          borderColor="border-slate-200 dark:border-emerald-500/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 uppercase text-xs tracking-widest flex items-center gap-2">
              <Activity size={16} className="text-blue-500" /> Painel de Projetos
            </h3>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{projects.length} Total</span>
          </div>
          <div className="space-y-4">
            {projects.length > 0 ? projects.slice(0, 5).map(p => (
              <ProjectRow key={p.id} project={p} onClick={() => onProjectClick(p.id)} />
            )) : (
              <div className="text-center py-10 text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-widest border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                Nenhum projeto registrado
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 uppercase text-xs tracking-widest flex items-center gap-2">
                <AlertCircle size={16} className="text-blue-500" /> Prioridades
              </h3>
              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${kpis.critical > 0 ? 'bg-red-500/10 text-red-600 dark:text-red-500 animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                {kpis.critical} Críticas
              </span>
            </div>
            <div className="space-y-4">
              {tasks.filter(t => !t.is_completed).slice(0, 5).map(t => (
                <div key={t.id} className="flex gap-3 items-start border-l-2 border-blue-500/30 dark:border-blue-500/30 pl-3 group transition-all">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-800 dark:text-slate-200 font-bold group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">{t.title}</p>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{t.due_date || 'A definir'}</span>
                  </div>
                </div>
              ))}
              {tasks.filter(t => !t.is_completed).length === 0 && (
                <p className="text-center py-4 text-slate-400 dark:text-slate-500 text-[10px] uppercase font-bold tracking-widest">Tudo em dia!</p>
              )}
            </div>
          </div>

          <div className="bg-blue-600/5 border border-blue-600/10 dark:border-blue-600/20 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 blur-3xl rounded-full"></div>
            <div className="flex items-center gap-3 mb-4">
               <TrendingUp size={18} className="text-blue-600 dark:text-blue-500" />
               <h4 className="text-xs font-bold text-blue-600 dark:text-blue-500 uppercase tracking-widest">Capacidade Nexos</h4>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-2">
               <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: '68%' }}></div>
            </div>
            <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">
               <span>Operacional</span>
               <span className="text-blue-600 dark:text-blue-500">68%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const KpiCard: React.FC<{ icon: React.ReactNode, label: string, value: string, color: string, borderColor: string, extra?: string }> = ({ icon, label, value, color, borderColor, extra }) => (
  <div className={`bg-white dark:bg-slate-900/60 border ${borderColor} p-6 rounded-3xl shadow-sm transition-all hover:scale-[1.02] hover:shadow-md dark:hover:shadow-blue-900/10`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}>{icon}</div>
      {extra && <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{extra}</span>}
    </div>
    <div className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">{value}</div>
    <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black tracking-[0.1em] mt-1">{label}</div>
  </div>
);

const ProjectRow: React.FC<{ project: Project, onClick: () => void }> = ({ project, onClick }) => {
  const statusConfig: Record<string, string> = {
    'Briefing': 'text-slate-500',
    'Dev': 'text-blue-600 dark:text-blue-500',
    'Homologação': 'text-purple-600 dark:text-purple-500',
    'Produção': 'text-emerald-600 dark:text-emerald-500',
  };

  return (
    <div onClick={onClick} className="group flex items-center justify-between p-4 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/50 rounded-2xl hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:bg-white dark:hover:bg-slate-900 hover:shadow-sm transition-all cursor-pointer">
      <div className="min-w-0">
        <div className="font-bold text-slate-900 dark:text-slate-200 text-sm group-hover:text-blue-600 dark:group-hover:text-blue-500 truncate transition-colors">{project.name}</div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[10px] text-slate-500 dark:text-slate-500 uppercase font-bold tracking-tighter">{project.client_id}</span>
          <span className="text-slate-300 dark:text-slate-800">•</span>
          <span className={`text-[9px] font-black uppercase tracking-widest ${statusConfig[project.status] || 'text-slate-500'}`}>{project.status}</span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1.5 w-24">
        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-500">{project.progress}%</span>
        <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 transition-all duration-700 ease-out" style={{ width: `${project.progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};
