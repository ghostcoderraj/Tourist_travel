"use client";
import { useState, useRef, useEffect } from 'react';
import styles from './ChatBot.module.css';

const SUGGESTIONS = [
  "Best time to visit Goa? 🏖️",
  "Kerala backwater packages?",
  "Budget trip to Rajasthan?",
  "Ladakh travel tips 🏔️",
  "Top Andaman beaches?",
  "Rishikesh adventure activities?",
];

const WELCOME = {
  role: 'assistant',
  content: "🙏 **Namaste!** I'm **Yatra AI**, your personal India travel guide!\n\nI can help you plan the perfect Indian vacation — Goa beaches, Kerala backwaters, Rajasthan palaces, Ladakh adventures, and much more.\n\nWhat would you like to explore today? 🇮🇳",
};

function MessageBubble({ msg }) {
  const isUser = msg.role === 'user';
  // Convert basic markdown bold (**text**) to JSX
  const formatText = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className={`${styles.message} ${isUser ? styles.msgUser : styles.msgBot}`}>
      {!isUser && <div className={styles.botAvatar}>🤖</div>}
      <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleBot}`}>
        {msg.content.split('\n').map((line, i) => (
          <p key={i} className={styles.line}>{formatText(line)}</p>
        ))}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className={`${styles.message} ${styles.msgBot}`}>
      <div className={styles.botAvatar}>🤖</div>
      <div className={`${styles.bubble} ${styles.bubbleBot} ${styles.typing}`}>
        <span></span><span></span><span></span>
      </div>
    </div>
  );
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    if (!open && messages.length > 1) {
      setUnread(prev => prev + 1);
    }
  }, [messages]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;

    const newMessages = [...messages, { role: 'user', content: userText }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Sorry, I'm offline right now. Please try again! 🙏",
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat Panel */}
      <div className={`${styles.panel} ${open ? styles.panelOpen : ''}`}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.avatar}>🤖</div>
            <div>
              <div className={styles.botName}>Yatra AI</div>
              <div className={styles.botStatus}>
                <span className={styles.dot}></span> Online — India Travel Expert
              </div>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={() => setOpen(false)}>✕</button>
        </div>

        {/* Messages */}
        <div className={styles.messages}>
          {messages.map((msg, i) => (
            <MessageBubble key={i} msg={msg} />
          ))}
          {loading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <div className={styles.suggestions}>
            {SUGGESTIONS.map((s, i) => (
              <button key={i} className={styles.suggBtn} onClick={() => sendMessage(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className={styles.inputRow}>
          <textarea
            ref={inputRef}
            className={styles.input}
            placeholder="Ask about India travel..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={loading}
          />
          <button
            className={styles.sendBtn}
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
          >
            {loading ? <span className={styles.spinner}></span> : '→'}
          </button>
        </div>
      </div>

      {/* FAB Button */}
      <button
        className={`${styles.fab} ${open ? styles.fabActive : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Open travel assistant"
      >
        {open ? '✕' : '💬'}
        {!open && unread > 0 && (
          <span className={styles.badge}>{unread}</span>
        )}
      </button>
    </>
  );
}
