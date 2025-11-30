import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Menu, Plus, Sparkles, ArrowUp, Lock, PanelLeftClose, PanelLeftOpen, MessageSquare, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Message, ChatSession } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import DiagnosisPanel from './DiagnosisPanel';

interface ChatInterfaceProps {
  initialMessage?: string;
}

const STORAGE_KEY = 'medifly_chat_sessions';

const ChatInterface: React.FC<ChatInterfaceProps> = ({ initialMessage }) => {
  // --- State ---
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Failed to load sessions", e);
      return [];
    }
  });

  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);

  // --- Derived State ---
  const currentSession = useMemo(() => 
    sessions.find(s => s.id === currentSessionId), 
    [sessions, currentSessionId]
  );

  const messages = currentSession?.messages || [];

  // --- Effects ---

  // Persist sessions to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle Initial Message (from Landing Page)
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    if (initialMessage) {
      createNewSession(initialMessage);
    } else if (sessions.length > 0) {
      // If no initial message but we have history, load the most recent one
      // Sort by createdAt descending
      const sorted = [...sessions].sort((a, b) => b.createdAt - a.createdAt);
      setCurrentSessionId(sorted[0].id);
    } else {
      // No history, no initial message -> Start new blank session
      createNewSession();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- Logic ---

  const createNewSession = async (startMessageText?: string) => {
    const newSessionId = Date.now().toString();
    const timestamp = Date.now();
    
    // Initial system/welcome message
    const welcomeMsg: Message = {
      id: 'init-1',
      role: 'model',
      text: "Hello, I'm Medifly. I'm your personal AI doctor. I can help answer medical questions, interpret symptoms, or guide you toward the right care."
    };

    const newSession: ChatSession = {
      id: newSessionId,
      title: startMessageText ? (startMessageText.slice(0, 30) + (startMessageText.length > 30 ? '...' : '')) : "New Consultation",
      createdAt: timestamp,
      messages: [welcomeMsg]
    };

    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSessionId);

    // If there was an initial message from props, send it immediately
    if (startMessageText) {
      await processUserMessage(startMessageText, newSessionId, [welcomeMsg]);
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim() || !currentSessionId) return;
    const text = input;
    setInput('');
    await processUserMessage(text, currentSessionId, messages);
  };

  const processUserMessage = async (text: string, sessionId: string, currentHistory: Message[]) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
    };

    // Optimistic update
    updateSessionMessages(sessionId, [...currentHistory, userMsg]);
    setIsLoading(true);

    try {
      // API Call
      const response = await sendMessageToGemini([...currentHistory, userMsg], text);
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        report: response.report
      };

      // Update session with AI response
      setSessions(prev => prev.map(s => {
        if (s.id === sessionId) {
           return { 
               ...s, 
               messages: [...s.messages, aiMsg],
               // Update title if it's "New Consultation" and this is the first real exchange
               title: s.title === "New Consultation" ? (text.slice(0, 30) + (text.length > 30 ? '...' : '')) : s.title
           };
        }
        return s;
      }));
    } catch (error) {
      console.error(error);
      // Optional: Add error message to chat
    } finally {
      setIsLoading(false);
    }
  };

  const updateSessionMessages = (sessionId: string, newMessages: Message[]) => {
    setSessions(prev => prev.map(s => s.id === sessionId ? { ...s, messages: newMessages } : s));
  };

  const deleteSession = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      setCurrentSessionId(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // --- Grouping Logic for Sidebar ---
  const groupedSessions = useMemo(() => {
    const today = new Date();
    today.setHours(0,0,0,0);
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const groups = {
      today: [] as ChatSession[],
      week: [] as ChatSession[],
      older: [] as ChatSession[]
    };

    sessions.forEach(s => {
      const date = new Date(s.createdAt);
      if (date >= today) {
        groups.today.push(s);
      } else if (date >= sevenDaysAgo) {
        groups.week.push(s);
      } else {
        groups.older.push(s);
      }
    });

    // Sort within groups
    groups.today.sort((a,b) => b.createdAt - a.createdAt);
    groups.week.sort((a,b) => b.createdAt - a.createdAt);
    groups.older.sort((a,b) => b.createdAt - a.createdAt);

    return groups;
  }, [sessions]);


  return (
    <div className="flex h-screen w-full bg-white text-stone-800 overflow-hidden font-sans">
      
      {/* Sidebar - Desktop & Mobile Drawer */}
      <aside 
        className={`
            fixed inset-y-0 left-0 z-30 w-[280px] bg-[#f9f8f6] border-r border-stone-200 flex flex-col transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            md:relative md:translate-x-0
            ${!isSidebarOpen && 'md:hidden'} 
        `}
      >
        <div className="p-4 pt-6">
          <div className="flex items-center justify-between mb-6">
             <button onClick={() => window.location.reload()} className="flex items-center gap-2 hover:bg-stone-200/50 rounded-lg py-1 px-2 transition-colors">
                <span className="text-lg font-serif font-semibold text-blue-600">medifly<span className="text-blue-400 text-xs align-top">+</span></span>
             </button>
             {/* Mobile Close Button */}
             <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-2 text-stone-500 hover:bg-stone-200 rounded-lg">
                 <PanelLeftClose className="w-5 h-5" />
             </button>
          </div>

          <button 
            onClick={() => {
                createNewSession();
                if (window.innerWidth < 768) setIsSidebarOpen(false);
            }}
            className="flex items-center gap-3 bg-white border border-stone-200 shadow-sm rounded-lg px-4 py-3 w-full text-sm font-medium text-stone-700 hover:bg-stone-50 hover:border-stone-300 transition-all group"
          >
            <Plus className="w-4 h-4 text-stone-400 group-hover:text-stone-600" />
            New Consultation
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
          
          {/* Today's History */}
          {groupedSessions.today.length > 0 && (
            <div>
              <div className="px-3 py-2 text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Today</div>
              <div className="space-y-1">
                {groupedSessions.today.map(session => (
                  <button 
                    key={session.id}
                    onClick={() => {
                        setCurrentSessionId(session.id);
                        if (window.innerWidth < 768) setIsSidebarOpen(false);
                    }}
                    className={`flex items-center justify-between gap-3 w-full px-3 py-2 text-sm rounded-lg text-left truncate transition-colors group
                        ${currentSessionId === session.id ? 'bg-stone-200 text-stone-900 font-medium' : 'text-stone-600 hover:bg-stone-200/50'}
                    `}
                  >
                    <span className="truncate">{session.title}</span>
                    <div 
                        onClick={(e) => deleteSession(e, session.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-stone-300 rounded text-stone-500 hover:text-red-500 transition-all"
                    >
                        <Trash2 className="w-3 h-3" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Past 7 Days */}
          {groupedSessions.week.length > 0 && (
            <div>
              <div className="px-3 py-2 text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Previous 7 Days</div>
              <div className="space-y-1">
                 {groupedSessions.week.map(session => (
                  <button 
                    key={session.id}
                    onClick={() => {
                        setCurrentSessionId(session.id);
                        if (window.innerWidth < 768) setIsSidebarOpen(false);
                    }}
                    className={`flex items-center justify-between gap-3 w-full px-3 py-2 text-sm rounded-lg text-left truncate transition-colors group
                        ${currentSessionId === session.id ? 'bg-stone-200 text-stone-900 font-medium' : 'text-stone-600 hover:bg-stone-200/50'}
                    `}
                  >
                    <span className="truncate">{session.title}</span>
                    <div 
                        onClick={(e) => deleteSession(e, session.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-stone-300 rounded text-stone-500 hover:text-red-500 transition-all"
                    >
                        <Trash2 className="w-3 h-3" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Older */}
          {groupedSessions.older.length > 0 && (
            <div>
              <div className="px-3 py-2 text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Older</div>
              <div className="space-y-1">
                {groupedSessions.older.map(session => (
                  <button 
                    key={session.id}
                    onClick={() => {
                        setCurrentSessionId(session.id);
                        if (window.innerWidth < 768) setIsSidebarOpen(false);
                    }}
                    className={`flex items-center justify-between gap-3 w-full px-3 py-2 text-sm rounded-lg text-left truncate transition-colors group
                        ${currentSessionId === session.id ? 'bg-stone-200 text-stone-900 font-medium' : 'text-stone-600 hover:bg-stone-200/50'}
                    `}
                  >
                    <span className="truncate">{session.title}</span>
                    <div 
                        onClick={(e) => deleteSession(e, session.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-stone-300 rounded text-stone-500 hover:text-red-500 transition-all"
                    >
                        <Trash2 className="w-3 h-3" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {sessions.length === 0 && (
             <div className="text-center py-10 px-4">
                 <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3">
                     <MessageSquare className="w-4 h-4 text-stone-400" />
                 </div>
                 <p className="text-xs text-stone-500">No previous consultations</p>
             </div>
          )}

        </div>

        <div className="p-4 border-t border-stone-200">
          <button className="flex items-center gap-3 w-full px-2 py-2 hover:bg-stone-200/50 rounded-lg transition-colors">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold border border-blue-200">AK</div>
            <div className="flex flex-col items-start">
              <span className="text-sm font-medium text-stone-700">Adam K.</span>
              <span className="text-xs text-stone-400">Free Plan</span>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full relative bg-white">
        
        {/* Header (Desktop Toggle & Mobile Menu) */}
        <div className="flex items-center justify-between p-4 border-b border-stone-100 bg-white/80 backdrop-blur-md z-10 absolute top-0 w-full h-16">
          <div className="flex items-center gap-3">
             {/* Sidebar Toggle Button */}
             <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                className="p-2 text-stone-500 hover:bg-stone-100 rounded-lg transition-colors"
                title={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
             >
                {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
             </button>

             {/* Mobile Logo (only show if sidebar closed on mobile) */}
             <span className={`md:hidden text-lg font-serif font-semibold text-blue-600 ${isSidebarOpen ? 'opacity-0' : 'opacity-100'}`}>
                medifly<span className="text-blue-400 text-xs align-top">+</span>
             </span>
          </div>
          
          <div className="text-sm font-medium text-stone-500 hidden md:block">
              {currentSession?.title || "New Consultation"}
          </div>
          <div className="w-8"></div> {/* Spacer for balance */}
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto chat-scroll p-4 pt-20 pb-32">
          <div className="max-w-3xl mx-auto space-y-8">
            
            {messages.map((msg) => (
              <div key={msg.id} className={msg.role === 'user' ? 'flex justify-end' : 'flex gap-4'}>
                {msg.role === 'model' && (
                   <div className="w-8 h-8 rounded-full border border-stone-100 bg-white shadow-sm flex items-center justify-center shrink-0 mt-1">
                     <Sparkles className="w-4 h-4 text-blue-600" />
                   </div>
                )}

                <div className={`${msg.role === 'user' ? 'bg-[#f0efed] px-5 py-3 rounded-3xl rounded-tr-sm text-[15px] text-stone-800 max-w-[85%]' : 'max-w-[90%]'} leading-relaxed space-y-2`}>
                   {msg.role === 'model' && (
                       <div className="text-[15px] text-stone-800 markdown-content">
                           <ReactMarkdown>{msg.text}</ReactMarkdown>
                       </div>
                   )}
                   {msg.role === 'user' && msg.text}

                   {/* Render Structured Report if present */}
                   {msg.role === 'model' && msg.report && (
                       <DiagnosisPanel report={msg.report} />
                   )}
                   
                   {msg.role === 'model' && msg.text.includes("Hello") && (
                       <p className="text-stone-400 text-xs mt-2 flex items-center gap-1">
                           <Lock className="w-3 h-3" /> Encrypted & Private
                       </p>
                   )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full border border-stone-100 bg-white shadow-sm flex items-center justify-center shrink-0 mt-1">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex items-center gap-1 mt-2">
                    <div className="w-1.5 h-1.5 bg-stone-400 rounded-full typing-dot"></div>
                    <div className="w-1.5 h-1.5 bg-stone-400 rounded-full typing-dot"></div>
                    <div className="w-1.5 h-1.5 bg-stone-400 rounded-full typing-dot"></div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Chat Input Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-white p-4 pb-6 border-t border-transparent">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-white rounded-2xl shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.04)] focus-within:shadow-[0_0_0_1px_rgba(37,99,235,1),0_4px_12px_rgba(0,0,0,0.08)] transition-shadow">
              <textarea 
                rows={1} 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent p-4 pr-12 text-[15px] text-stone-800 outline-none resize-none max-h-40 placeholder:text-stone-400 min-h-[56px] py-[18px]" 
                placeholder="Reply to Medifly..."
              />
              <button 
                onClick={handleSendMessage}
                disabled={!input.trim() || isLoading}
                className="absolute bottom-3 right-3 p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
            <div className="text-center mt-3">
              <p className="text-[10px] text-stone-400">Medifly can make mistakes. Consider checking important information.</p>
            </div>
          </div>
        </div>

        {/* Overlay for mobile when sidebar is open */}
        {isSidebarOpen && (
            <div 
                className="md:hidden absolute inset-0 bg-black/20 z-20 backdrop-blur-sm"
                onClick={() => setIsSidebarOpen(false)}
            />
        )}

      </main>
    </div>
  );
};

export default ChatInterface;