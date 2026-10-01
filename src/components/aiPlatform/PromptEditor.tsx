import { useState } from 'react';
import type { AIPrompt, AIPromptVersion } from '../../types/aiPlatform';
import { Save, Play, History, Code, CheckCircle, FileText, XCircle, RotateCcw } from 'lucide-react';

interface PromptEditorProps {
  prompts: AIPrompt[];
}

export default function PromptEditor({ prompts: initialPrompts }: PromptEditorProps) {
  const [prompts, setPrompts] = useState<AIPrompt[]>(initialPrompts);
  const [activePromptId, setActivePromptId] = useState<string>(prompts[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'editor' | 'history' | 'test'>('editor');
  
  // State for the editor content to track drafts
  const [editorContent, setEditorContent] = useState<string>('');
  
  // State for testing variables
  const [testVariables, setTestVariables] = useState<Record<string, string>>({});
  const [testResult, setTestResult] = useState<string | null>(null);

  const activePrompt = prompts.find(p => p.id === activePromptId);
  const activeVersion = activePrompt?.versions.find(v => v.id === activePrompt?.activeVersionId) || activePrompt?.versions[0];
  
  // Handle switching prompts
  const handleSelectPrompt = (prompt: AIPrompt) => {
    setActivePromptId(prompt.id);
    const activeVer = prompt.versions.find(v => v.id === prompt.activeVersionId) || prompt.versions[0];
    setEditorContent(activeVer?.content || '');
    setTestVariables({});
    setTestResult(null);
    setActiveTab('editor');
  };

  // Initialize editor content when component mounts
  if (activePrompt && !editorContent) {
    setEditorContent(activeVersion?.content || '');
  }

  if (!activePrompt) return null;

  const handleRunTest = () => {
    let compiled = editorContent;
    activePrompt.variables.forEach(variable => {
      compiled = compiled.replace(new RegExp(`{{${variable}}}`, 'g'), testVariables[variable] || `[Missing: ${variable}]`);
    });
    setTestResult(compiled);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'Draft': return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
      case 'Pending Approval': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Archived': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Rejected': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar: Prompt Library */}
      <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden flex flex-col h-[700px]">
        <div className="p-4 border-b border-white/10 bg-black/20">
          <h3 className="font-bold text-white text-sm">Prompt Library</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-2 custom-scrollbar space-y-1">
          {prompts.map(prompt => {
            const isActive = prompt.id === activePromptId;
            const currentVer = prompt.versions.find(v => v.id === prompt.activeVersionId);
            
            return (
              <div 
                key={prompt.id} 
                onClick={() => handleSelectPrompt(prompt)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${isActive ? 'bg-[#3b82f6]/10 border border-[#3b82f6]/30' : 'hover:bg-white/5 border border-transparent'}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h4 className={`font-bold text-sm leading-tight ${isActive ? 'text-[#3b82f6]' : 'text-gray-300'}`}>{prompt.name}</h4>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${getStatusColor(currentVer?.status || 'Draft')}`}>
                    {currentVer?.version || 'v0.0'}
                  </span>
                  {prompt.versions.some(v => v.status === 'Pending Approval') && (
                     <span className="text-[9px] font-bold text-yellow-400 bg-yellow-400/10 px-1.5 py-0.5 rounded border border-yellow-400/20">Review</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Workspace */}
      <div className="lg:col-span-3 bg-[#111] border border-white/10 rounded-xl flex flex-col h-[700px]">
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-black/20">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <Code size={20} className="text-orange-400" /> {activePrompt.name}
              </h2>
              <p className="text-sm text-gray-400 mt-1 max-w-2xl">{activePrompt.description}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
               <span className={`text-xs font-bold px-2 py-1 rounded border uppercase tracking-wider ${getStatusColor(activeVersion?.status || 'Draft')}`}>
                 {activeVersion?.status || 'Draft'} • {activeVersion?.version}
               </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Required Variables:</span>
            {activePrompt.variables.map(v => (
              <span key={v} className="text-[10px] bg-purple-500/10 border border-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-mono font-bold">
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-white/10 px-4">
          <button 
            onClick={() => setActiveTab('editor')}
            className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'editor' ? 'border-[#3b82f6] text-[#3b82f6]' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            <div className="flex items-center gap-2"><Code size={16} /> Editor</div>
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'history' ? 'border-[#3b82f6] text-[#3b82f6]' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            <div className="flex items-center gap-2"><History size={16} /> Version History</div>
          </button>
          <button 
            onClick={() => setActiveTab('test')}
            className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'test' ? 'border-[#3b82f6] text-[#3b82f6]' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            <div className="flex items-center gap-2"><Play size={16} /> Test & Preview</div>
          </button>
        </div>
        
        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative">
          
          {/* TAB: EDITOR */}
          {activeTab === 'editor' && (
            <div className="h-full flex flex-col">
              <div className="p-4 flex justify-between bg-black/40 border-b border-white/5">
                <div className="text-xs text-gray-400 font-bold uppercase tracking-wider flex items-center gap-2">
                  Editing: <span className="text-white">{activeVersion?.version}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-xs font-bold text-white transition-colors">
                    Save as Draft
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/50 rounded text-xs font-bold text-yellow-400 transition-colors">
                    <CheckCircle size={14} /> Submit for Approval
                  </button>
                </div>
              </div>
              <textarea 
                className="flex-1 w-full bg-[#0a0a0a] p-6 text-sm text-gray-300 font-mono focus:outline-none resize-none custom-scrollbar leading-relaxed"
                value={editorContent}
                onChange={(e) => setEditorContent(e.target.value)}
                spellCheck={false}
              />
            </div>
          )}

          {/* TAB: HISTORY */}
          {activeTab === 'history' && (
            <div className="h-full overflow-y-auto p-6 custom-scrollbar bg-[#0a0a0a]">
              <div className="space-y-4">
                {activePrompt.versions.map((ver, idx) => (
                  <div key={ver.id} className="bg-[#111] border border-white/10 rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-black text-white">{ver.version}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${getStatusColor(ver.status)}`}>
                          {ver.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">Created by <span className="text-white font-bold">{ver.author}</span> on {new Date(ver.createdAt).toLocaleDateString()}</p>
                      {ver.changeNotes && <p className="text-sm text-gray-300 mt-2 bg-black/50 p-2 rounded border border-white/5">{ver.changeNotes}</p>}
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <button 
                        onClick={() => {
                          setEditorContent(ver.content);
                          setActiveTab('editor');
                        }}
                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded text-xs font-bold text-white transition-colors flex items-center justify-center gap-2"
                      >
                        <FileText size={14} /> View Code
                      </button>
                      
                      {ver.status === 'Pending Approval' && (
                        <div className="flex gap-2">
                          <button className="flex-1 px-3 py-1.5 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded text-xs font-bold transition-colors flex items-center justify-center gap-1">
                            <CheckCircle size={14} /> Approve
                          </button>
                          <button className="flex-1 px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded text-xs font-bold transition-colors flex items-center justify-center gap-1">
                            <XCircle size={14} /> Reject
                          </button>
                        </div>
                      )}
                      
                      {ver.status !== 'Active' && ver.status !== 'Pending Approval' && (
                         <button className="px-3 py-1.5 bg-[#3b82f6]/20 hover:bg-[#3b82f6]/30 text-[#3b82f6] rounded text-xs font-bold transition-colors flex items-center justify-center gap-2">
                           <RotateCcw size={14} /> Make Active
                         </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: TEST */}
          {activeTab === 'test' && (
            <div className="h-full flex">
              <div className="w-1/3 bg-[#111] border-r border-white/10 p-6 overflow-y-auto custom-scrollbar flex flex-col">
                <h3 className="font-bold text-white text-sm mb-4">Input Variables</h3>
                
                <div className="space-y-4 flex-1">
                  {activePrompt.variables.map(variable => (
                    <div key={variable}>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 font-mono">
                        {`{{${variable}}}`}
                      </label>
                      <textarea
                        className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#3b82f6] min-h-[100px] resize-y custom-scrollbar"
                        placeholder={`Enter mock value for ${variable}...`}
                        value={testVariables[variable] || ''}
                        onChange={(e) => setTestVariables({...testVariables, [variable]: e.target.value})}
                      />
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={handleRunTest}
                  className="mt-6 w-full py-3 bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg font-black text-white transition-colors flex justify-center items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  <Play size={18} fill="currentColor" /> Generate Preview
                </button>
              </div>
              
              <div className="w-2/3 bg-[#0a0a0a] p-6 overflow-y-auto custom-scrollbar flex flex-col">
                <h3 className="font-bold text-white text-sm mb-4">Compiled Prompt Preview</h3>
                {testResult ? (
                  <div className="bg-black/60 border border-white/10 rounded-xl p-6 flex-1 whitespace-pre-wrap text-sm font-mono text-gray-300 leading-relaxed">
                    {testResult}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
                    <Code size={48} className="mb-4 opacity-50" />
                    <p className="font-bold">Fill in variables and generate preview to see the compiled prompt.</p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
