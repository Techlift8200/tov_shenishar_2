import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Loader2, Bot } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AIAssistantProps {
  onSelectEvent: (eventId: string) => void;
}

export function AIAssistant({ onSelectEvent }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "שלום! אני כאן לעזור לך למצוא את האוכל המושלם עבורך. איזה סוג של אוכל, אזור או כמות תרצה למצוא?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    "אני מחפש ארוחה למשפחה של ארבעה, כשרה ובשרית.",
    "יש משהו צמחוני באזור תל אביב?",
    "אני צריך אוכל לשני אנשים שאפשר לאסוף אחרי 21:00.",
    "איזו אפשרות מתאימה למשפחה עם ילדים?",
    "איפה נשארו הכי הרבה מנות?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (text: string) => {
    if (!text.trim()) return;

    const userMessage = text;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userMessage }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setMessages(prev => [...prev, { role: "assistant", content: data.text }]);
      } else {
        setMessages(prev => [...prev, { role: "assistant", content: "מצטער, הייתה שגיאה בחיבור לשרת. אנא נסו שוב." }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: "assistant", content: "מצטער, הייתה שגיאה בחיבור לשרת. אנא נסו שוב." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderMessageContent = (content: string) => {
    // Check for event IDs in the format [ID: eX]
    const parts = content.split(/(\[ID:\s*[^\]]+\])/g);
    
    return (
      <div className="whitespace-pre-wrap leading-relaxed">
        {parts.map((part, i) => {
          const match = part.match(/\[ID:\s*([^\]]+)\]/);
          if (match) {
            const eventId = match[1];
            return (
              <div key={i} className="mt-4 mb-2">
                <button 
                  onClick={() => onSelectEvent(eventId)}
                  className="bg-primary hover:bg-primary-dark text-white font-medium py-2 px-5 rounded-full shadow-sm transition-colors text-sm"
                >
                  לצפייה באירוע
                </button>
              </div>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </div>
    );
  };

  return (
    <div className="pb-24 max-w-3xl mx-auto px-4 pt-6 h-[calc(100vh-64px)] flex flex-col">
      <div className="text-center mb-6 shrink-0">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full mb-3">
          <Sparkles className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">עוזר אישי חכם</h1>
        <p className="text-sm text-gray-500 mt-1">ספרו לי מה אתם מחפשים ואמצא לכם את ההתאמה הטובה ביותר</p>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col overflow-hidden mb-6">
        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === "user" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 ${
                msg.role === "user" 
                  ? "bg-gray-100 text-gray-800 rounded-tr-sm" 
                  : "bg-surface text-gray-800 rounded-tl-sm border border-gray-200"
              }`}>
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2 text-primary-dark font-medium text-sm">
                    <Bot className="w-4 h-4" />
                    <span>העוזר של טוב שנשאר</span>
                  </div>
                )}
                {msg.role === "assistant" ? renderMessageContent(msg.content) : msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-end">
              <div className="bg-surface text-gray-800 rounded-2xl rounded-tl-sm border border-gray-200 p-4">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  <span className="text-sm">מחפש התאמות...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          {messages.length === 1 && (
            <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSubmit(prompt)}
                  className="shrink-0 bg-white border border-gray-200 text-gray-700 text-xs py-1.5 px-3 rounded-full hover:bg-gray-100 hover:border-gray-300 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSubmit(input); }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="כתבו כאן מה אתם מחפשים..."
              className="flex-1 border border-gray-300 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-right"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-primary hover:bg-primary-dark disabled:bg-gray-300 disabled:cursor-not-allowed text-white p-3 rounded-full transition-colors shrink-0"
            >
              <Send className="w-5 h-5 rotate-180" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
