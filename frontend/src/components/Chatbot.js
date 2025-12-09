import React, { useState, useRef, useEffect, useCallback } from 'react';
import { FaRobot, FaTimes, FaPaperPlane, FaSpinner, FaUser } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import axios from 'axios';

// API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const CHAT_ENDPOINT = `${API_BASE_URL}/api/chat`;

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    // Load messages from localStorage if available
    const savedMessages = localStorage.getItem('chatMessages');
    return savedMessages 
      ? JSON.parse(savedMessages)
      : [{ text: "Hi there! I'm LocalServe Assistant. How can I help you today?", sender: 'bot' }];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  // Save messages to localStorage when they change
  useEffect(() => {
    try {
      localStorage.setItem('chatMessages', JSON.stringify(messages));
    } catch (err) {
      console.error('Failed to save messages to localStorage:', err);
    }
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Auto-scroll when new messages arrive
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollToBottom();
    }, 100);
    return () => clearTimeout(timer);
  }, [messages, scrollToBottom]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const message = input.trim();
    if (!message || isLoading) return;

    // Add user message immediately
    const userMessage = { text: message, sender: 'user', timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    setError(null);
    setIsLoading(true);

    try {
      const response = await axios({
        method: 'post',
        url: CHAT_ENDPOINT,
        data: { message },
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        },
        withCredentials: true,
        timeout: 15000 // 15 seconds timeout
      });
      
      if (response.data) {
        const botResponse = {
          text: response.data.response || "I'm not sure how to respond to that.",
          sender: 'bot',
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, botResponse]);
      } else {
        throw new Error('Received empty response from server');
      }
    } catch (error) {
      console.error('Chat error:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data
      });
      
      const errorMessage = getErrorMessage(error);
      setError(errorMessage);
      
      const errorResponse = {
        text: errorMessage,
        sender: 'bot',
        isError: true,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorResponse]);
      
      // Only show toast for non-401 errors (unauthorized)
      if (error.response?.status !== 401) {
        toast.error(errorMessage, { autoClose: 5000 });
      }
    } finally {
      setIsTyping(false);
      setIsLoading(false);
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Helper function to get user-friendly error messages
  const getErrorMessage = (error) => {
    if (error.code === 'ECONNABORTED') {
      return "The request took too long. Please check your connection and try again.";
    }
    
    if (!navigator.onLine) {
      return "You appear to be offline. Please check your internet connection.";
    }
    
    switch (error.response?.status) {
      case 401:
        return "Please log in to continue chatting.";
      case 403:
        return "You don't have permission to perform this action.";
      case 404:
        return "The requested resource was not found.";
      case 429:
        return "Too many requests. Please wait a moment before trying again.";
      case 500:
        return "Our servers are experiencing issues. Please try again later.";
      default:
        return error.response?.data?.error || 
               error.message || 
               "An unexpected error occurred. Please try again.";
    }
  };

  const quickReplies = [
    'How does the recommendation system work?',
    'What services are available?',
    'How are providers verified?',
    'How do I book a service?',
    'What are your working hours?',
    'How can I contact support?'
  ];
  
  const handleQuickReply = (reply) => {
    setInput(reply);
    // Small delay to allow the input to update before sending
    setTimeout(() => {
      handleSendMessage({ preventDefault: () => {} });
    }, 50);
  };
  
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chatbot Toggle Button with enhanced styling */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleChat}
        className={`w-16 h-16 rounded-full shadow-2xl text-white flex items-center justify-center transition-all duration-300 ${
          isOpen 
            ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700' 
            : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isLoading ? (
          <FaSpinner className="animate-spin" size={28} />
        ) : isOpen ? (
          <FaTimes size={28} />
        ) : (
          <FaRobot size={28} />
        )}
      </motion.button>

      {/* Chat Window with enhanced styling */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="absolute bottom-20 right-0 w-80 md:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-purple-100"
            style={{ maxHeight: '80vh' }}
          >
            {/* Chat Header with enhanced styling */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <FaRobot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">LocalServe Assistant</h3>
                  <p className="text-xs opacity-80">AI-powered support</p>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleChat}
                className="text-white hover:text-gray-200 focus:outline-none p-2 rounded-full hover:bg-white hover:bg-opacity-20"
                aria-label="Close chat"
              >
                <FaTimes size={18} />
              </motion.button>
            </div>
            
            {/* Messages Container with enhanced styling */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-white to-purple-50">
              {/* Welcome message */}
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="max-w-[85%] rounded-lg p-4 bg-gradient-to-r from-purple-100 to-pink-100 text-gray-800 rounded-bl-none border border-purple-200">
                    <p className="text-sm font-medium">Hello! 👋 I'm your LocalServe Assistant. How can I help you today?</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {quickReplies.slice(0, 3).map((reply, idx) => (
                        <motion.button
                          key={idx}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => handleQuickReply(reply)}
                          className="text-xs bg-white text-purple-700 px-3 py-1.5 rounded-full border border-purple-300 hover:bg-purple-50 transition-all"
                        >
                          {reply}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              
              {messages.map((msg, idx) => (
                <motion.div
                  key={`${msg.timestamp || idx}-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender !== 'user' && (
                    <div className="mr-2 mt-1 flex-shrink-0">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <FaRobot className="text-white text-xs" />
                      </div>
                    </div>
                  )}
                  <div 
                    className={`max-w-[85%] rounded-2xl p-4 relative ${
                      msg.sender === 'user' 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-br-none shadow-md' 
                        : 'bg-white text-gray-800 rounded-bl-none shadow-sm border border-gray-200'
                    } ${msg.isError ? 'border-l-4 border-red-500' : ''}`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <div className="text-xs mt-2 opacity-70 text-right">
                      {formatTime(msg.timestamp)}
                    </div>
                  </div>
                  {msg.sender === 'user' && (
                    <div className="ml-2 mt-1 flex-shrink-0">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
                        <FaUser className="text-white text-xs" />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <FaRobot className="text-white text-xs" />
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Quick Replies */}
            {messages.length > 0 && !isTyping && (
              <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                <div className="flex flex-wrap gap-2">
                  {quickReplies.slice(0, 4).map((reply, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs bg-white text-purple-700 px-3 py-1.5 rounded-full border border-purple-300 hover:bg-purple-50 transition-all shadow-sm"
                    >
                      {reply}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Input Area with enhanced styling */}
            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-all shadow-sm"
                  disabled={isLoading}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center"
                >
                  {isLoading ? (
                    <FaSpinner className="animate-spin" />
                  ) : (
                    <FaPaperPlane />
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
