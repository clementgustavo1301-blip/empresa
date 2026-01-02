
import React, { useState } from 'react';
import { Image as ImageIcon, Wand2, Download, Instagram, Layers, Loader2, Sparkles, LayoutTemplate, AlertTriangle, Smartphone } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

export const MarketingStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16'>('1:1');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    try {
      // 1. Check for API Key selection (required for Gemini 3 Pro Image / Veo)
      if ((window as any).aistudio) {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        if (!hasKey) {
           await (window as any).aistudio.openSelectKey();
        }
      }

      // 2. Initialize client immediately before call to pick up selected key
      const ai = new GoogleGenAI({ apiKey: (process.env as any).API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [
            { text: prompt }
          ]
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio,
            imageSize: "1K"
          }
        }
      });

      let foundImage = false;
      if (response.candidates?.[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              const base64EncodeString = part.inlineData.data;
              const imageUrl = `data:image/png;base64,${base64EncodeString}`;
              setGeneratedImage(imageUrl);
              foundImage = true;
              break;
            }
          }
      }
      
      if (!foundImage) {
        throw new Error("O modelo não retornou uma imagem válida. Tente refinar o prompt.");
      }

    } catch (err: any) {
      console.error("Image Gen Error:", err);
      
      // Handle "Requested entity was not found" -> usually means invalid/missing key project association
      if (err.message && err.message.includes("Requested entity was not found")) {
        setError("Chave de API inválida ou sem permissão de faturamento. Reabrindo seleção...");
        if ((window as any).aistudio) {
             await (window as any).aistudio.openSelectKey();
        }
      } else {
        setError(`Erro na geração: ${err.message || 'Falha desconhecida'}`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `nexos-marketing-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
     <div className="flex flex-col gap-6 lg:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div>
        <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-3">
          <ImageIcon className="text-blue-600 dark:text-blue-500" /> Marketing <span className="text-blue-600 dark:text-blue-500">Studio</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-widest mt-2">Criação de assets visuais com Gemini 3 Pro Image.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
         {/* Controls */}
         <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 shadow-sm h-fit">
            <div className="space-y-6">
                <div>
                    <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 mb-2 block">Prompt Criativo</label>
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Ex: Um robô futurista segurando um skate vermelho, estilo cyberpunk, 4k..."
                        rows={6}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-sm font-medium text-slate-900 dark:text-slate-200 focus:outline-none focus:border-blue-500/50 transition-all resize-none shadow-inner"
                    />
                </div>

                <div>
                     <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 mb-2 block">Formato</label>
                     <div className="grid grid-cols-3 gap-2">
                        <AspectRatioBtn ratio="1:1" current={aspectRatio} onClick={() => setAspectRatio('1:1')} icon={<Instagram size={14} />} />
                        <AspectRatioBtn ratio="9:16" current={aspectRatio} onClick={() => setAspectRatio('9:16')} icon={<Smartphone size={14} />} />
                        <AspectRatioBtn ratio="16:9" current={aspectRatio} onClick={() => setAspectRatio('16:9')} icon={<LayoutTemplate size={14} />} />
                     </div>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl flex items-start gap-3">
                        <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={16} />
                        <p className="text-[10px] text-red-600 dark:text-red-400 font-bold uppercase leading-tight">{error}</p>
                    </div>
                )}

                <button 
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt.trim()}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
                >
                    {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Wand2 size={18} />}
                    {isGenerating ? 'Gerando Asset...' : 'Gerar Imagem'}
                </button>
                
                <p className="text-[9px] text-center text-slate-400 uppercase font-bold tracking-widest opacity-60">Requer Chave de API com Billing</p>
            </div>
         </div>

         {/* Preview Area */}
         <div className="lg:col-span-2 bg-slate-100 dark:bg-slate-950 rounded-[2rem] border border-slate-200 dark:border-slate-800 flex items-center justify-center relative overflow-hidden min-h-[400px] lg:min-h-[600px] group transition-all">
            {generatedImage ? (
                <>
                    <img src={generatedImage} alt="Generated Asset" className="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-lg animate-in zoom-in-95 duration-500" />
                    <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={handleDownload} className="p-3 bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-xl text-white hover:bg-slate-900/70 transition-all shadow-lg">
                            <Download size={20} />
                         </button>
                    </div>
                </>
            ) : (
                <div className="text-center p-8">
                     <div className="w-20 h-20 bg-slate-200 dark:bg-slate-900 rounded-3xl flex items-center justify-center mx-auto mb-6">
                        {isGenerating ? <Sparkles className="animate-pulse text-blue-500" size={32} /> : <Layers className="text-slate-400 dark:text-slate-700" size={32} />}
                     </div>
                     <h3 className="text-slate-400 dark:text-slate-600 font-black uppercase tracking-widest text-sm">
                        {isGenerating ? 'A IA está desenhando...' : 'Preview do Asset'}
                     </h3>
                </div>
            )}
            
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
         </div>
      </div>
     </div>
  );
};

const AspectRatioBtn: React.FC<{ ratio: string, current: string, onClick: () => void, icon: React.ReactNode }> = ({ ratio, current, onClick, icon }) => (
    <button 
        onClick={onClick}
        className={`flex flex-col items-center justify-center gap-2 p-3 rounded-xl border transition-all ${current === ratio ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-900/20 scale-105' : 'bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-800 hover:border-blue-500/50'}`}
    >
        {icon}
        <span className="text-[9px] font-black uppercase tracking-widest">{ratio}</span>
    </button>
);
