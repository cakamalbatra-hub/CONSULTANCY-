import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { generateResponse } from '../services/geminiService';
import { cn } from '../lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const PuckAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Welcome to Kamal Batra & Associates. I am Puck. How may I assist your financial journey today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const response = await generateResponse(userMessage);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[350px] md:w-[400px] h-[500px] glass-panel ledger-border flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="bg-primary-dark p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-accent-gold flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary-dark" />
                </div>
                <div>
                  <h3 className="text-bg-cream text-sm font-bold uppercase tracking-widest">Puck</h3>
                  <p className="text-[10px] text-accent-gold font-medium">AI Financial Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-bg-cream/60 hover:text-bg-cream">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-bg-cream/50 custom-scrollbar"
            >
              {messages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "flex flex-col max-w-[85%]",
                    msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-3 text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-primary-dark text-bg-cream rounded-l-xl rounded-tr-xl" 
                      : "bg-white text-primary-dark ledger-border rounded-r-xl rounded-tl-xl"
                  )}>
                    {msg.content}
                  </div>
                  <span className="text-[9px] uppercase tracking-tighter opacity-40 mt-1 font-bold">
                    {msg.role === 'user' ? 'Client' : 'Puck'}
                  </span>
                </div>
              ))}
              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col mr-auto items-start max-w-[85%]"
                >
                  <div className="p-3 text-sm leading-relaxed bg-white text-primary-dark ledger-border rounded-r-xl rounded-tl-xl flex items-center space-x-3">
                    <div className="flex space-x-1.5 items-center">
                      <motion.div 
                        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                        className="w-1.5 h-1.5 bg-accent-gold rounded-full" 
                      />
                      <motion.div 
                        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", delay: 0.2 }}
                        className="w-1.5 h-1.5 bg-accent-gold rounded-full" 
                      />
                      <motion.div 
                        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", delay: 0.4 }}
                        className="w-1.5 h-1.5 bg-accent-gold rounded-full" 
                      />
                    </div>
                    <span className="text-xs font-medium italic text-primary-dark/70">Puck is typing...</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-tighter opacity-40 mt-1 font-bold">
                    Puck
                  </span>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-primary-dark/5">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about GST, FDI, or Audit..."
                  className="w-full pl-4 pr-12 py-3 text-sm bg-bg-cream/50 border border-primary-dark/10 focus:outline-none focus:border-accent-gold transition-colors font-body"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="absolute right-2 p-2 text-primary-dark hover:text-accent-gold transition-colors disabled:opacity-30"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[9px] text-center mt-3 opacity-40 italic">
                Preliminary AI guidance. Consult a partner for final advice.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary-dark text-bg-cream rounded-full flex items-center justify-center shadow-2xl ledger-border group relative"
      >
        <div className="absolute inset-0 rounded-full border border-accent-gold/30 animate-ping group-hover:hidden" />
        {isOpen ? <X /> : <MessageSquare />}
      </motion.button>
    </div>
  );
};
