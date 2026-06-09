import React, { useState, useRef, useEffect } from 'react';

const Ajustes = () => {
  // Chatbot State
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Soy el asistente virtual de PoolGuard AI. Estoy conectado a la base de datos de mantenimiento. ¿En qué te puedo ayudar con tu piscina hoy?'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);

  // Auto-scroll to the bottom of the messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputText.trim()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate network latency (1.5 seconds)
    setTimeout(() => {
      const botResponseText = generateBotResponse(userMessage.text);
      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botResponseText
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  // Bot Response Logic (Regex Fallback)
  const generateBotResponse = (input) => {
    const text = input.toLowerCase();

    if (/cloro|químicos|ph|quimicos/.test(text)) {
      return "Para aplicar cloro de manera óptima, realiza un tratamiento de choque disolviendo el cloro granulado previamente. El pH debe estar entre 7.2 y 7.6.";
    }

    if (/precio|cobro|valor/.test(text)) {
      return "Nuestro modelo predictivo B2B tiene un costo operativo de $0.89 USD por análisis.";
    }

    if (/motor|cavitación|ruido|cavitacion/.test(text)) {
      return "La cavitación indica que la bomba está succionando aire. Recomiendo apagar el motor y revisar si los skimmers están obstruidos inmediatamente.";
    }

    return "Soy el asistente virtual de PoolGuard AI. Estoy conectado a la base de datos de mantenimiento. ¿En qué te puedo ayudar con tu piscina hoy?";
  };

  return (
    <main className="flex-1 flex flex-col items-center bg-gray-50 h-screen overflow-y-auto w-full p-4 md:p-8">
      <div className="w-full max-w-4xl mx-auto flex flex-col space-y-6">
        
        {/* Encabezado */}
        <div className="bg-[#003B5C] text-white p-6 rounded-t-xl">
          <h1 className="text-2xl font-bold">Ajustes y Soporte</h1>
        </div>

        {/* Tarjeta 1: Cuenta Corporativa */}
        <div className="bg-white shadow-md rounded-xl p-6 w-full">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Cuenta Corporativa</h2>
          <div className="flex flex-col space-y-3">
            <button className="flex items-center justify-between w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-100 text-left">
              <div className="flex items-center space-x-3 text-gray-700">
                <svg className="w-5 h-5 text-[#003B5C]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                <span className="font-medium">Administrar Condominios/Hoteles</span>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
            
            <button className="flex items-center justify-between w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-100 text-left">
              <div className="flex items-center space-x-3 text-gray-700">
                <svg className="w-5 h-5 text-[#003B5C]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                <span className="font-medium">Suscripción (SaaS B2B)</span>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
          </div>
        </div>

        {/* Tarjeta 2: Notificaciones Inteligentes */}
        <div className="bg-white shadow-md rounded-xl p-6 w-full">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Notificaciones Inteligentes</h2>
          <div className="flex flex-col space-y-4">
            
            <div className="flex items-center justify-between w-full p-2">
              <span className="font-medium text-gray-700">Alertas Críticas de Motor</span>
              {/* Toggle Switch (Active state) */}
              <button className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#00B4D8] focus:ring-offset-2" style={{ backgroundColor: '#00B4D8' }}>
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
              </button>
            </div>
            
            <hr className="border-gray-100" />
            
            <div className="flex items-center justify-between w-full p-2">
              <span className="font-medium text-gray-700">Alertas Químicas</span>
              {/* Toggle Switch (Active state) */}
              <button className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#00B4D8] focus:ring-offset-2" style={{ backgroundColor: '#00B4D8' }}>
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
              </button>
            </div>
            
          </div>
        </div>

        {/* Tarjeta 3: Chatbot (PoolGuard Assistant) */}
        <div className="bg-white shadow-md rounded-xl w-full overflow-hidden flex flex-col border border-gray-200">
          {/* Header interno */}
          <div className="bg-[#003B5C] text-white px-6 py-4 flex items-center space-x-3">
            <svg className="w-6 h-6 text-[#00B4D8]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
            <h2 className="text-lg font-semibold">PoolGuard Assistant - Soporte Técnico 24/7</h2>
          </div>

          {/* Área de historial de mensajes */}
          <div className="overflow-y-auto h-64 bg-gray-100 p-4 flex flex-col space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    msg.sender === 'user' 
                      ? 'bg-[#003B5C] text-white rounded-tr-sm' 
                      : 'bg-white text-gray-800 shadow-sm border border-gray-200 rounded-tl-sm'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            
            {/* Indicador de escribiendo */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-500 shadow-sm border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-2 flex items-center space-x-1">
                  <span className="text-sm italic">Procesando</span>
                  <span className="flex space-x-1 ml-1">
                    <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </span>
                </div>
              </div>
            )}
            
            {/* Reference div for auto-scroll */}
            <div ref={messagesEndRef} />
          </div>

          {/* Área de input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
              <input
                type="text"
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#003B5C] focus:border-transparent text-sm text-gray-800 placeholder-gray-400"
                placeholder="Escribe tu consulta aquí..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                className="bg-[#003B5C] hover:bg-[#002841] text-white rounded-full p-2.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0"
                aria-label="Enviar mensaje"
              >
                <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>
          </div>
        </div>

      </div>
    </main>
  );
};

export default Ajustes;
