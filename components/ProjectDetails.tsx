
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  FileText,
  ShieldCheck,
  ListTodo,
  CheckCircle2,
  Circle,
  ExternalLink,
  ChevronRight,
  Shield,
  Key,
  Save,
  X,
  Sparkles,
  Zap,
  // Fix: Added missing icons used in the component
  Calendar,
  Clock,
  Lock
} from 'lucide-react';
import { PasswordInput } from './PasswordInput';
import { Project, ProjectTask, Credential, ProjectStatus } from '../types';

interface ProjectDetailsProps {
  project: Project;
  tasks: ProjectTask[];
  credentials: Credential[];
  onToggleTask: (id: string) => void;
  onAddTask: (title: string) => void;
  onAddCredential: (cred: Omit<Credential, 'id' | 'project_id'>) => void;
  onUpdateStatus: (status: ProjectStatus) => void;
  onGenerateAIChecklist?: () => void;
  onBack: () => void;
  onNotify: (message: string) => void;
}

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({ 
  project, 
  tasks, 
  credentials,
  onToggleTask, 
  onAddTask,
  onAddCredential,
  onUpdateStatus,
  onGenerateAIChecklist,
  onBack, 
  onNotify 
}) => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'credentials' | 'info'>('tasks');
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAddingCred, setIsAddingCred] = useState(false);
  const [newCred, setNewCred] = useState({ type: '', url: '', login: '', password: '' });

  const statuses: ProjectStatus[] = ['Briefing', 'Dev', 'Homologação', 'Produção'];

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle);
    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  const handleAddCredSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCred.type || !newCred.login || !newCred.password) return;
    onAddCredential(newCred);
    setNewCred({ type: '', url: '', login: '', password: '' });
    setIsAddingCred(false);
  };

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-right-8 duration-300 pb-20">
      {/* Header do Projeto */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl text-slate-400 dark:text-slate-500 transition-all shadow-sm">
            <ArrowLeft size={20} />
          </button>
          <div className="min-w-0">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white truncate uppercase tracking-tight leading-tight">{project.name}</h2>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest">ID: {project.client_id}</span>
              <span className="text-slate-200 dark:text-slate-800 mx-1">•</span>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 uppercase font-black tracking-widest flex items-center gap-1.5">
                <Calendar size={12} /> {project.delivery_date}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900/50 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => onUpdateStatus(s)}
              className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                project.status === s 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 dark:border-slate-800 no-scrollbar">
        <TabButton active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} icon={<ListTodo size={16} />} label="Tasks & AI" />
        <TabButton active={activeTab === 'credentials'} onClick={() => setActiveTab('credentials')} icon={<ShieldCheck size={16} />} label="Security Vault" />
        <TabButton active={activeTab === 'info'} onClick={() => setActiveTab('info')} icon={<FileText size={16} />} label="Scope & Doc" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Aba de Tasks */}
          {activeTab === 'tasks' && (
            <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="font-black text-slate-900 dark:text-slate-100 uppercase text-xs tracking-[0.2em] flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  Checklist de Engenharia
                </h3>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={onGenerateAIChecklist}
                    className="text-[10px] bg-emerald-600/5 hover:bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 px-4 py-2 rounded-xl flex items-center gap-2 font-black uppercase border border-emerald-500/20 transition-all tracking-widest"
                  >
                    <Sparkles size={14} /> AI Agent
                  </button>
                  <button 
                    onClick={() => setIsAddingTask(true)}
                    className="text-[10px] bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-black uppercase transition-all shadow-md shadow-blue-600/10 tracking-widest"
                  >
                    <Plus size={14} /> Manual
                  </button>
                </div>
              </div>

              {isAddingTask && (
                <form onSubmit={handleAddTaskSubmit} className="animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex gap-2">
                    <input 
                      autoFocus
                      type="text"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      placeholder="Ex: Definir variáveis de ambiente..."
                      className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 text-slate-900 dark:text-white font-bold"
                    />
                    <button type="submit" className="bg-blue-600 px-4 rounded-2xl text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20"><Save size={18}/></button>
                    <button type="button" onClick={() => setIsAddingTask(false)} className="bg-slate-200 dark:bg-slate-800 px-4 rounded-2xl text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"><X size={18}/></button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {tasks.map(task => (
                  <TaskItemDetail key={task.id} {...task} onToggle={() => onToggleTask(task.id)} />
                ))}
                {tasks.length === 0 && !isAddingTask && (
                  <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                    <p className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Fluxo de trabalho vazio</p>
                    <button onClick={onGenerateAIChecklist} className="mt-4 text-blue-600 dark:text-blue-500 text-[10px] font-black uppercase hover:underline tracking-widest">Gerar automações via IA</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Aba de Credenciais */}
          {activeTab === 'credentials' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="font-black text-slate-900 dark:text-slate-100 uppercase text-xs tracking-widest flex items-center gap-2">
                  <Lock size={16} className="text-blue-600" /> Segurança de Projeto
                </h3>
                <button 
                  onClick={() => setIsAddingCred(true)}
                  className="text-[10px] bg-slate-900 dark:bg-slate-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-black uppercase transition-all tracking-widest shadow-lg shadow-slate-900/10"
                >
                  <Plus size={14} /> Novo Acesso
                </button>
              </div>

              {isAddingCred && (
                <div className="bg-white dark:bg-slate-900 border border-blue-500/30 rounded-3xl p-6 lg:p-8 animate-in slide-in-from-top-4 shadow-xl mb-6">
                   <h4 className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase mb-6 tracking-[0.2em]">Criptografar Nova Chave</h4>
                   <form onSubmit={handleAddCredSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest ml-1">Serviço / Host</label>
                        <input value={newCred.type} onChange={e => setNewCred({...newCred, type: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white font-bold" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest ml-1">URL de Acesso</label>
                        <input value={newCred.url} onChange={e => setNewCred({...newCred, url: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white font-bold" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest ml-1">ID de Usuário</label>
                        <input value={newCred.login} onChange={e => setNewCred({...newCred, login: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white font-bold" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest ml-1">Chave Secreta</label>
                        <input type="password" value={newCred.password} onChange={e => setNewCred({...newCred, password: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white font-bold" required />
                      </div>
                      <div className="sm:col-span-2 flex justify-end gap-3 mt-4">
                        <button type="button" onClick={() => setIsAddingCred(false)} className="px-6 py-3 text-[10px] font-black text-slate-400 hover:text-slate-900 dark:hover:text-slate-300 uppercase tracking-widest">Cancelar</button>
                        <button type="submit" className="bg-blue-600 px-10 py-3.5 rounded-xl text-[10px] font-black text-white hover:bg-blue-700 uppercase shadow-lg shadow-blue-900/20 tracking-[0.15em]">Blindar Acesso</button>
                      </div>
                   </form>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {credentials.map(c => (
                  <CredentialCard key={c.id} type={c.type} url={c.url} login={c.login} pass={c.password} />
                ))}
                {credentials.length === 0 && !isAddingCred && (
                  <div className="md:col-span-2 text-center py-16 bg-white dark:bg-slate-900/20 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm">
                    <Shield size={32} className="text-slate-200 dark:text-slate-800 mx-auto mb-4" />
                    <p className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest">Vault desocupado para este projeto</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Aba de Info */}
          {activeTab === 'info' && (
            <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 space-y-8 shadow-sm">
              <div>
                <h3 className="font-black text-slate-900 dark:text-slate-100 uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                  <FileText size={16} className="text-blue-600" /> Documentação de Escopo
                </h3>
                <div className="bg-slate-50 dark:bg-slate-950/50 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-medium shadow-inner italic">
                  {project.description || "O escopo técnico ainda não foi detalhado pelo Tech Lead."}
                </div>
              </div>
              
              <div className="pt-8 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-slate-50 dark:bg-slate-950/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:border-blue-500/30">
                  <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase font-black block mb-2 tracking-widest">Data de Registro</span>
                  <span className="text-sm text-slate-900 dark:text-slate-100 font-black flex items-center gap-2">
                    <Clock size={14} className="text-blue-600" /> {new Date(project.created_at).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:border-blue-500/30">
                  <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase font-black block mb-2 tracking-widest">Nível de criticidade</span>
                  <span className={`text-sm font-black uppercase flex items-center gap-2 ${project.priority === 'Crítica' ? 'text-red-600 dark:text-red-500' : 'text-blue-600 dark:text-blue-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${project.priority === 'Crítica' ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`}></div>
                    {project.priority}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Lateral de Detalhes */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl rounded-full translate-x-10 -translate-y-10 group-hover:bg-blue-600/10 transition-all"></div>
            <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase mb-8 tracking-[0.2em] relative">Indicador de Entrega</h4>
            
            <div className="relative pt-1">
              <div className="flex mb-4 items-center justify-between relative">
                <span className={`text-[10px] font-black inline-block py-1.5 px-4 uppercase rounded-xl tracking-widest border transition-all ${project.progress === 100 ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20 shadow-lg shadow-emerald-500/10' : 'text-blue-700 dark:text-blue-400 bg-blue-500/5 border-blue-500/10'}`}>
                  {project.progress === 100 ? 'CONCLUÍDO' : project.status}
                </span>
                <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">
                  {project.progress}<span className="text-blue-600 text-sm ml-0.5">%</span>
                </span>
              </div>
              <div className="overflow-hidden h-2.5 mb-6 text-xs flex rounded-full bg-slate-100 dark:bg-slate-800 shadow-inner">
                <div 
                  style={{ width: `${project.progress}%` }} 
                  className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-1000 ease-out rounded-full ${project.progress === 100 ? 'bg-emerald-500' : 'bg-blue-600'}`}
                ></div>
              </div>
              <p className="text-[9px] text-slate-400 dark:text-slate-500 text-center font-black leading-tight uppercase tracking-widest opacity-60">Sincronizado via Tasks</p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 shadow-sm">
            <h4 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase mb-6 tracking-widest">Checklist Metrics</h4>
            <div className="space-y-5">
              <StatRow label="Volume Total" value={tasks.length.toString()} />
              <StatRow label="Concluídas" value={tasks.filter(t => t.is_completed).length.toString()} color="text-emerald-600 dark:text-emerald-500" />
              <StatRow label="Em Pendência" value={tasks.filter(t => !t.is_completed).length.toString()} color="text-orange-600 dark:text-orange-500" />
              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest">Vault Status</span>
                <span className={`text-[10px] font-black uppercase tracking-widest ${credentials.length > 0 ? 'text-blue-600 dark:text-blue-500' : 'text-slate-400 dark:text-slate-600'}`}>
                  {credentials.length} Ativos
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 animate-shimmer-infinite"></div>
            <h4 className="text-[10px] font-black text-blue-400 uppercase mb-4 tracking-[0.2em] flex items-center gap-2">
              <Zap size={14} className="animate-pulse" /> Engineering Hub
            </h4>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3.5 bg-slate-950/60 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-all text-[10px] text-slate-200 font-black uppercase tracking-[0.15em] group/btn">
                Repositório Git <ExternalLink size={14} className="text-slate-600 group-hover/btn:text-blue-500 group-hover/btn:translate-x-1 transition-all" />
              </button>
              <button className="w-full flex items-center justify-between p-3.5 bg-slate-950/60 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-all text-[10px] text-slate-200 font-black uppercase tracking-[0.15em] group/btn">
                Environment Dev <ExternalLink size={14} className="text-slate-600 group-hover/btn:text-blue-500 group-hover/btn:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TabButton: React.FC<{ active: boolean, onClick: () => void, icon: React.ReactNode, label: string }> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex items-center gap-3 px-6 py-4 text-[10px] font-black uppercase tracking-[0.15em] transition-all relative whitespace-nowrap ${active ? 'text-blue-600 dark:text-blue-400 bg-blue-500/5 dark:bg-blue-500/5' : 'text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}>
    {icon} {label}
    {active && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]"></div>}
  </button>
);

const StatRow: React.FC<{ label: string, value: string, color?: string }> = ({ label, value, color = "text-slate-900 dark:text-slate-100" }) => (
  <div className="flex justify-between items-center">
    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest">{label}</span>
    <span className={`text-sm font-black tracking-tight ${color}`}>{value}</span>
  </div>
);

const TaskItemDetail: React.FC<{ title: string, is_completed: boolean, due_date?: string, onToggle: () => void }> = ({ title, is_completed, due_date, onToggle }) => (
  <div onClick={onToggle} className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer group ${is_completed ? 'bg-slate-50/50 dark:bg-slate-900/20 border-slate-100 dark:border-slate-800/60' : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:shadow-md active:scale-[0.99] shadow-sm'}`}>
    <div className="flex items-center gap-4">
      <div className={`w-6 h-6 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all ${is_completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-slate-700 group-hover:border-blue-600'}`}>
        {is_completed ? <CheckCircle2 size={14} className="text-white" /> : <div className="w-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-600"></div>}
      </div>
      <span className={`text-xs font-bold uppercase tracking-tight transition-all ${is_completed ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-slate-200'}`}>{title}</span>
    </div>
    {due_date && <span className="text-[9px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-tighter hidden sm:block bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800">{due_date}</span>}
  </div>
);

const CredentialCard: React.FC<{ type: string, url: string, login: string, pass: string }> = ({ type, url, login, pass }) => (
  <div className="bg-white dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 hover:border-blue-500/30 transition-all shadow-sm group">
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-blue-600/5 dark:bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 border border-blue-600/10 dark:border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all">
           <Key size={20} />
        </div>
        <div>
          <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight leading-none mb-1">{type}</h4>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest block max-w-[150px] truncate">{url || 'Interno Nexos'}</span>
        </div>
      </div>
      <button className="text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900"><ExternalLink size={16}/></button>
    </div>
    <div className="space-y-5 pt-2">
      <div className="space-y-2">
        <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest ml-1">Usuário Autorizado</label>
        <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl px-4 py-3 text-xs text-slate-900 dark:text-slate-300 font-mono truncate border border-slate-100 dark:border-slate-800 select-all font-bold">{login}</div>
      </div>
      <PasswordInput value={pass} label="Chave de Criptografia" />
    </div>
  </div>
);
