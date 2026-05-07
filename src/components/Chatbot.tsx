import React, { useState, useEffect, useRef } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Mic, MicOff, Send, ArrowLeft, Bot, User, Paperclip, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GOOGLE_API_KEY } from '../config';

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  imageUrl?: string;
}

const Chatbot = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I am KrishiMitra, your AI farming assistant. How can I help you today? You can also send me a photo of your crop to analyze.',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, previewUrl]);

  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(v => v.lang.includes('hi') || v.lang.includes('hi-IN'));
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }
    window.speechSynthesis.speak(utterance);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
    // Reset input value so the same file can be selected again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  const fileToGenerativePart = async (file: File) => {
    return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = (reader.result as string).split(',')[1];
        resolve({
          inlineData: {
            data: base64Data,
            mimeType: file.type
          }
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSend = async () => {
    if (!input.trim() && !selectedImage) return;
    
    const textToSend = input;
    const imageToSend = selectedImage;
    const imagePreviewUrl = previewUrl;
    
    setInput('');
    resetTranscript();
    removeImage();
    
    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: textToSend,
      sender: 'user',
      timestamp: new Date(),
      imageUrl: imagePreviewUrl || undefined
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setIsTyping(true);
    
    try {
      const prompt = `You are KrishiMitra, a helpful and knowledgeable AI farming assistant. 
      You speak to farmers in a friendly, encouraging tone. Provide practical, accurate, 
      and easy-to-understand advice about crops, diseases, fertilizers, and weather. 
      ${imageToSend ? 'The user has attached an image of a crop or plant.' : ''}
      User's message: ${textToSend || 'Please analyze this image and tell me about it.'}`;
      
      let result;
      if (imageToSend) {
        const imagePart = await fileToGenerativePart(imageToSend);
        result = await model.generateContent([prompt, imagePart]);
      } else {
        result = await model.generateContent(prompt);
      }
      
      const response = await result.response;
      const botText = response.text();
      
      const newBotMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botText,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, newBotMessage]);
      speak(botText);
    } catch (error: any) {
      console.error("Error generating response:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Error connecting to AI: ${error?.message || error || 'Unknown error'}. Please try again.`,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleVoice = () => {
    if (listening) {
      SpeechRecognition.stopListening();
      if (input.trim() || selectedImage) {
        handleSend();
      }
    } else {
      resetTranscript();
      setInput('');
      SpeechRecognition.startListening({ continuous: true, language: 'en-IN' });
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-green-600 text-white p-4 flex items-center shadow-md z-10 shrink-0">
        <button 
          onClick={() => navigate('/home')} 
          className="p-2 hover:bg-green-700 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="ml-3 flex items-center">
          <div className="bg-white p-2 rounded-full mr-3 shrink-0">
            <Bot size={24} className="text-green-600" />
          </div>
          <div>
            <h1 className="font-semibold text-lg leading-tight">KrishiMitra AI</h1>
            <p className="text-green-100 text-xs flex items-center">
              <span className="w-2 h-2 bg-green-300 rounded-full mr-1 animate-pulse"></span>
              Online
            </p>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#efeae2]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}>
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] sm:max-w-[75%] rounded-lg p-3 shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-green-500 text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
              }`}
            >
              <div className="flex items-center mb-1">
                {msg.sender === 'bot' && <Bot size={14} className="mr-1 text-green-600 shrink-0" />}
                {msg.sender === 'user' && <User size={14} className="mr-1 opacity-70 shrink-0" />}
                <span className="text-xs opacity-70 font-medium">
                  {msg.sender === 'user' ? 'You' : 'KrishiMitra'}
                </span>
              </div>
              
              {msg.imageUrl && (
                <div className="mb-2 rounded-md overflow-hidden bg-black/5">
                  <img src={msg.imageUrl} alt="Uploaded crop" className="w-full h-auto max-h-64 object-cover" />
                </div>
              )}
              
              {msg.text && (
                <p className="whitespace-pre-wrap text-sm">{msg.text}</p>
              )}
              
              <div className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-green-100' : 'text-gray-400'}`}>
                {formatTime(msg.timestamp)}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-100 text-gray-500 rounded-lg rounded-tl-none p-4 shadow-sm flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-gray-100 shrink-0">
        {/* Image Preview Area */}
        {previewUrl && (
          <div className="mb-2 relative inline-block">
            <div className="relative rounded-lg overflow-hidden border-2 border-green-500 w-24 h-24 bg-white shadow-sm">
              <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              <button 
                onClick={removeImage}
                className="absolute top-1 right-1 bg-gray-900/60 text-white rounded-full p-1 hover:bg-red-500 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}
        
        <div className="flex items-end bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200">
          <input 
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleImageSelect}
          />
          
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-4 text-gray-500 hover:text-green-600 hover:bg-gray-50 transition-colors"
            title="Attach photo"
          >
            <Paperclip size={24} />
          </button>
          
          <button 
            onClick={toggleVoice}
            className={`p-4 transition-colors ${listening ? 'text-red-500 bg-red-50' : 'text-gray-500 hover:text-green-600 hover:bg-gray-50'}`}
            title={browserSupportsSpeechRecognition ? "Toggle voice input" : "Voice input not supported"}
            disabled={!browserSupportsSpeechRecognition}
          >
            {listening ? <MicOff size={24} className="animate-pulse" /> : <Mic size={24} />}
          </button>
          
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={listening ? "Listening..." : "Type your question..."}
            className="flex-1 max-h-32 min-h-[56px] py-4 px-2 outline-none resize-none bg-transparent"
            rows={1}
          />
          
          <button 
            onClick={handleSend}
            disabled={!input.trim() && !selectedImage}
            className="p-4 text-green-600 hover:bg-green-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
          >
            <Send size={24} />
          </button>
        </div>
        {listening && (
          <div className="text-center mt-2 text-xs text-red-500 animate-pulse font-medium">
            Listening... click mic to stop and send
          </div>
        )}
      </div>
    </div>
  );
};

export default Chatbot;