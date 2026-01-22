const { useState, useEffect, useRef } = React;

// ==================== MAIN APP COMPONENT ====================
function App() {
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [apiKey, setApiKey] = useState('');
    const [tempApiKey, setTempApiKey] = useState('');
    const [flaggedMessages, setFlaggedMessages] = useState([]);
    const messagesEndRef = useRef(null);

    // Load API key and messages from localStorage on mount
    useEffect(() => {
        const savedApiKey = localStorage.getItem('hf_api_key');
        const savedMessages = localStorage.getItem('chat_messages');
        const savedFlagged = localStorage.getItem('flagged_messages');
        
        if (savedApiKey) {
            setApiKey(savedApiKey);
            setTempApiKey(savedApiKey);
        }
        if (savedMessages) {
            setMessages(JSON.parse(savedMessages));
        }
        if (savedFlagged) {
            setFlaggedMessages(JSON.parse(savedFlagged));
        }
    }, []);

    // Save messages to localStorage whenever they change
    useEffect(() => {
        if (messages.length > 0) {
            localStorage.setItem('chat_messages', JSON.stringify(messages));
        }
    }, [messages]);

    // Save flagged messages to localStorage
    useEffect(() => {
        if (flaggedMessages.length > 0) {
            localStorage.setItem('flagged_messages', JSON.stringify(flaggedMessages));
        }
    }, [flaggedMessages]);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // Save API key
    const handleSaveApiKey = () => {
        setApiKey(tempApiKey);
        localStorage.setItem('hf_api_key', tempApiKey);
    };

    // Analyze text toxicity using Hugging Face API
    const analyzeToxicity = async (text) => {
        if (!apiKey) {
            console.warn('No API key provided');
            return { isToxic: false, score: 0 };
        }

        try {
            const response = await fetch(
                'https://api-inference.huggingface.co/models/unitary/toxic-bert',
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${apiKey}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ inputs: text }),
                }
            );

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const result = await response.json();
            
            // The model returns an array of label-score pairs
            // We look for toxic labels
            if (Array.isArray(result) && result[0]) {
                const toxicLabels = result[0].filter(item => 
                    item.label.toLowerCase().includes('toxic') || 
                    item.label.toLowerCase().includes('obscene') ||
                    item.label.toLowerCase().includes('threat') ||
                    item.label.toLowerCase().includes('insult')
                );
                
                if (toxicLabels.length > 0) {
                    const maxScore = Math.max(...toxicLabels.map(l => l.score));
                    return {
                        isToxic: maxScore > 0.5,
                        score: maxScore,
                        labels: toxicLabels
                    };
                }
            }
            
            return { isToxic: false, score: 0 };
        } catch (error) {
            console.error('Error analyzing toxicity:', error);
            return { isToxic: false, score: 0, error: error.message };
        }
    };

    // Generate empathetic response based on toxicity
    const generateEmpatheticResponse = (toxicityData) => {
        const responses = [
            {
                message: "I notice your message might contain some strong language. 😊 Let's take a moment to breathe and express ourselves calmly. How can I help you communicate what you're feeling in a more positive way?",
                emoji: "🌸"
            },
            {
                message: "Hey there! I sense some frustration in your words. 💙 It's totally okay to feel upset, but let's try to express it in a way that helps others understand you better. Want to rephrase that?",
                emoji: "🌈"
            },
            {
                message: "I'm here to support you! 🤗 I noticed your message might come across as hurtful. Remember, kind words can be just as powerful as strong ones. How about we try expressing this differently together?",
                emoji: "✨"
            },
            {
                message: "Taking a pause can really help! 🧘‍♀️ Your feelings are valid, but the way we express them matters. Let's work together to communicate this in a way that feels good for everyone. What are you really trying to say?",
                emoji: "🌟"
            },
            {
                message: "I appreciate you sharing, but let's make sure we're being respectful. 💚 Everyone deserves kindness, including you! Can we find a gentler way to express what's on your mind?",
                emoji: "🕊️"
            }
        ];

        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        return randomResponse.message;
    };

    // Handle sending a message
    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        const userMessage = {
            id: Date.now(),
            type: 'student',
            text: inputValue,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        // Analyze the message for toxicity
        const toxicityData = await analyzeToxicity(inputValue);

        setTimeout(() => {
            if (toxicityData.isToxic) {
                // Add to flagged messages
                const flaggedMessage = {
                    id: Date.now(),
                    text: inputValue,
                    score: toxicityData.score,
                    timestamp: new Date().toLocaleString()
                };
                setFlaggedMessages(prev => [flaggedMessage, ...prev].slice(0, 10)); // Keep last 10

                // Generate empathetic response
                const botResponse = {
                    id: Date.now() + 1,
                    type: 'bot',
                    text: generateEmpatheticResponse(toxicityData),
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isWarning: true,
                    toxicityScore: toxicityData.score
                };
                setMessages(prev => [...prev, botResponse]);
            } else {
                // Generate positive acknowledgment
                const positiveResponses = [
                    "That's a great way to express yourself! 😊 How else can I help you today?",
                    "I appreciate your thoughtful message! 💙 What would you like to talk about?",
                    "Thank you for communicating so respectfully! 🌟 I'm here to listen.",
                    "That's wonderful! 🌈 Your positive communication makes our conversation better.",
                    "I love how you expressed that! ✨ Keep up the great communication!"
                ];

                const botResponse = {
                    id: Date.now() + 1,
                    type: 'bot',
                    text: positiveResponses[Math.floor(Math.random() * positiveResponses.length)],
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isWarning: false
                };
                setMessages(prev => [...prev, botResponse]);
            }
            setIsLoading(false);
        }, 1000);
    };

    // Handle Enter key press
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    // Calculate statistics
    const totalMessages = messages.filter(m => m.type === 'student').length;
    const toxicCount = flaggedMessages.length;
    const positiveRate = totalMessages > 0 
        ? Math.round(((totalMessages - toxicCount) / totalMessages) * 100) 
        : 100;

    return (
        <div className="app-container">
            {/* Header */}
            <header className="app-header">
                <h1 className="app-title">MindfulChat</h1>
                <p className="app-subtitle">Your supportive companion for positive communication 🌸</p>
            </header>

            {/* API Configuration */}
            <div className="api-config">
                <h3>
                    <span>🔑</span>
                    Hugging Face API Configuration
                </h3>
                <div className="config-form">
                    <input
                        type="password"
                        className="api-input"
                        placeholder="Enter your Hugging Face API key..."
                        value={tempApiKey}
                        onChange={(e) => setTempApiKey(e.target.value)}
                    />
                    <button className="save-button" onClick={handleSaveApiKey}>
                        Save API Key
                    </button>
                </div>
                <p className="api-note">
                    Get your free API key from{' '}
                    <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener noreferrer">
                        Hugging Face Settings
                    </a>
                    . The app will work with limited functionality without an API key.
                </p>
            </div>

            {/* Main Content */}
            <div className="main-content">
                {/* Chat Section */}
                <section className="chat-section">
                    <div className="chat-header">
                        <div className="chat-icon">💬</div>
                        <div className="chat-info">
                            <h2>Chat with MindfulBot</h2>
                            <div className="chat-status">
                                <span className="status-indicator"></span>
                                <span>Always here to support you</span>
                            </div>
                        </div>
                    </div>

                    <div className="messages-container">
                        {messages.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon">💭</div>
                                <h3>Start a Conversation</h3>
                                <p>
                                    Share your thoughts, and I'll help you communicate mindfully and respectfully.
                                    Remember, every word matters! 🌟
                                </p>
                            </div>
                        ) : (
                            messages.map((message) => (
                                <Message key={message.id} message={message} />
                            ))
                        )}
                        {isLoading && <LoadingIndicator />}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="input-area">
                        <textarea
                            className="message-input"
                            placeholder="Type your message here... (Press Enter to send)"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={isLoading}
                        />
                        <button
                            className="send-button"
                            onClick={handleSendMessage}
                            disabled={isLoading || !inputValue.trim()}
                        >
                            ➤
                        </button>
                    </div>
                </section>

                {/* Teacher Panel */}
                <aside className="teacher-panel">
                    <div className="panel-header">
                        <div className="panel-icon">📊</div>
                        <h2>Teacher Dashboard</h2>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-value">{totalMessages}</div>
                            <div className="stat-label">Total Messages</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">{toxicCount}</div>
                            <div className="stat-label">Flagged Messages</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">{positiveRate}%</div>
                            <div className="stat-label">Positive Rate</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">{messages.filter(m => m.type === 'bot').length}</div>
                            <div className="stat-label">Bot Responses</div>
                        </div>
                    </div>

                    <div className="flagged-messages">
                        <h3>Recently Flagged Messages</h3>
                        {flaggedMessages.length === 0 ? (
                            <div className="no-flags">
                                <div className="no-flags-icon">✅</div>
                                <p>No negative messages detected yet. Great job!</p>
                            </div>
                        ) : (
                            <div className="flagged-list">
                                {flaggedMessages.map((flagged) => (
                                    <FlaggedItem key={flagged.id} flagged={flagged} />
                                ))}
                            </div>
                        )}
                    </div>
                </aside>
            </div>
        </div>
    );
}

