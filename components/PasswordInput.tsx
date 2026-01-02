
import React, { useState } from 'react';
import { Eye, EyeOff, Copy, Check } from 'lucide-react';

interface PasswordInputProps {
  value: string;
  label?: string;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({ value, label }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleVisibility = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsVisible(!isVisible);
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
          {label}
        </label>
      )}
      <div className="relative flex items-center bg-slate-950 border border-slate-800 rounded-lg overflow-hidden transition-all focus-within:border-blue-500 group/input">
        <input
          type={isVisible ? 'text' : 'password'}
          value={value}
          readOnly
          className="bg-transparent border-none text-slate-300 text-xs px-3 py-2 w-full focus:outline-none font-mono tracking-wider"
        />
        <div className="flex items-center px-2 gap-1 border-l border-slate-800 bg-slate-900/30">
          <button
            onClick={toggleVisibility}
            className="p-1.5 hover:text-blue-400 text-slate-500 transition-colors focus:outline-none"
            title={isVisible ? "Esconder senha" : "Ver senha"}
          >
            {isVisible ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
          <button
            onClick={handleCopy}
            className="p-1.5 hover:text-emerald-400 text-slate-500 transition-colors focus:outline-none"
            title="Copiar para área de transferência"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
};
