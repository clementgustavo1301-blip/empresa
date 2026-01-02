
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Key, 
  Users, 
  CheckSquare, 
  Plus,
  LogOut,
  Menu,
  X,
  CheckCircle,
  Building2,
  Search,
  Settings as SettingsIcon,
  Sparkles,
  Image as ImageIcon 
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { ProjectList } from './components/ProjectList';
import { ProjectDetails } from './components/ProjectDetails';
import { Vault } from './components/Vault';
import { ProjectForm } from './components/ProjectForm';
import { Team } from './components/Team';
import { Tasks } from './components/Tasks';
import { Clients } from './components/Clients';
import { Settings } from './components/Settings';
import { LoginPage } from './components/LoginPage';
import { AIAssistant } from './components/AIAssistant';
import { MarketingStudio } from './components/MarketingStudio';
import { Project, ProjectTask, Credential, ProjectStatus, Client, Passkey } from './types';
import { verifyPassword, authenticatePasskey } from './lib/security';
import { sendNativeNotification } from './lib/notifications';
import { GoogleGenAI, Type } from "@google/genai";

type View = 'dashboard' | 'projects' | 'vault' | 'project-detail' | 'create-project' | 'team' | 'tasks' | 'clients' | 'settings' | 'marketing';
type Theme = 'light' | 'dark';