// ==================== MESSAGE COMPONENT ====================
function Message({ message }) {
    const { type, text, timestamp, isWarning, toxicityScore } = message;
    
    return (
        <div className={`message ${type} ${isWarning ? 'warning' : ''}`}>
            <div className="message-avatar">
                {type === 'student' ? '👤' : '🤖'}
            </div>
            <div className="message-content">
                <div className="message-bubble">
                    <div className="message-text">{text}</div>
                    {toxicityScore && (
                        <div className="toxicity-badge">
                            ⚠️ Toxicity: {Math.round(toxicityScore * 100)}%
                        </div>
                    )}
                </div>
                <div className="message-time">{timestamp}</div>
            </div>
        </div>
    );
}

// ==================== LOADING INDICATOR COMPONENT ====================
function LoadingIndicator() {
    return (
        <div className="message bot">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
                <div className="message-bubble">
                    <div className="loading-indicator">
                        <div className="loading-dot"></div>
                        <div className="loading-dot"></div>
                        <div className="loading-dot"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==================== FLAGGED ITEM COMPONENT ====================
function FlaggedItem({ flagged }) {
    const { text, score, timestamp } = flagged;
    
    return (
        <div className="flagged-item">
            <div className="flagged-header">
                <span className="flagged-time">{timestamp}</span>
                <span className="flagged-score">
                    {Math.round(score * 100)}% toxic
                </span>
            </div>
            <div className="flagged-text">{text}</div>
        </div>
    );
}

// ==================== RENDER APP ====================
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
