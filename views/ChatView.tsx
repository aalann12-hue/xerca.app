
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { geminiService } from '../services/geminiService';
import { Message } from '../types';

const ChatView: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: '¡Hola! Ya estoy en camino a tu domicilio en CABA.', senderId: 'p1', timestamp: '13:42', type: 'text' },
    { id: '2', text: 'Bárbaro, te espero. ¿Podés avisarme cuando estés en la puerta?', senderId: 'u1', timestamp: '13:44', type: 'text' },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      senderId: 'u1',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    setIsTyping(true);

    const history = messages.map(m => ({ role: m.senderId === 'u1' ? 'user' : 'model', text: m.text }));
    history.push({ role: 'user', text: inputText });

    const aiResponse = await geminiService.simulateChatResponse(history);
    
    setTimeout(() => {
      const responseMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        senderId: 'p1',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text'
      };
      setMessages(prev => [...prev, responseMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col flex-1 h-screen bg-background-light">
      <header className="sticky top-0 z-30 flex items-center bg-white border-b border-gray-100 p-4 justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-1"><span className="material-symbols-outlined">arrow_back_ios</span></button>
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/profile/p1`)}>
            <div className="size-10 rounded-full bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/matias/100/100')` }}></div>
            <div>
              <h2 className="text-base font-bold leading-tight">Matias G.</h2>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-green-500"></span>
                <p className="text-gray-500 text-xs">Xerca tuyo</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="size-10 flex items-center justify-center text-gray-800"><span className="material-symbols-outlined">call</span></button>
          <button className="size-10 flex items-center justify-center text-gray-800"><span className="material-symbols-outlined">more_vert</span></button>
        </div>
      </header>

      <main ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
        <div className="sticky top-0 z-20 pointer-events-none mb-4">
          <div className="pointer-events-auto flex items-stretch justify-between gap-4 rounded-xl bg-white p-4 shadow-sm border border-gray-100">
            <div className="flex flex-col gap-1 flex-1">
              <p className="text-primary text-[10px] uppercase font-bold tracking-widest">Pedido XERCA</p>
              <p className="font-bold text-base">Reparación & Entrega</p>
              <div className="flex items-center gap-1 text-gray-400">
                <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                <p className="text-xs">Hoy, 14:00hs</p>
              </div>
            </div>
            <div className="size-16 rounded-lg bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/pipe/100/100')` }}></div>
          </div>
        </div>

        {messages.map((m) => (
          <div key={m.id} className={`flex items-end gap-2 ${m.senderId === 'u1' ? 'justify-end self-end' : 'justify-start'} max-w-[85%]`}>
            {m.senderId !== 'u1' && (
               <div className="size-8 rounded-full bg-cover bg-center shrink-0 mb-1" style={{ backgroundImage: `url('https://picsum.photos/seed/matias/100/100')` }}></div>
            )}
            <div className={`flex flex-col gap-1 ${m.senderId === 'u1' ? 'items-end' : 'items-start'}`}>
              <div className={`relative px-4 py-3 rounded-2xl shadow-sm text-sm ${m.senderId === 'u1' ? 'bg-primary text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'}`}>
                {m.text}
              </div>
              <p className="text-gray-400 text-[10px]">{m.timestamp}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-full bg-gray-100 animate-pulse"></div>
            <div className="px-4 py-2 bg-gray-100 rounded-full text-xs text-gray-400 italic">Escribiendo...</div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-gray-100 p-4 pb-8">
        <div className="flex items-center gap-2">
          <button className="text-primary"><span className="material-symbols-outlined">add</span></button>
          <div className="flex-1 flex items-center bg-gray-100 rounded-full px-4 h-11">
            <input 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm" 
              placeholder="Escribe un mensaje..." 
            />
            <span className="material-symbols-outlined text-gray-400 text-[20px]">image</span>
          </div>
          <button onClick={handleSend} className="size-11 bg-primary text-white rounded-full shadow-md flex items-center justify-center">
            <span className="material-symbols-outlined">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatView;
