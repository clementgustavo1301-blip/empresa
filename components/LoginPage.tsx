
import React, { useState, useEffect } from 'react';
import { Lock, Mail, ChevronRight, Loader2, Fingerprint, ShieldCheck, Sun, Moon } from 'lucide-react';
import { authenticatePasskey } from '../lib/security';

interface LoginPageProps {
  onLogin: (email: string, passwordAttempt: string) => Promise<boolean>;
  onPasskeyLogin: () => Promise<boolean>;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onPasskeyLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPasskeyLoading, setIsPasskeyLoading] = useState(false);
  const [error, setError] = useState('');
  const [isHashing, setIsHashing] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 100);
    const t2 = setTimeout(() => setStep(2), 500);
    const t3 = setTimeout(() => setStep(3), 1000);
    
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setIsHashing(true);
    setError('');

    try {
      const success = await onLogin(email, password);
      if (!success) {
        setError('Acesso negado. Credenciais inválidas.');
        setIsLoading(false);
      }
    } catch (err) {
      setError('Erro de autenticação no servidor.');
      setIsLoading(false);
    } finally {
      setIsHashing(false);
    }
  };

  const handlePasskey = async () => {
    setIsPasskeyLoading(true);
    setError('');
    try {
      const success = await onPasskeyLogin();
      if (!success) {
        setError('Nenhuma Passkey detectada para esta conta.');
      }
    } catch (err) {
      setError('Falha na autenticação biométrica.');
    } finally {
      setIsPasskeyLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] flex items-center justify-center p-6 relative overflow-hidden font-sans transition-colors duration-500">
      {/* Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-blue-600/5 dark:bg-blue-600/5 blur-[120px] rounded-full animate-bg-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-indigo-600/5 dark:bg-indigo-900/5 blur-[120px] rounded-full animate-bg-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex flex-col items-center mb-12">
          <div className={`${step >= 1 ? 'animate-logo-entrance opacity-100' : 'opacity-0'} mb-8 transition-opacity duration-700`}>
            {/* Nova Logo NS Complexa */}
            <div className="w-32 h-32 logo-complex-bg rounded-[3rem] shadow-2xl shadow-blue-600/40 flex items-center justify-center border border-white/20 animate-logo-float relative group overflow-hidden">
               <span className="logo-ns-text text-6xl font-black italic text-white select-none absolute -translate-x-3 -translate-y-2 group-hover:-translate-y-3 transition-transform duration-700">N</span>
               <span className="logo-ns-text text-6xl font-black italic text-blue-400 select-none absolute translate-x-3 translate-y-2 opacity-90 group-hover:translate-y-3 group-hover:text-white transition-all duration-700">S</span>
               <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"></div>
               {/* Sutil brilho orbital */}
               <div className="absolute inset-0 rounded-[3rem] border border-blue-400/20 shadow-[inset_0_0_25px_rgba(59,130,246,0.3)]"></div>
            </div>
          </div>
          
          <div className="text-center">
            <h1 className={`${step >= 2 ? 'animate-text-reveal opacity-100' : 'opacity-0'} text-4xl font-black tracking-tighter text-slate-900 dark:text-white transition-opacity duration-700`}>
              Nexos <span className="text-blue-600 dark:text-blue-500">Soluções</span>
            </h1>
            <div className={`${step >= 2 ? 'animate-text-reveal opacity-100' : 'opacity-0'} flex items-center justify-center gap-2 mt-4 transition-opacity duration-700`} style={{ animationDelay: '0.2s' }}>
                <div className="h-[1px] w-8 bg-slate-800"></div>
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 dark:text-slate-500/80">
                  Intelligence Security Gate
                </p>
                <div className="h-[1px] w-8 bg-slate-800"></div>
            </div>
          </div>
        </div>

        <div className={`${step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} transition-all duration-1000 ease-out bg-white/80 dark:bg-slate-900/40 backdrop-blur-3xl border border-white dark:border-slate-800/60 p-8 lg:p-12 rounded-[3.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] relative`}>
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-[3px] bg-gradient-to-r from-transparent via-blue-600/40 to-transparent rounded-full"></div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1">Usuário Autorizado</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-all duration-300">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tech@nexos.com.br"
                  className="w-full bg-slate-100 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/80 rounded-2xl py-4.5 pl-14 pr-4 text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:border-blue-600/50 dark:focus:border-blue-500/50 transition-all placeholder:text-slate-400 font-bold"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1">Chave de Acesso</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-all duration-300">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-100 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/80 rounded-2xl py-4.5 pl-14 pr-4 text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:border-blue-600/50 dark:focus:border-blue-500/50 transition-all placeholder:text-slate-400 font-bold tracking-[0.3em]"
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 animate-shake">
                <p className="text-[10px] text-red-600 dark:text-red-400 font-black text-center uppercase tracking-widest">{error}</p>
              </div>
            )}

            <div className="space-y-4 pt-2">
              <button
                type="submit"
                disabled={isLoading || isPasskeyLoading}
                className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-600/20 dark:shadow-blue-900/40 flex items-center justify-center gap-4 group active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed uppercase text-[11px] tracking-[0.25em]"
              >
                {isLoading ? (
                  <div className="flex items-center gap-3">
                    <Loader2 className="animate-spin" size={20} />
                    <span>{isHashing ? 'Autenticando...' : 'Processando...'}</span>
                  </div>
                ) : (
                  <>
                    <span>Acessar Vault</span>
                    <ChevronRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePasskey}
                disabled={isLoading || isPasskeyLoading}
                className="w-full h-14 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500/50 text-slate-600 dark:text-slate-300 font-black rounded-2xl transition-all flex items-center justify-center gap-4 active:scale-[0.98] disabled:opacity-50 uppercase text-[10px] tracking-[0.2em] shadow-sm"
              >
                {isPasskeyLoading ? (
                  <Loader2 className="animate-spin text-blue-600" size={18} />
                ) : (
                  <>
                    <Fingerprint size={18} className="text-blue-600 dark:text-blue-500" />
                    <span>Biometria Ativa</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800/40 flex flex-col items-center gap-4">
            <div className="flex items-center gap-4 px-6 py-3 bg-slate-50 dark:bg-slate-950/30 rounded-full border border-slate-100 dark:border-slate-800/50 group cursor-default shadow-sm">
              <ShieldCheck size={18} className="text-emerald-500" />
              <span className="text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-[0.2em]">FIDO2 Encryption</span>
            </div>
          </div>
        </div>

        <div className={`${step >= 3 ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000 text-center mt-12`}>
          <p className="text-[11px] font-black uppercase tracking-[0.4em] text-shimmer dark:text-shimmer">
            &copy; {new Date().getFullYear()} Nexos Tecnologia da Informação
          </p>
        </div>
      </div>
    </div>
  );
};
