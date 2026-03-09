import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Send, 
  Target, 
  PenTool, 
  Megaphone, 
  Share2, 
  Video, 
  Mail, 
  Filter,
  ChevronRight,
  Sparkles,
  Loader2,
  Copy,
  Check,
  Menu,
  X,
  Zap,
  Layers,
  Cpu,
  Globe,
  Key,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Category, Task, TASKS } from './types';
import { generateMarketingContent } from './services/geminiService';

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  'PRODUCT RESEARCH': <Search className="w-4 h-4" />,
  'MARKETING STRATEGY': <Target className="w-4 h-4" />,
  'COPYWRITING': <PenTool className="w-4 h-4" />,
  'ADS': <Megaphone className="w-4 h-4" />,
  'CONTENT': <Share2 className="w-4 h-4" />,
  'VIDEO': <Video className="w-4 h-4" />,
  'EMAIL': <Mail className="w-4 h-4" />,
  'FUNNEL': <Filter className="w-4 h-4" />,
};

export default function App() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasUserKey, setHasUserKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasUserKey(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleOpenKeySelector = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasUserKey(true);
    }
  };

  const handleGenerate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    setOutput(null);
    try {
      const result = await generateMarketingContent(input, selectedTask || undefined);
      setOutput(result);
    } catch (error: any) {
      console.error(error);
      const errorMessage = error?.message || "";
      
      if (errorMessage.includes("Requested entity was not found")) {
        setHasUserKey(false);
        setOutput("### API Key Required\nPlease select a valid API key from the settings menu to continue.");
      } else if (errorMessage.includes("429") || errorMessage.toLowerCase().includes("quota")) {
        setOutput("### Quota Exceeded\nYour current API key has reached its limit. Please click **'Change API Key'** in the sidebar to switch to another key.");
      } else {
        setOutput("### Error\nFailed to generate content. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (output) {
      navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const filteredTasks = TASKS.filter(task => 
    task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = Array.from(new Set(TASKS.map(t => t.category)));

  return (
    <div className="flex h-screen overflow-hidden bg-[#0A0A0B] text-zinc-100 selection:bg-indigo-500/30">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="w-80 glass-dark flex flex-col h-full z-30 relative"
          >
            <div className="p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-extrabold tracking-tight text-white">MarketGenius</h1>
                  <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em]">AI Strategist</p>
                </div>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Find a strategy..."
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-8 space-y-8 scrollbar-hide">
              {categories.map(category => {
                const categoryTasks = filteredTasks.filter(t => t.category === category);
                if (categoryTasks.length === 0) return null;

                return (
                  <div key={category}>
                    <h2 className="px-4 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/50" />
                      {category}
                    </h2>
                    <div className="space-y-1">
                      {categoryTasks.map(task => (
                        <button
                          key={task.id}
                          onClick={() => setSelectedTask(task)}
                          className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all flex items-center justify-between group ${
                            selectedTask?.id === task.id 
                              ? 'bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/20' 
                              : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className={`transition-colors ${selectedTask?.id === task.id ? 'text-white' : 'text-zinc-500 group-hover:text-indigo-400'}`}>
                              {CATEGORY_ICONS[category]}
                            </span>
                            {task.name}
                          </span>
                          <ChevronRight className={`w-3.5 h-3.5 transition-all ${selectedTask?.id === task.id ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-6 border-t border-white/5 space-y-3">
              <button 
                onClick={() => setSelectedTask(null)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  !selectedTask 
                    ? 'bg-white/10 text-white border border-white/10' 
                    : 'text-zinc-500 hover:text-zinc-100 hover:bg-white/5'
                }`}
              >
                <Cpu className="w-4 h-4" />
                Auto-Detect Task
              </button>

              <button 
                onClick={handleOpenKeySelector}
                className={`w-full px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 border group/key ${
                  hasUserKey 
                    ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hover:bg-indigo-500/20' 
                    : 'bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Key className={`w-4 h-4 ${hasUserKey ? 'text-indigo-400' : 'text-zinc-500'}`} />
                <div className="flex flex-col items-start leading-tight">
                  <span>{hasUserKey ? 'Change API Key' : 'Set API Key'}</span>
                  {hasUserKey && <span className="text-[9px] font-medium opacity-60">Switch if quota is full</span>}
                </div>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-8 shrink-0 border-b border-white/5 bg-black/20 backdrop-blur-md">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2.5 hover:bg-white/5 rounded-xl text-zinc-400 hover:text-white transition-all border border-transparent hover:border-white/10"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Active Strategy</span>
              <span className="text-sm font-bold text-white flex items-center gap-2">
                {selectedTask ? (
                  <>
                    <span className="text-zinc-500">{selectedTask.category}</span>
                    <ChevronRight className="w-3 h-3 text-zinc-700" />
                    <span>{selectedTask.name}</span>
                  </>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    Autonomous Mode
                  </span>
                )}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {output && (
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
            <div className="h-8 w-[1px] bg-white/5 mx-2" />
            <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">AI Online</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 scroll-smooth">
          <div className="max-w-4xl mx-auto space-y-12">
            {!output && !isLoading && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-24 relative"
              >
                <div className="relative inline-block mb-10">
                  <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full" />
                  <div className="relative w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-indigo-500/40 rotate-3">
                    <Globe className="w-12 h-12 text-white" />
                  </div>
                </div>
                <h2 className="text-5xl font-black text-white mb-6 tracking-tight leading-tight">
                  Elevate your <span className="text-gradient">Marketing</span>
                </h2>
                <p className="text-zinc-400 text-lg max-w-xl mx-auto font-medium leading-relaxed">
                  The world's most powerful AI strategist is ready. Describe your vision and watch the magic happen.
                </p>
                
                <div className="grid grid-cols-3 gap-4 mt-16 max-w-2xl mx-auto">
                  {[
                    { icon: <Layers className="w-5 h-5" />, label: "Strategy" },
                    { icon: <PenTool className="w-5 h-5" />, label: "Copy" },
                    { icon: <Megaphone className="w-5 h-5" />, label: "Growth" }
                  ].map((item, i) => (
                    <div key={i} className="p-6 glass rounded-2xl border-white/5 hover:border-white/10 transition-all group">
                      <div className="text-indigo-400 mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                      <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{item.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center py-32 space-y-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full animate-pulse" />
                  <Loader2 className="w-16 h-16 text-indigo-500 animate-spin relative" />
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-white mb-2">Architecting Strategy</p>
                  <p className="text-zinc-500 font-medium animate-pulse">Analyzing market psychology & trends...</p>
                </div>
              </div>
            )}

            {output && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-[2.5rem] p-10 md:p-16 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] rounded-full -mr-32 -mt-32" />
                <div className="markdown-body relative z-10">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-8 relative">
          <div className="max-w-4xl mx-auto">
            <form 
              onSubmit={handleGenerate}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[2rem] blur opacity-20 group-focus-within:opacity-40 transition-opacity" />
              <div className="relative">
                <textarea
                  rows={3}
                  placeholder={selectedTask ? `Tell me about your product for ${selectedTask.name}...` : "What are we promoting today? (e.g. 'A luxury sustainable fashion brand for Gen Z')"}
                  className="w-full p-6 pr-20 bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-[1.8rem] focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none text-white placeholder:text-zinc-600 text-lg font-medium leading-relaxed"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleGenerate();
                    }
                  }}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-4 bottom-4 p-4 bg-indigo-500 text-white rounded-2xl hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl shadow-indigo-500/20 group/btn"
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />}
                </button>
              </div>
            </form>
            <div className="mt-6 flex items-center justify-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-indigo-500" />
                <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">High Precision</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-purple-500" />
                <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Market Optimized</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-pink-500" />
                <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Conversion Focused</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}



