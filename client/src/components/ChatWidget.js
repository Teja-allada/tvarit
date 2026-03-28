import React, { useState, useRef, useEffect } from 'react';
import { api } from '../api';
import { MessageCircle, X, Send } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([{ text: "Hi! I'm your cooking assistant. What are you making today?", sender: 'bot' }]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            // Simple context: current URL or recipe ID if scalable
            const context = {
                path: location.pathname,
                recipeId: location.pathname.split('/')[2], // recipes/:id
                ...(() => {
                    try {
                        return JSON.parse(localStorage.getItem('chatContext') || '{}');
                    } catch (e) {
                        return {};
                    }
                })()
            };

            const response = await api.chat(userMsg.text, context);
            setMessages(prev => [...prev, { text: response.reply, sender: 'bot' }]);
        } catch (err) {
            setMessages(prev => [...prev, { text: "Sorry, I'm having trouble connecting to the kitchen server.", sender: 'bot' }]);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    borderRadius: '50%',
                    width: '60px',
                    height: '60px',
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2000
                }}
            >
                <MessageCircle size={32} />
            </button>
        );
    }

    return (
        <div className="chat-widget">
            <div className="chat-header">
                <span>AI Chef Assistant</span>
                <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                    <X size={20} />
                </button>
            </div>
            <div className="chat-body" ref={scrollRef}>
                {messages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.sender}`}>
                        {msg.text}
                    </div>
                ))}
                {loading && <div className="message bot">Thinking...</div>}
            </div>
            <div className="chat-input">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask a question..."
                />
                <button onClick={handleSend}>
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};

export default ChatWidget;
