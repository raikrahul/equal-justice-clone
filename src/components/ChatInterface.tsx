import { useState } from 'react';
import { Send } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const Message = ({ text, isUser }: { text: string, isUser: boolean }) => (
  <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-in fade-in slide-in-from-bottom-2`}>
    <div className={`max-w-[80%] p-3 rounded-2xl ${isUser ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <p className="text-sm whitespace-pre-wrap">{text}</p>
    </div>
  </div>
);

const ChatInput = ({ onSend, loading }: { onSend: (v: string) => void, loading: boolean }) => {
  const [input, setInput] = useState("");
  const handleSend = () => { if (input.trim() && !loading) { onSend(input); setInput(""); } };
  return (
    <div className="border-t p-4 bg-white flex space-x-2">
      <input className="flex-1 bg-gray-50 p-2 rounded-lg outline-none" value={input} 
        onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="Ask anything..." />
      <button onClick={handleSend} disabled={loading} className="p-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"><Send size={18} /></button>
    </div>
  );
};

export const ChatInterface = () => {
  const [msgs, setMsgs] = useState([{ text: "Hello! How can I assist you with your legal questions today?", isUser: false }]);
  const [loading, setLoading] = useState(false);
  const handleSend = async (val: string) => {
    setMsgs(prev => [...prev, { text: val, isUser: true }]);
    setLoading(true);
    try {
      const res = await model.generateContent(val);
      setMsgs(prev => [...prev, { text: res.response.text(), isUser: false }]);
    } catch (e) { setMsgs(prev => [...prev, { text: "Error: " + (e as Error).message, isUser: false }]); }
    finally { setLoading(false); }
  };
  return (
    <div className="flex-1 flex flex-col bg-gray-50 border-l h-full">
      <div className="flex-1 p-6 overflow-y-auto">{msgs.map((m, i) => <Message key={i} {...m} />)}</div>
      <ChatInput onSend={handleSend} loading={loading} />
    </div>
  );
};
