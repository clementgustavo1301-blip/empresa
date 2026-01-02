
import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Sun, Moon, Bell, Shield, Cloud, Smartphone, Monitor, Smartphone as Phone, Fingerprint, Plus, Trash2, Clock, CheckCircle2 } from 'lucide-react';
import { requestNotificationPermission } from '../lib/notifications';
import { registerPasskey } from '../lib/security';
import { Passkey } from '../types';

interface SettingsProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  onNotify: (message: string) => void;
  passkeys: Passkey[];
  onAddPasskey: (pk: Passkey) => void;
  onRemovePasskey: (id: string) => void;
}

export const Settings: React.FC<SettingsProps> = ({ 
  theme, 
  onThemeChange, 
  onNotify, 
  passkeys, 
  onAddPasskey, 
  onRemovePasskey 
}) => {
  const [permissionStatus, setPermissionStatus] = useState<string>(
    'Notification' in window ? Notification.permission : 'unsupported'
  );
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRequestPermission = async () => {
    const res = await requestNotificationPermission();
    setPermissionStatus(res);
    if (res === 'granted') {
      onNotify("Notificações no dispositivo ativadas!");
    }
  };

  const handleRegisterPasskey = async () => {
    setIsRegistering(true);
    try {
      const result = await registerPasskey("Nexos Tech");
      if (result) {
        const newPk: Passkey = {
          id: result.id,
          name: result.name,
          createdAt: new Date().toISOString()
        };
        onAddPasskey(newPk);
        onNotify("Chave de segurança registrada!");
      }
    } catch (e) {
      onNotify("Erro ao registrar biometria.");
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div>
        <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-3">
          <SettingsIcon className="text-blue-600 dark:text-blue-500" /> Ajustes <span className="text-blue-600 dark:text-blue-500">Nexos</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-widest mt-2">Personalização da experiência operacional e criptografia.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Aparência */}
          <section className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
            <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-3">
              <Monitor size={16} className="text-blue-600" /> Interface e Visual
            </h3>
            
            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-black text-slate-900 dark:text-slate-200 uppercase tracking-tight">Esquema de Cores</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-500 mt-1 uppercase font-bold tracking-tight">Escolha o ambiente de produtividade.</p>
                </div>
                
                <div className="flex bg-slate-50 dark:bg-slate-950 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner">
                  <button 
                    onClick={() => onThemeChange('light')}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all tracking-widest ${theme === 'light' ? 'bg-white text-blue-600 shadow-md border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <Sun size={14} /> Claro
                  </button>
                  <button 
                    onClick={() => onThemeChange('dark')}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all tracking-widest ${theme === 'dark' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:text-slate-300'}`}
                  >
                    <Moon size={14} /> Escuro
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Biometria / Passkeys */}
          <section className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-3">
                <Fingerprint size={16} className="text-blue-600" /> Biometria Ativa
              </h3>
              <button 
                onClick={handleRegisterPasskey}
                disabled={isRegistering}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all flex items-center gap-2 shadow-lg shadow-blue-900/20"
              >
                {isRegistering ? <Plus className="animate-spin" size={14} /> : <Plus size={14} />} Nova Passkey
              </button>
            </div>
            
            <div className="space-y-3">
              {passkeys.length > 0 ? (
                passkeys.map(pk => (
                  <div key={pk.id} className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-[1.5rem] group transition-all hover:border-blue-500/30">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-600/5 dark:bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 border border-blue-600/10">
                        <Fingerprint size={24} />
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-900 dark:text-slate-200 uppercase tracking-tight">{pk.name}</p>
                        <p className="text-[9px] text-slate-400 uppercase tracking-widest flex items-center gap-2 mt-1 font-bold">
                          <CheckCircle2 size={10} className="text-emerald-500" /> Validada em {new Date(pk.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => onRemovePasskey(pk.id)}
                      className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[1.5rem]">
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em]">Cofre Biométrico Vazio</p>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          {/* Notificações */}
          <section className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 shadow-sm">
            <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-3">
              <Bell size={16} className="text-blue-600" /> Central de Alertas
            </h3>
            
            <div className="space-y-8">
              <div className="p-6 bg-blue-600/5 dark:bg-blue-600/5 rounded-3xl border border-blue-600/10 dark:border-blue-600/20">
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <p className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-tight">Notificações Nativa</p>
                    <p className="text-[9px] text-slate-500 dark:text-slate-500 mt-1 uppercase font-bold leading-relaxed max-w-[220px]">
                      Alertas de sistema integrados ao seu smartphone ou desktop.
                    </p>
                  </div>
                  <button 
                    onClick={handleRequestPermission}
                    disabled={permissionStatus === 'granted'}
                    className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all tracking-widest ${permissionStatus === 'granted' ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-900/20'}`}
                  >
                    {permissionStatus === 'granted' ? 'Ativo' : 'Ativar'}
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <ToggleItem 
                  label="Status de Projetos" 
                  description="Avisar sobre movimentações no pipeline." 
                  defaultChecked 
                />
                <ToggleItem 
                  label="Logs de Segurança" 
                  description="Auditoria de visualização de chaves secretas." 
                  defaultChecked 
                />
              </div>
            </div>
          </section>

          {/* Segurança */}
          <section className="bg-slate-900 border border-slate-800 rounded-[2rem] p-8 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-full h-full bg-blue-600/[0.03] pointer-events-none"></div>
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-3">
              <Shield size={16} className="text-blue-500" /> Blindagem de Dados
            </h3>
            
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-5 bg-slate-950/60 border border-slate-800 rounded-2xl hover:border-blue-500/40 transition-all text-left group/btn">
                <div>
                  <p className="text-xs font-black text-slate-200 uppercase tracking-tight group-hover/btn:text-blue-400 transition-colors">Master Password Reset</p>
                  <p className="text-[9px] text-slate-500 mt-1 uppercase font-bold tracking-widest">Argon2id + Salted Hashing</p>
                </div>
                <Shield className="text-slate-700 group-hover/btn:text-blue-600 transition-colors" size={20} />
              </button>
              
              <div className="p-5 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex items-center gap-5">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                  <Cloud size={24} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Nuvem Sincronizada</h4>
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Database distribuída via Supabase</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const ToggleItem: React.FC<{ label: string, description: string, defaultChecked?: boolean }> = ({ label, description, defaultChecked }) => (
  <div className="flex items-center justify-between group">
    <div>
      <p className="text-xs font-black text-slate-900 dark:text-slate-200 uppercase tracking-tight">{label}</p>
      <p className="text-[9px] text-slate-500 dark:text-slate-500 mt-0.5 uppercase font-bold tracking-tight">{description}</p>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
      <div className="w-11 h-6 bg-slate-200 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-slate-300 dark:after:border-slate-600 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600 shadow-inner"></div>
    </label>
  </div>
);
