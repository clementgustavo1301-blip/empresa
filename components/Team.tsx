
import React from 'react';
import { Mail, Github, Linkedin, MoreHorizontal, Circle } from 'lucide-react';

export const Team: React.FC = () => {
  const members = [
    { name: "João Pedro", role: "Senior Backend", status: "Online", stack: ["Node.js", "PostgreSQL", "AWS"], avatar: "JP", color: "bg-blue-600" },
    { name: "Maria Luísa", role: "UX/UI Designer", status: "Busy", stack: ["Figma", "React", "Tailwind"], avatar: "ML", color: "bg-purple-600" },
    { name: "Carlos Eduardo", role: "Mobile Developer", status: "Offline", stack: ["React Native", "Firebase"], avatar: "CE", color: "bg-slate-600" },
    { name: "Ana Beatriz", role: "Frontend Lead", status: "Online", stack: ["Next.js", "TypeScript", "Three.js"], avatar: "AB", color: "bg-emerald-600" },
  ];

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight leading-none">Equipe <span className="text-blue-600">Nexos</span></h2>
        <p className="text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-widest mt-2">Gestão de talentos e disponibilidade em tempo real.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {members.map((m, i) => (
          <div key={i} className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 hover:border-blue-500/40 transition-all group shadow-sm hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 blur-3xl rounded-full"></div>
            
            <div className="flex justify-between items-start mb-6">
              <div className="relative">
                <div className={`w-16 h-16 ${m.color} rounded-[1.5rem] flex items-center justify-center font-black text-white text-xl shadow-lg shadow-blue-900/10`}>
                  {m.avatar}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-white dark:border-[#020617] ${m.status === 'Online' ? 'bg-emerald-500' : m.status === 'Busy' ? 'bg-orange-500' : 'bg-slate-400'}`}></div>
              </div>
              <button className="text-slate-300 hover:text-slate-900 dark:hover:text-slate-200 p-2"><MoreHorizontal size={20} /></button>
            </div>

            <h3 className="text-slate-900 dark:text-slate-100 font-black text-lg tracking-tight mb-1">{m.name}</h3>
            <p className="text-[10px] text-blue-600 dark:text-blue-500 font-black uppercase tracking-widest mb-6">{m.role}</p>

            <div className="flex flex-wrap gap-1.5 mb-10">
              {m.stack.map(s => (
                <span key={s} className="text-[9px] px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest border border-slate-200 dark:border-slate-700">{s}</span>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div className="flex gap-3">
                <button className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all"><Mail size={18} /></button>
                <button className="text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-all"><Github size={18} /></button>
                <button className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-600 transition-all"><Linkedin size={18} /></button>
              </div>
              <span className={`text-[9px] font-black uppercase tracking-widest ${m.status === 'Online' ? 'text-emerald-600' : 'text-slate-400'}`}>{m.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
