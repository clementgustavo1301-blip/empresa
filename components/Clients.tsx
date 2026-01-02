
import React, { useState } from 'react';
import { Building2, Plus, Mail, Building, User, X, Save, AlertCircle } from 'lucide-react';
import { Client } from '../types';

interface ClientsProps {
  clients: Client[];
  onAdd: (client: Omit<Client, 'id'>) => void;
}

export const Clients: React.FC<ClientsProps> = ({ clients, onAdd }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company_name: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.company_name || !formData.email) return;
    onAdd(formData);
    setFormData({ name: '', company_name: '', email: '' });
    setIsAdding(false);
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-3">
            <Building2 className="text-blue-600 dark:text-blue-500" /> Clientes <span className="text-blue-600 dark:text-blue-500">Nexos</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs lg:text-sm mt-1">Gestão de parceiros e faturamento operacional.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl text-[10px] font-black hover:bg-blue-700 transition-all flex items-center justify-center gap-2 uppercase shadow-lg shadow-blue-900/10 dark:shadow-blue-900/20 tracking-widest"
        >
          <Plus size={18} /> Novo Cliente
        </button>
      </div>

      {isAdding && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-blue-500/30 rounded-3xl p-6 lg:p-8 animate-in zoom-in-95 duration-200 shadow-xl shadow-slate-200/50 dark:shadow-none">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest flex items-center gap-3">
              <User size={18} className="text-blue-600 dark:text-blue-500" /> Cadastro Estratégico
            </h3>
            <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-900 dark:hover:text-slate-300 transition-colors"><X size={24}/></button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Responsável Técnico</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/50 font-bold"
                  placeholder="Nome do contato"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">Razão Social / Empresa</label>
              <div className="relative">
                <Building size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  value={formData.company_name}
                  onChange={e => setFormData({...formData, company_name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/50 font-bold"
                  placeholder="Nome da corporação"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest ml-1">E-mail Corporativo</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500/50 font-bold"
                  placeholder="exemplo@empresa.com"
                  required
                />
              </div>
            </div>
            <div className="md:col-span-3 flex justify-end gap-3 pt-4">
              <button type="button" onClick={() => setIsAdding(false)} className="px-6 py-3 rounded-xl text-xs font-black text-slate-400 hover:text-slate-900 dark:hover:text-slate-300 uppercase tracking-widest transition-colors">Descartar</button>
              <button type="submit" className="bg-blue-600 px-10 py-3.5 rounded-xl text-xs font-black text-white hover:bg-blue-700 uppercase tracking-widest shadow-lg shadow-blue-900/10 dark:shadow-blue-900/20 transition-all active:scale-95">
                <Save size={18} className="inline mr-2" /> Salvar Cadastro
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map(client => (
          <div key={client.id} className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl hover:border-blue-500/30 transition-all group shadow-sm hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 blur-3xl rounded-full"></div>
            <div className="flex items-start justify-between mb-6">
               <div className="w-14 h-14 bg-blue-600/5 dark:bg-blue-600/10 border border-blue-600/10 dark:border-blue-500/20 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Building2 size={28} />
               </div>
               <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-500 px-2.5 py-1 rounded-lg font-black uppercase tracking-widest font-mono border border-slate-200 dark:border-slate-700">{client.id}</span>
            </div>
            <h3 className="text-slate-900 dark:text-slate-100 font-black text-xl mb-1 tracking-tight">{client.company_name}</h3>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-black mb-6 flex items-center gap-2 uppercase tracking-widest">
              <User size={12} className="text-blue-600" /> {client.name}
            </p>
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
               <a href={`mailto:${client.email}`} className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
                  <Mail size={18} />
               </a>
               <span className="text-[10px] text-slate-400 dark:text-slate-600 font-mono font-bold truncate flex-1 text-right ml-4 uppercase">{client.email}</span>
            </div>
          </div>
        ))}
        {clients.length === 0 && (
          <div className="md:col-span-3 py-24 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem] bg-white dark:bg-transparent shadow-sm">
             <AlertCircle size={48} className="mx-auto text-slate-200 dark:text-slate-800 mb-6" />
             <p className="text-slate-400 dark:text-slate-500 uppercase font-black text-xs tracking-[0.2em]">Base de parceiros Nexos vazia</p>
          </div>
        )}
      </div>
    </div>
  );
};
