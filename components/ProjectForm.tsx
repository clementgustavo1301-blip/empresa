
import React, { useState } from 'react';
import { ArrowLeft, Save, Calendar, User, AlignLeft, Flag, Building2 } from 'lucide-react';
import { ProjectPriority, ProjectStatus, Client } from '../types';

interface ProjectFormProps {
  clients: Client[];
  onCancel: () => void;
  onSave: (data: any) => void;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({ clients, onCancel, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    client_id: '',
    deadline: '',
    priority: 'Média' as ProjectPriority,
    status: 'Briefing' as ProjectStatus,
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.client_id) return;
    onSave(formData);
  };

  return (
    <div className="max-w-3xl mx-auto animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl text-slate-400 dark:text-slate-500 transition-all shadow-sm">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight leading-none mb-1">Novo <span className="text-blue-600">Projeto</span></h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Definição de escopo e vinculação estratégica.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-6 lg:p-10 space-y-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3 md:col-span-2">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Título Operacional</label>
            <div className="relative group">
              <AlignLeft className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Ex: Refatoração Backend API"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Cliente Vinculado</label>
            <div className="relative group">
              <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <select 
                required
                value={formData.client_id}
                onChange={e => setFormData({...formData, client_id: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-slate-300 focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
              >
                <option value="">Selecione o cliente...</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.company_name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Prazo de Entrega</label>
            <div className="relative group">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                type="date" 
                required
                value={formData.deadline}
                onChange={e => setFormData({...formData, deadline: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-slate-300 focus:outline-none focus:border-blue-500/50 transition-all"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Nível de Prioridade</label>
            <div className="relative group">
              <Flag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <select 
                value={formData.priority}
                onChange={e => setFormData({...formData, priority: e.target.value as ProjectPriority})}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-slate-300 focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
              >
                <option value="Baixa">Baixa</option>
                <option value="Média">Média</option>
                <option value="Alta">Alta</option>
                <option value="Crítica">Crítica</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Status Inicial</label>
            <select 
              value={formData.status}
              onChange={e => setFormData({...formData, status: e.target.value as ProjectStatus})}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-4 text-sm font-bold text-slate-900 dark:text-slate-300 focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
            >
              <option value="Briefing">Briefing</option>
              <option value="Dev">Desenvolvimento</option>
              <option value="Homologação">Homologação</option>
              <option value="Produção">Produção</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Documentação Técnica / Escopo</label>
          <textarea 
            rows={5}
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
            placeholder="Documente as necessidades principais deste projeto..."
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-200 focus:outline-none focus:border-blue-500/50 transition-all resize-none shadow-inner italic"
          ></textarea>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4">
          <button 
            type="button"
            onClick={onCancel}
            className="px-8 py-3 rounded-xl text-[10px] font-black text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 uppercase tracking-widest transition-colors"
          >
            Descartar
          </button>
          <button 
            type="submit"
            className="px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-[10px] font-black shadow-xl shadow-blue-900/20 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-[0.2em]"
          >
            <Save size={18} /> Iniciar Fluxo Nexos
          </button>
        </div>
      </form>
    </div>
  );
};
