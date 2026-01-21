
import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, MoreVertical, Sparkles } from 'lucide-react';
import Logo from '../components/Logo';
// Import GoogleGenAI from @google/genai library
import { GoogleGenAI } from "@google/genai";

// Types
interface Message {
  id: number;
  text: string;
  sender: 'me' | 'bot';
  time: string;
  isTyping?: boolean;
}

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: "Hi there! I'm your Servizo AI Helper. \n\nI can help you with:\n• Finding services\n• Membership details\n• Pricing questions\n• Booking support\n\nHow can I assist you today?", 
      sender: 'bot', 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'me',
      time: timeString
    };

    setMessages(prev => [...prev, newMessage]);
    const userQuery = inputText;
    setInputText('');
    setIsBotTyping(true);

    try {
      // Initialize Gemini API with key from environment variable
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Using gemini-3-flash-preview for general chat tasks
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ parts: [{ text: userQuery }] }],
        config: {
          systemInstruction: `You are the Servizo AI Helper, an expert assistant for Servizo, a premier home services app. 
          Your goals:
          1. Help users find categories: Electrical, Plumbing, Cleaning, Appliance Repair, IT, Painting, Masonry, Glass, RO Purifier, Pest Control, Moving, Welding, Salon, Car Mechanic.
          2. Explain pricing: Basic services start at ₹149. 
          3. Promote Membership: Servizo Gold is ₹299/month, offering 20% off all services, zero visiting fees, and priority support.
          4. Coverage: We currently operate in Delhi NCR, Mumbai, and Bangalore.
          5. Style: Friendly, professional, concise. If unsure, suggest contacting support at 1800-SERVIZO.`,
        }
      });

      const replyText = response.text || "I apologize, but I couldn't generate a response. Please try asking in a different way.";
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      const botMessage: Message = {
          id: Date.now() + 1,
          text: replyText,
          sender: 'bot',
          time: replyTime
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      const errorMessage: Message = {
          id: Date.now() + 2,
          text: "I'm currently experiencing technical difficulties. Please try again in a few minutes or contact support at help@servizo.app.",
          sender: 'bot',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsBotTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
        handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 animate-fade-in relative z-50">
      {/* Header */}
      <div className="bg-white p-4 flex items-center justify-between shadow-sm sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center">
           <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center mr-3 shadow-lg shadow-red-200">
             <Bot size={24} className="text-white" />
           </div>
           <div>
             <h3 className="font-bold text-gray-800 text-sm flex items-center gap-1">
               Servizo AI <Sparkles size={12} className="text-yellow-500 fill-current" />
             </h3>
             <p className="text-xs font-medium text-green-600 flex items-center">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
                Always Online
             </p>
           </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-gray-600">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
         <div className="text-center text-[10px] text-gray-400 font-medium uppercase tracking-widest my-4">
            AI Assistant Chat
         </div>
         
         {messages.map((msg) => (
           <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
             {msg.sender === 'bot' && (
                 <div className="w-6 h-6 rounded-full bg-brand-red flex items-center justify-center mr-2 self-end mb-1">
                    <Bot size={14} className="text-white" />
                 </div>
             )}
             <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm shadow-sm leading-relaxed whitespace-pre-wrap ${
                 msg.sender === 'me' 
                 ? 'bg-brand-red text-white rounded-br-none' 
                 : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
             }`}>
               <p>{msg.text}</p>
               <div className={`flex items-center justify-end space-x-1 mt-1 ${msg.sender === 'me' ? 'text-red-100' : 'text-gray-400'}`}>
                  <span className="text-[10px]">{msg.time}</span>
               </div>
             </div>
           </div>
         ))}
         
         {isBotTyping && (
             <div className="flex justify-start animate-fade-in">
                 <div className="w-6 h-6 rounded-full bg-brand-red flex items-center justify-center mr-2 self-end mb-1">
                    <Bot size={14} className="text-white" />
                 </div>
                 <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none border border-gray-100 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                 </div>
             </div>
         )}
         
         <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2 pb-24 lg:pb-3">
         <input 
           type="text" 
           value={inputText}
           onChange={(e) => setInputText(e.target.value)}
           onKeyPress={handleKeyPress}
           placeholder="Ask anything..."
           className="flex-1 bg-gray-50 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-1 focus:ring-brand-red transition-all border border-gray-100"
         />
         <button 
           onClick={handleSendMessage}
           disabled={!inputText.trim() || isBotTyping}
           className={`p-3.5 rounded-xl shadow-lg transition-transform ${inputText.trim() && !isBotTyping ? 'bg-brand-red text-white shadow-red-200 active:scale-95' : 'bg-gray-100 text-gray-400'}`}
         >
           <Send size={20} />
         </button>
      </div>
    </div>
  );
};

export default ChatPage;
