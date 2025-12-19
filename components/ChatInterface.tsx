
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, MessageRole, Product } from '../types';
import { Icons } from '../constants';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onVisualise: (prompt: string) => void;
  isSearching: boolean;
  isVisualizing: boolean;
  addToCart: (p: Product) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  messages, 
  onSendMessage, 
  onVisualise, 
  isSearching, 
  isVisualizing,
  addToCart
}) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSearching, isVisualizing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isSearching) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex-1 flex flex-col relative h-full max-h-screen">
      {/* Header */}
      <div className="p-4 border-b border-zinc-800 flex justify-between items-center glass sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 aura-gradient rounded-full flex items-center justify-center shadow-lg">
            <Icons.Bot />
          </div>
          <div>
            <h1 className="text-lg font-outfit font-extrabold tracking-tight">AuraCart <span className="aura-text">AI</span></h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Intelligent Concierge</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400">
            <Icons.Search />
          </button>
        </div>
      </div>

      {/* Message Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scroll-smooth">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 max-w-md mx-auto">
            <div className="w-20 h-20 aura-gradient rounded-3xl flex items-center justify-center shadow-2xl rotate-3">
              <Icons.Sparkles />
            </div>
            <div>
              <h2 className="text-2xl font-outfit font-bold mb-2">Welcome to AuraCart</h2>
              <p className="text-zinc-400">Your AI-driven personal shopper. Ask me to find anything, compare prices, or even visualize a style for you.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full">
              {['Minimalist Desk Setup', 'Summer Fashion 2024', 'Best Noise Cancelling Headphones', 'Boho Living Room Decor'].map(suggestion => (
                <button 
                  key={suggestion}
                  onClick={() => onSendMessage(`Find me some ${suggestion}`)}
                  className="p-3 text-xs glass border border-zinc-800 rounded-xl hover:border-zinc-500 transition-all text-left"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === MessageRole.USER ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] md:max-w-[70%] flex gap-4 ${m.role === MessageRole.USER ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${m.role === MessageRole.USER ? 'bg-zinc-800' : 'aura-gradient shadow-lg'}`}>
                {m.role === MessageRole.USER ? <Icons.User /> : <Icons.Bot />}
              </div>
              <div className="space-y-4">
                <div className={`p-4 rounded-2xl ${m.role === MessageRole.USER ? 'bg-indigo-600 text-white' : 'glass border border-zinc-800'}`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
                  
                  {m.groundingSources && m.groundingSources.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-zinc-700/50">
                      <p className="text-[10px] text-zinc-400 uppercase font-bold mb-2">Sources</p>
                      <div className="flex flex-wrap gap-2">
                        {m.groundingSources.map((source, idx) => (
                          <a 
                            key={idx} 
                            href={source.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[10px] px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded-md flex items-center gap-1 transition-colors"
                          >
                            {source.title.slice(0, 20)}... <Icons.ExternalLink />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {m.visualizations && m.visualizations.map((v, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden glass border border-zinc-800">
                    <img src={v} alt="AuraCart Visualization" className="w-full aspect-square object-cover" />
                    <div className="p-3 bg-zinc-900/50 flex items-center justify-between">
                      <span className="text-[10px] text-zinc-500 uppercase font-bold">AI Generated Visualization</span>
                    </div>
                  </div>
                ))}

                {m.products && m.products.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {m.products.map((p) => (
                      <div key={p.id} className="glass border border-zinc-800 rounded-2xl p-4 flex flex-col hover:border-zinc-500 transition-all group">
                        <div className="relative aspect-square mb-4 rounded-xl overflow-hidden bg-zinc-900">
                           <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        </div>
                        <h4 className="font-bold text-sm mb-1 line-clamp-2">{p.name}</h4>
                        <p className="text-zinc-400 text-xs mb-3 flex-1 line-clamp-2">{p.description}</p>
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800">
                          <span className="font-outfit font-bold text-indigo-400">{p.price}</span>
                          <div className="flex gap-2">
                            {p.url && (
                              <a href={p.url} target="_blank" rel="noopener noreferrer" className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors">
                                <Icons.ExternalLink />
                              </a>
                            )}
                            <button onClick={() => addToCart(p)} className="p-2 aura-gradient rounded-lg hover:shadow-lg transition-all">
                              <Icons.Plus />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {(isSearching || isVisualizing) && (
          <div className="flex justify-start">
            <div className="flex gap-4">
               <div className="w-8 h-8 aura-gradient rounded-lg flex items-center justify-center animate-pulse">
                <Icons.Bot />
              </div>
              <div className="p-4 glass border border-zinc-800 rounded-2xl flex items-center gap-3">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
                <span className="text-xs text-zinc-400 font-medium">
                  {isVisualizing ? 'Generating visualization...' : 'Scanning the web for products...'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="p-4 md:p-6 glass border-t border-zinc-800 sticky bottom-0 z-20">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex gap-3 relative">
          <div className="flex-1 relative group">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search products, styles, or ask to visualize..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-zinc-600"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
               <button 
                  type="button"
                  onClick={() => input.trim() && onVisualise(input)}
                  title="Visualize this idea"
                  className="p-1.5 text-zinc-500 hover:text-indigo-400 transition-colors"
                >
                  <Icons.Sparkles />
                </button>
            </div>
          </div>
          <button 
            type="submit"
            disabled={!input.trim() || isSearching}
            className="aura-gradient p-4 rounded-2xl hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all disabled:opacity-50 disabled:grayscale"
          >
            <Icons.Send />
          </button>
        </form>
        <p className="text-[10px] text-center mt-3 text-zinc-500 font-medium uppercase tracking-widest">AuraCart AI can help with comparisons, fashion advice, and direct search.</p>
      </div>
    </div>
  );
};
