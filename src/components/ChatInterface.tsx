import { Send } from 'lucide-react';

const ChatInput = () => (
  <div className="border-t border-gray-200 p-4 bg-white flex items-center space-x-2">
    <input className="flex-1 bg-gray-50 p-2 rounded-lg outline-none" placeholder="Ask anything..." />
    <button className="p-2 bg-blue-600 text-white rounded-lg"><Send size={18} /></button>
  </div>
);

const Message = ({ text, isUser }: { text: string, isUser: boolean }) => (
  <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
    <div className={`max-w-[80%] p-3 rounded-2xl ${isUser ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
      <p className="text-sm">{text}</p>
    </div>
  </div>
);

export const ChatInterface = () => (
  <div className="flex-1 flex flex-col bg-gray-50 border-l border-gray-200">
    <div className="flex-1 p-6 overflow-y-auto">
      <Message text="Hello! How can I assist you with your legal questions today?" isUser={false} />
    </div>
    <ChatInput />
  </div>
);