const MASTER_PASSWORD = 'admin123';
const STORED_ARGON2_HASH = '$argon2id$v=19$m=16384,t=2,p=1$u30vVzD/3iX10F3kXv3lUQ$qO7iU2q3r8pM9H+jX5D7eA9y0j1Z9Y9q';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => localStorage.getItem('nexos_session') === 'true');
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem('nexos_user_email'));
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('nexos_theme') as Theme) || 'dark');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState<{id: number, message: string}[]>([]);
  
  const [passkeys, setPasskeys] = useState<Passkey[]>(() => {
    const saved = localStorage.getItem('nexos_passkeys');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nexos_passkeys', JSON.stringify(passkeys));
  }, [passkeys]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('nexos_theme', theme);
  }, [theme]);

  const [clients, setClients] = useState<Client[]>([
    { id: 'cli-1', name: 'Nexos Admin', company_name: 'Nexos Soluções', email: 'contato@nexos.com.br' },
    { id: 'cli-2', name: 'Ricardo Silva', company_name: 'Metalúrgica ABC', email: 'financeiro@abc.com.br' }
  ]);

  const [projects, setProjects] = useState<Project[]>([
    { id: "1", name: "SaaS Interno Nexos", client_id: "cli-1", description: "Sistema de gestão interna para agência de desenvolvimento, com foco em segurança e produtividade.", status: "Dev", priority: "Crítica", delivery_date: "2024-12-30", created_at: "2024-11-20", progress: 0 },
    { id: "2", name: "Otimização Fluxo Industrial", client_id: "cli-2", description: "Consultoria de engenharia para automação de processos em fábrica de metalurgia.", status: "Briefing", priority: "Alta", delivery_date: "2025-01-15", created_at: "2024-11-21", progress: 0 },
  ]);

  const [globalTasks, setGlobalTasks] = useState<ProjectTask[]>([
    { id: "t1", project_id: "1", title: "Definir arquitetura Supabase", is_completed: true, due_date: "2024-11-25" },
    { id: "t2", project_id: "1", title: "Desenvolver UI do Dashboard", is_completed: true, due_date: "2024-11-28" },
  ]);

  const [globalCredentials, setGlobalCredentials] = useState<Credential[]>([
    { id: "c1", project_id: "1", type: "GitHub", url: "github.com/nexos", login: "nexos-admin", password: "encrypted_key_123" },
  ]);

  useEffect(() => {
    setProjects(prevProjects => prevProjects.map(project => {
      const projectTasks = globalTasks.filter(t => t.project_id === project.id);
      if (projectTasks.length === 0) return { ...project, progress: 0 };
      const completedCount = projectTasks.filter(t => t.is_completed).length;
      return { ...project, progress: Math.round((completedCount / projectTasks.length) * 100) };
    }));
  }, [globalTasks]);

  const handleLogin = async (email: string, passwordAttempt: string): Promise<boolean> => {
    if (passwordAttempt === MASTER_PASSWORD) {
      completeLogin(email, "Master Key");
      return true;
    }
    const isValid = await verifyPassword(passwordAttempt, STORED_ARGON2_HASH);
    if (isValid) {
      completeLogin(email, "Senha Argon2");
      return true;
    }
    return false;
  };

  const handlePasskeyLogin = async (): Promise<boolean> => {
    if (passkeys.length === 0) return false;
    const success = await authenticatePasskey();
    if (success) {
      completeLogin("tech@nexos.com.br", "Passkey Biométrica");
      return true;
    }
    return false;
  };

  const completeLogin = (email: string, method: string) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    localStorage.setItem('nexos_session', 'true');
    localStorage.setItem('nexos_user_email', email);
    addNotification(`Acesso autorizado via ${method}`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail(null);
    localStorage.clear();
    setActiveView('dashboard');
  };

  const addNotification = (message: string) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message }]);
    sendNativeNotification("Alerta de Sistema", message);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  };

  const handleCreateProject = (data: any) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newProject: Project = {
      id,
      name: data.name,
      client_id: data.client_id,
      description: data.description,
      status: data.status,
      priority: data.priority,
      delivery_date: data.deadline,
      created_at: new Date().toISOString(),
      progress: 0
    };
    setProjects(prev => [newProject, ...prev]);
    addNotification("Projeto criado com sucesso.");
    setActiveView('projects');
  };

  const handleGenerateAIChecklist = async (project: Project) => {
    addNotification("Gerando checklist via IA...");
    try {
      const ai = new GoogleGenAI({ apiKey: (process.env as any).API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Gere um checklist técnico de 5 itens para o projeto: "${project.name}". Descrição: ${project.description}. Retorne apenas um array JSON de strings.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });
      
      const newTasksRaw = JSON.parse(response.text || '[]');
      const newTasks: ProjectTask[] = newTasksRaw.map((title: string) => ({
        id: Math.random().toString(),
        project_id: project.id,
        title,
        is_completed: false
      }));
      
      setGlobalTasks(prev => [...prev, ...newTasks]);
      addNotification("Checklist gerado com sucesso!");
    } catch (err) {
      console.error(err);
      addNotification("Erro ao usar IA para gerar tasks.");
    }
  };

  const handleAddClient = (newClient: Omit<Client, 'id'>) => {
    const client: Client = { ...newClient, id: `cli-${Date.now()}` };
    setClients(prev => [...prev, client]);
    addNotification(`Cliente ${newClient.name} cadastrado.`);
  };

  const navigateToProject = (id: string) => {
    setSelectedProjectId(id);
    setActiveView('project-detail');
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard projects={projects} tasks={globalTasks} logs={[]} onProjectClick={navigateToProject} />;
      case 'projects':
        return <ProjectList projects={projects} onProjectClick={navigateToProject} searchQuery={searchQuery} onNewClick={() => setActiveView('create-project')} />;
      case 'clients':
        return <Clients clients={clients} onAdd={handleAddClient} />;
      case 'vault':
        return <Vault searchQuery={searchQuery} credentials={globalCredentials} projects={projects} onAdd={(c) => setGlobalCredentials([...globalCredentials, {...c, id: Math.random().toString()}])} />;
      case 'marketing':
        return <MarketingStudio />;
      case 'settings':
        return (
          <Settings 
            theme={theme} 
            onThemeChange={setTheme} 
            onNotify={addNotification} 
            passkeys={passkeys}
            onAddPasskey={(pk) => setPasskeys(prev => [...prev, pk])}
            onRemovePasskey={(id) => setPasskeys(prev => prev.filter(p => p.id !== id))}
          />
        );
      case 'project-detail':
        const p = projects.find(p => p.id === selectedProjectId);
        const client = clients.find(c => c.id === p?.client_id);
        if (!p) return null;
        return (
          <ProjectDetails 
            project={{...p, client_id: client?.company_name || 'Não identificado'}} 
            tasks={globalTasks.filter(t => t.project_id === p.id)}
            credentials={globalCredentials.filter(c => c.project_id === p.id)}
            onToggleTask={(tid) => {
              setGlobalTasks(prev => prev.map(t => t.id === tid ? {...t, is_completed: !t.is_completed} : t));
              const task = globalTasks.find(t => t.id === tid);
              if (task && !task.is_completed) addNotification(`Task concluída: ${task.title}`);
            }}
            onAddTask={(title) => {
              setGlobalTasks([...globalTasks, {id: Math.random().toString(), project_id: p.id, title, is_completed: false}]);
              addNotification(`Nova task em ${p.name}`);
            }}
            onAddCredential={(cred) => {
              setGlobalCredentials([...globalCredentials, {...cred, id: Math.random().toString(), project_id: p.id}]);
              addNotification(`Credencial adicionada ao cofre`);
            }}
            onUpdateStatus={(s) => {
              setProjects(prev => prev.map(item => item.id === p.id ? {...item, status: s} : item));
              addNotification(`Status do projeto ${p.name} atualizado para ${s}`);
            }}
            onGenerateAIChecklist={() => handleGenerateAIChecklist(p)}
            onBack={() => setActiveView('projects')} 
            onNotify={addNotification}
          />
        );
      case 'create-project':
        return <ProjectForm clients={clients} onCancel={() => setActiveView('projects')} onSave={handleCreateProject} />;
      case 'team': return <Team />;
      case 'tasks': return <Tasks tasks={globalTasks} projects={projects} onToggleTask={(id) => {
        setGlobalTasks(prev => prev.map(t => t.id === id ? {...t, is_completed: !t.is_completed} : t));
      }} />;
      default: return null;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#020617] font-sans">
        <LoginPage onLogin={handleLogin} onPasskeyLogin={handlePasskeyLogin} />
        <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
          {notifications.map(n => (
            <div key={n.id} className="bg-red-500/10 text-red-600 border border-red-500/20 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right-full">
              <CheckCircle size={18} />
              <span className="text-xs font-bold uppercase">{n.message}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-50 overflow-hidden font-sans transition-colors duration-500">
      <AIAssistant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} context={{ projects, clients, tasks: globalTasks }} />
      
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
        {notifications.map(n => (
          <div key={n.id} className="bg-blue-600 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right-full border border-blue-400/30">
            <CheckCircle size={18} />
            <span className="text-xs font-bold uppercase">{n.message}</span>
          </div>
        ))}
      </div>

      {!isAIOpen && (
        <button 
          onClick={() => setIsAIOpen(true)}
          className="fixed bottom-6 right-6 z-[40] w-14 h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-2xl shadow-blue-900/40 dark:shadow-blue-900/60 flex items-center justify-center animate-bounce transition-all hover:scale-110 active:scale-95 group"
        >
          <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
        </button>
      )}

      <aside className={`fixed inset-y-0 left-0 w-72 bg-white dark:bg-[#020617] border-r border-slate-200 dark:border-slate-800 flex flex-col z-50 transition-all duration-300 lg:relative lg:translate-x-0 lg:w-64 ${isSidebarOpen ? 'translate-x-0 shadow-2xl shadow-slate-200/50 dark:shadow-blue-900/40' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 logo-complex-bg rounded-2xl flex items-center justify-center font-black text-white shadow-xl relative overflow-hidden group/logo">
              <span className="logo-ns-text text-xl italic absolute -translate-x-1.5 -translate-y-1">N</span>
              <span className="logo-ns-text text-xl italic absolute translate-x-1.5 translate-y-1 text-blue-400 opacity-80 group-hover/logo:text-white transition-all">S</span>
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Nexos <span className="text-blue-600">Soluções</span></h1>
          </div>
          <button className="lg:hidden p-2 text-slate-400" onClick={() => setIsSidebarOpen(false)}><X size={20}/></button>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1.5 overflow-y-auto">
          <SidebarItem icon={<LayoutDashboard size={20}/>} label="Dashboard" active={activeView === 'dashboard'} onClick={() => {setActiveView('dashboard'); setIsSidebarOpen(false);}} />
          <SidebarItem icon={<ImageIcon size={20}/>} label="Marketing Studio" active={activeView === 'marketing'} onClick={() => {setActiveView('marketing'); setIsSidebarOpen(false);}} />
          <SidebarItem icon={<Building2 size={20}/>} label="Clientes" active={activeView === 'clients'} onClick={() => {setActiveView('clients'); setIsSidebarOpen(false);}} />
          <SidebarItem icon={<Briefcase size={20}/>} label="Projetos" active={activeView === 'projects' || activeView === 'project-detail'} onClick={() => {setActiveView('projects'); setIsSidebarOpen(false);}} />
          <SidebarItem icon={<Key size={20}/>} label="Vault" active={activeView === 'vault'} onClick={() => {setActiveView('vault'); setIsSidebarOpen(false);}} />
          <SidebarItem icon={<CheckSquare size={20}/>} label="Tasks" active={activeView === 'tasks'} onClick={() => {setActiveView('tasks'); setIsSidebarOpen(false);}} />
          
          <div className="mt-8 mb-2 px-2 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Configurações</div>
          <SidebarItem icon={<Users size={20}/>} label="Equipe" active={activeView === 'team'} onClick={() => {setActiveView('team'); setIsSidebarOpen(false);}} />
          <SidebarItem icon={<SettingsIcon size={20}/>} label="Ajustes" active={activeView === 'settings'} onClick={() => {setActiveView('settings'); setIsSidebarOpen(false);}} />
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 dark:bg-slate-900 hover:bg-red-500/10 dark:hover:bg-red-950/20 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded-xl text-[10px] font-bold uppercase transition-all border border-slate-200 dark:border-slate-800">
            <LogOut size={16} /> Encerrar Sessão
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-8 bg-white/80 dark:bg-[#020617]/80 backdrop-blur-md sticky top-0 z-30 transition-colors">
          <div className="flex items-center gap-4 flex-1">
            <button className="lg:hidden p-2 text-slate-500" onClick={() => setIsSidebarOpen(true)}><Menu size={24}/></button>
            <div className="relative w-full max-w-md hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600" size={18} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Busca Nexos..." 
                className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-full py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-blue-500/50 text-slate-800 dark:text-slate-200 uppercase tracking-widest font-bold placeholder:text-slate-400"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button onClick={() => setActiveView('create-project')} className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition-all uppercase shadow-lg shadow-blue-600/20">
               <Plus size={16} /> Projeto
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {renderActiveView()}
        </div>
      </main>
    </div>
  );
};

const SidebarItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20 dark:shadow-blue-900/40' : 'text-slate-500 dark:text-slate-500 hover:text-blue-600 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/40'}`}>
    {icon} {label}
  </button>
);

export default App;
