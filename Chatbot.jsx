import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I am your AI Assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [model, setModel] = useState("Smart Bot");
  const messagesEndRef = useRef(null);

  // 🛑 INTEGRATION: Replace with your actual API Key for OpenAI or Gemini
  const API_KEY = ""; 
  const API_URL = "https://api.openai.com/v1/chat/completions";

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, isBot: false };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // AI Logic (API Ready)
    try {
      // For now, we use a smart fallback system that understands "Who made you" 
      // but is structured for a real API fetch call.
      
      const lowerInput = input.toLowerCase();
      let botReplyText = "";

      // 1. Custom Static Check (Creator)
      if (lowerInput.includes("who made you") || lowerInput.includes("creator") || lowerInput.includes("developed you")) {
        botReplyText = "I was created by PANDHARI HARKAL PATIL.";
      } 
      else {
        // 2. Real API Call Structure (uncomment and add key to activate)
        /*
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${API_KEY}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: input }]
          })
        });
        const data = await response.json();
        botReplyText = data.choices[0].message.content;
        */

        // 3. Intelligent Fallback (Multi-language simulation)
        // Detect Marathi/Hindi keywords roughly for demo
        if (lowerInput.includes("kaay") || lowerInput.includes("namaskar")) {
          botReplyText = "[Marathi] नमस्कार! मी तुमची काय मदत करू शकतो?";
        } else if (lowerInput.includes("kaise") || lowerInput.includes("kya")) {
          botReplyText = "[Hindi] नमस्ते! मैं आपकी क्या सहायता कर सकता हूँ?";
        } else {
          botReplyText = `[${model}] I understand your question about "${input}". This feature is currently in demo mode. Integrate an API key in Chatbot.jsx for real-time intelligent responses in any language!`;
        }
      }

      // Simulate network delay
      setTimeout(() => {
        setMessages((prev) => [...prev, { text: botReplyText, isBot: true }]);
        setIsLoading(false);
      }, 800);

    } catch (error) {
      console.error("AI Error:", error);
      setMessages((prev) => [...prev, { text: "Connection error. Please check your API configuration.", isBot: true }]);
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-wrapper">
      {/* Floating Toggle Button */}
      <button 
        className={`chatbot-toggle ${isOpen ? 'active' : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Chat"
      >
        {isOpen ? '✖' : '🤖'}
      </button>

      {/* Chat Popup */}
      {isOpen && (
        <div className="chatbot-popup floating">
          <div className="chat-header">
            <div className="header-info">
              <h4>AI Assistant</h4>
              <span className="model-badge">{model}</span>
            </div>
            <div className="header-actions">
              <select 
                className="model-selector" 
                value={model} 
                onChange={(e) => setModel(e.target.value)}
              >
                <option value="Basic Bot">Basic Bot</option>
                <option value="Smart Bot">Smart Bot</option>
                <option value="Assistant Bot">Assistant Bot</option>
              </select>
            </div>
          </div>

          <div className="chat-body">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.isBot ? "bot" : "user"}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && <div className="chat-message bot typing">Thinking...</div>}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-footer">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
