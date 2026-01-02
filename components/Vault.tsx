
import React, { useState } from 'react';
import { Key, Shield, Search, Filter, Lock, AlertCircle, Plus, X, Save, Briefcase } from 'lucide-react';
import { PasswordInput } from './PasswordInput';
import { Credential, Project } from '../types';

interface VaultProps {
  searchQuery?: string;
  credentials: Credential[];
  projects: Project[];
  onAdd: (cred: Omit<Credential, 'id'>) => void;
}

export const Vault: React.FC<VaultProps> = ({ searchQuery = '', credentials, projects, onAdd }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    project_id: '',
    type: '',
    url: '',
    login: '',
    password: ''
  });

  const filteredCredentials = credentials.filter(c => {
    const project = projects.find(p => p.id === c.project_id);
    const search = searchQuery.toLowerCase();
    return (
      c.type.toLowerCase().includes(search) || 
      c.login.toLowerCase().includes(search) ||
      (project && project.name.toLowerCase().includes(search))
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.project_id || !formData.type || !formData.login || !formData.password) return;
    onAdd(formData);
    setIsAdding(false);
    setFormData({ project_id: '', type: '', url: '', login: '', password: '' });
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold flex items-center gap-3 text-slate-900 dark:text-white uppercase tracking-tight">
            <Lock className="text-blue-600 dark:text-blue-500 shrink-0" size={24} /> 
            Cofre <span className="text-blue-600 dark:text-blue-500">Nexos</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs lg:text-sm mt-1">Gerenciamento centralizado de acessos criptografados.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsAdding(true)}
            className="flex-1 sm:flex-none bg-blue-600 text-white px-6 py-3 rounded-xl text-xs hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/10 dark:shadow-blue-900/20 font-bold active:scale-95 uppercase tracking-widest"
          >
            <Plus size={16} /> Novo Registro
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-blue-500/30 rounded-3xl p-6 lg:p-8 animate-in zoom-in-95 duration-200 shadow-xl shadow-slate-200/50 dark:shadow-none">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest flex items-center gap-3">
              <Key size={18} className="text-blue-600 dark:text-blue-500" /> Nova Credencial Segura
            </h3>
            <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-900 dark:hover:text-slate-300 transition-colors"><X size={24}/></button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Vincular Projeto</label>
              <div className="relative">
                <Briefcase size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  value={formData.project_id}
                  onChange={e => setFormData({...formData, project_id: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-slate-900 dark:text-slate-300 focus:outline-none focus:border-blue-500/50 appearance-none font-bold"
                  required
                >
                  <option value="">Selecione um projeto...</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Serviço / Tipo</label>
              <input 
                placeholder="Ex: Banco de Dados, FTP, Painel..."
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-3.5 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/50 font-bold"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Login / Usuário</label>
              <input 
                value={formData.login}
                onChange={e => setFormData({...formData, login: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-3.5 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/50 font-bold"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Senha Mestra</label>
              <input 
                type="password"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-3.5 px-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/50 font-bold"
                required
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
              <button 
                type="button" 
                onClick={() => setIsAdding(false)} 
                className="px-6 py-3 rounded-xl text-xs font-black text-slate-400 hover:text-slate-900 dark:hover:text-slate-300 uppercase transition-colors tracking-widest"
              >
                Descartar
              </button>
              <button 
                type="submit" 
                className="bg-blue-600 px-10 py-3.5 rounded-xl text-xs font-black text-white hover:bg-blue-700 uppercase shadow-lg shadow-blue-900/10 dark:shadow-blue-900/20 transition-all active:scale-95 tracking-widest"
              >
                Guardar Acesso
              </button>
            </div>
          </form>
        </div>
      )}

      {filteredCredentials.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCredentials.map((c) => (
            <VaultItem key={c.id} credential={c} project={projects.find(p => p.id === c.project_id)} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-slate-900/20 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
          <AlertCircle size={48} className="text-slate-200 dark:text-slate-800 mb-4" />
          <h3 className="text-base font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Nenhum registro seguro</h3>
          <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">Comece a povoar o cofre da agência.</p>
        </div>
      )}
    </div>
  );
};

const VaultItem: React.FC<{ credential: Credential, project?: Project }> = ({ credential, project }) => (
  <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl hover:border-blue-500/30 transition-all group hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none relative">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-blue-600/5 dark:bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 border border-blue-600/10 dark:border-blue-500/20">
        <Shield size={20} />
      </div>
      <div className="min-w-0">
        <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 truncate uppercase tracking-tight">{project?.name || 'Projeto Externo'}</h4>
        <span className="text-[10px] text-blue-600 dark:text-blue-500 uppercase font-black tracking-widest">{credential.type}</span>
      </div>
    </div>
    <div className="space-y-4">
      <div className="space-y-2">
        <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest ml-1">Acesso / Usuário</span>
        <div className="text-xs text-slate-700 dark:text-slate-300 font-mono bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 px-4 py-3 rounded-2xl truncate select-all font-bold">{credential.login}</div>
      </div>
      <PasswordInput value={credential.password} label="Chave Secreta" />
    </div>
    <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center opacity-70 group-hover:opacity-100 transition-opacity">
      <span className="text-[9px] text-slate-400 dark:text-slate-500 flex items-center gap-2 font-black uppercase tracking-widest">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> 
        AES-256 Enabled
      </span>
      <button className="text-[10px] text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-black uppercase tracking-widest transition-colors">Detalhes</button>
    </div>
  </div>
);
