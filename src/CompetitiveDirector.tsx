import { useState } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const API_KEY = "sk-default-yPAdYwmBufh1nRN56XNz3YozxLGM3x4m";       // Replace with your Lyzr API Key
const AGENT_ID = "6a8953deb7d7d1846f504569";   // Replace with your Manager Agent ID

export default function CompetitiveDirectorUI() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your Competitive Strategy Director. Ask me to build a live battlecard against any product.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = textToSend || input;
    if (!messageContent.trim() || loading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: messageContent }]);
    setLoading(true);

    try {
      const response = await fetch("/api/lyzr/v3/inference/chat/", {
        method: "POST",
        headers: {
          "x-api-key": API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: "hackathon-user@taskflow.com",
          agent_id: AGENT_ID,
          session_id: "hackathon-demo-session-1",
          message: messageContent,
          system_prompt_variables: {},
          filter_variables: {},
          features: [{}]
        })
      });

      // Read response as text first to safely catch empty payloads or errors
      const responseText = await response.text();
      
      if (!responseText) {
        throw new Error(`Server returned an empty response (Status: ${response.status}).`);
      }

      let data;
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        throw new Error(`Invalid JSON response: ${responseText.slice(0, 100)}`);
      }

      const botReply = data.response || data.message || data.output || JSON.stringify(data);
      setMessages(prev => [...prev, { role: 'assistant', content: botReply }]);
    } catch (err: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Connection error: " + err.message }]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "Build a sales battlecard against Asana (asana.com)",
    "Build a sales battlecard against Monday.com (monday.com)",
    "Build a sales battlecard against ClickUp (clickup.com)"
  ];

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <header className="px-6 py-4 border-b border-slate-800/80 bg-slate-900/50 backdrop-blur-md flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <span className="text-xl">🥊</span>
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-white">TaskFlow Strategy Director</h1>
            <p className="text-xs text-slate-400">Autonomous Multi-Agent Intelligence</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Proxy Active
          </span>
        </div>
      </header>

      {/* Chat History Container */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 max-w-4xl mx-auto w-full">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-2xl rounded-2xl px-5 py-4 text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none shadow-indigo-600/20' 
                : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-bl-none shadow-black/40'
            }`}>
              <div className="whitespace-pre-wrap font-normal">{msg.content}</div>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-900/90 border border-slate-800 text-slate-400 rounded-2xl px-5 py-4 text-sm flex items-center gap-3 shadow-md">
              <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
              <span>Orchestrating Web Scout & Product Expert...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Suggestion Chips */}
      <div className="max-w-4xl mx-auto w-full px-4 mb-3 flex flex-wrap gap-2">
        {suggestions.map((sug, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(sug)}
            disabled={loading}
            className="text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 px-3 py-1.5 rounded-lg transition-all hover:border-indigo-500/50 disabled:opacity-50 shadow-sm"
          >
            ⚡ {sug.replace("Build a sales battlecard against ", "")}
          </button>
        ))}
      </div>

      {/* Footer Input Form */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-900/50 backdrop-blur-md">
        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="max-w-4xl mx-auto flex gap-3">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask for a competitor battlecard..." 
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner"
          />
          <button 
            type="submit" 
            disabled={loading || !input.trim()} 
            className="bg-indigo-600 hover:bg-indigo-500 px-6 py-3.5 rounded-xl font-medium text-sm text-white transition-all shadow-lg shadow-indigo-600/20 disabled:opacity-50 disabled:hover:bg-indigo-600 flex items-center justify-center min-w-[100px]"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}