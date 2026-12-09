import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Trash2, Bot, User, ExternalLink, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getFastInstantAnswer, VERIFIED_CONTACTS, VERIFIED_PROJECTS } from '../data/chatbotKnowledge';

// Helper to render markdown links and bold formatting safely
const renderFormattedContent = (content) => {
  if (typeof content !== 'string') return content;

  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts = [];
  let lastIdx = 0;
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    if (match.index > lastIdx) {
      parts.push(content.substring(lastIdx, match.index));
    }
    const [, label, url] = match;
    const safe = url.startsWith('/') || url.startsWith('https://') || url.startsWith('mailto:') || url.startsWith('tel:');
    if (!safe) { parts.push(label); }
    else if (url.startsWith('/')) {
      parts.push(<Link key={match.index} to={url} className="text-cyan-400 hover:text-cyan-300 underline font-semibold">{label}</Link>);
    } else {
      const external = url.startsWith('https://');
      parts.push(<a key={match.index} href={url} {...(external ? {target:'_blank',rel:'noopener noreferrer'} : {})} className="text-cyan-400 hover:text-cyan-300 underline font-semibold transition-colors inline-flex items-center gap-0.5"><span>{label}</span>{external && <ExternalLink size={10} className="inline opacity-80 ml-0.5" aria-hidden="true" />}</a>);
    }
    lastIdx = linkRegex.lastIndex;
  }
  if (lastIdx < content.length) {
    parts.push(content.substring(lastIdx));
  }

  return (
    <div className="whitespace-pre-wrap leading-relaxed space-y-1">
      {parts.map((p, i) => (
        <React.Fragment key={i}>
          {typeof p === 'string' ? (
            p.split(/(\*\*[^*]+\*\*)/g).map((sub, j) => {
              if (sub.startsWith('**') && sub.endsWith('**')) {
                return <strong key={j} className="text-white font-semibold">{sub.slice(2, -2)}</strong>;
              }
              return sub;
            })
          ) : (
            p
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi, I am Hussain's portfolio assistant. Ask about WordPress, WooCommerce, Shopify, AI automation, projects, pricing guidance or starting a project."
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const toggleRef = useRef(null);
  const abortRef = useRef(null);
  const requestRef = useRef(0);

  const quickQuestions = [
    "Which service fits my project?",
    "Show Hussain's Shopify and WooCommerce work",
    "How does pricing work?",
    "What is Hussain's process and timeline?",
    "Roman Urdu mein services bata dein"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const canAutoFocusInput = () => (
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 640px) and (hover: hover) and (pointer: fine)').matches
  );

  const closeChat = () => {
    inputRef.current?.blur();
    setIsOpen(false);
  };

  useEffect(() => { if (isOpen) scrollToBottom(); }, [messages, isOpen]);

  // Only autofocus when the chat first opens on a desktop-style device.
  // Never refocus after messages, sends or suggestion taps, because that
  // reopens the on-screen keyboard on mobile.
  useEffect(() => {
    if (isOpen && canAutoFocusInput()) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeChat();
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleSend = async (text) => {
    if (!text.trim() || isLoading) return;
    const requestId = ++requestRef.current;

    const trimmed = text.trim();
    const userMessage = { role: 'user', content: trimmed };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // 1. Fast sub-50ms deterministic instant answer from verified knowledge
    const instant = getFastInstantAnswer(trimmed);
    if (instant) {
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            content: instant.text,
            action: instant.action,
            link: instant.link,
            whatsapp: instant.whatsapp
          }
        ]);
        if (requestRef.current === requestId) setIsLoading(false);
      }, 40);
      return;
    }

    // 2. Fall back to Gemini 2.5 Flash Lite serverless endpoint
    try {
      abortRef.current = new AbortController();
      const timeout = setTimeout(() => abortRef.current?.abort(), 20000);
      const res = await fetch('/api/chat', { signal: abortRef.current.signal,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed.slice(0,1000), history: [...messages, userMessage].slice(-6).map(m=>({role:m.role,content:String(m.content).slice(0,1000)})) })
      });


      if (!res.ok) {
        throw new Error('Failed to fetch response');
      }

      clearTimeout(timeout);
      const data = await res.json().catch(() => ({}));
      if (!data.reply || typeof data.reply !== 'string') throw new Error('Empty reply');
      if (requestRef.current === requestId) setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `I could not answer that just now. You can [message Hussain on WhatsApp](${VERIFIED_CONTACTS.whatsappUrl}), [email Hussain](mailto:${VERIFIED_CONTACTS.email}) or [open the contact form](/contact).`,
          isFallback: true
        }
      ]);
    } finally {
      if (requestRef.current === requestId) setIsLoading(false);
    }
  };

  const handleClear = () => {
    requestRef.current += 1;
    abortRef.current?.abort();
    setIsLoading(false);
    setMessages([
      {
        role: 'assistant',
        content: "Hi, I am Hussain's portfolio assistant. Ask about WordPress, WooCommerce, Shopify, AI automation, projects, pricing guidance or starting a project."
      }
    ]);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        ref={toggleRef}
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="portfolio-assistant"
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white shadow-[0_0_30px_rgba(139,92,246,0.55)] border border-violet-400/50 flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-200 z-50 cursor-pointer ${
          isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
        }`}
        aria-label="Open Hussain's Portfolio Assistant"
      >
        <MessageSquare size={24} />
      </button>

      {/* Chat Window Container */}
      <div
        id="portfolio-assistant"
        role="dialog"
        aria-modal="true"
        aria-label="Hussain portfolio assistant"
        aria-hidden={!isOpen}
        inert={!isOpen ? true : undefined}
        className={`fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-[420px] h-full sm:h-[600px] max-h-[100dvh] bg-[#0c0f26] sm:rounded-2xl shadow-[0_15px_60px_rgba(0,0,0,0.85)] flex flex-col transition-all duration-300 ease-out z-50 border border-white/[0.12] ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-[#080a1c] border-b border-white/[0.08] text-white p-4 sm:rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-violet-600/20 border border-violet-500/40 rounded-xl flex items-center justify-center text-violet-400">
              <Bot size={20} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-white">Hussain&apos;s Portfolio Assistant</h3>
                
              </div>
              <p className="text-[11px] text-slate-400">AI assistant · services, projects and contact</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleClear}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer"
              title="Clear conversation"
              aria-label="Clear chat"
            >
              <Trash2 size={16} />
            </button>
            <button
              onClick={closeChat}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4 scrollbar-thin bg-[#070814]/75" role="log" aria-live="polite" aria-label="Chat messages">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-2.5 max-w-[88%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs ${
                    msg.role === 'user'
                      ? 'bg-violet-600 text-white'
                      : 'bg-white/[0.06] text-violet-300 border border-white/[0.08]'
                  }`}
                >
                  {msg.role === 'user' ? <User size={13} /> : <Bot size={13} />}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-violet-600 text-white rounded-tr-xs'
                      : 'bg-[#121636] text-slate-200 border border-white/[0.08] shadow-sm rounded-tl-xs'
                  }`}
                >
                  {renderFormattedContent(msg.content)}

                  {/* Fast Action Buttons if returned */}
                  {msg.action === 'contact' && (
                    <div className="mt-3 pt-3 border-t border-white/[0.1] grid grid-cols-2 gap-2">
                      <a
                        href={VERIFIED_CONTACTS.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-1.5 px-3 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-500 transition-colors"
                      >
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={VERIFIED_CONTACTS.callUrl}
                        className="flex items-center justify-center gap-1.5 py-1.5 px-3 bg-white/[0.08] border border-white/10 text-white rounded-lg text-xs font-semibold hover:bg-white/[0.15] transition-colors"
                      >
                        <PhoneCall size={12} />
                        <span>Call</span>
                      </a>
                    </div>
                  )}

                  {msg.whatsapp && (
                    <div className="mt-3 pt-3 border-t border-white/[0.1]">
                      <a
                        href={VERIFIED_CONTACTS.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-center py-1.5 px-3 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-500 transition-colors"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  )}

                  {msg.isFallback && (
                    <div className="mt-3 pt-3 border-t border-white/[0.1] flex flex-col gap-2">
                      <a
                        href={VERIFIED_CONTACTS.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-center py-1.5 px-3 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-500 transition-colors"
                      >
                        Chat on WhatsApp
                      </a>
                      <Link
                        to="/contact"
                        onClick={closeChat}
                        className="block text-center py-1.5 px-3 bg-white/[0.06] border border-white/[0.08] text-violet-300 rounded-lg text-xs font-medium hover:bg-white/[0.1] transition-colors"
                      >
                        Open Contact Form
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-2 max-w-[85%]">
                <div className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/[0.08] text-violet-300 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot size={13} />
                </div>
                <div className="p-3 bg-[#121636] border border-white/[0.08] rounded-2xl rounded-tl-xs flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-2.5 bg-[#0a0c20] border-t border-white/[0.06] flex gap-1.5 overflow-x-auto scrollbar-thin whitespace-nowrap">
          {quickQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)} disabled={isLoading}
              className="px-3 py-2 min-h-11 bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs rounded-full hover:border-violet-500/40 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Text Input */}
        <div className="p-3.5 bg-[#080a1c] border-t border-white/[0.08] sm:rounded-b-2xl">
          <p className="text-[11px] text-slate-400 mb-2">AI answers may be processed by Google Gemini. Do not share passwords or payment details.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex items-center gap-2"
          >
            <label htmlFor="portfolio-chat-input" className="sr-only">Ask Hussain portfolio assistant</label>
            <input
              id="portfolio-chat-input"
              ref={inputRef}
              type="text"
              maxLength={1000}
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in English or Roman Urdu..."
              className="flex-1 bg-white/[0.04] border border-white/[0.1] rounded-xl px-3.5 py-2 text-base sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violet-400 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-11 h-11 bg-violet-600 text-white rounded-xl flex items-center justify-center hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer shadow-sm"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
