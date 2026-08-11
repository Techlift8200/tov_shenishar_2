import { Home, List, Sparkles } from "lucide-react";

interface BottomNavProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 pb-safe z-50">
      <div className="flex justify-around items-center h-16">
        <button 
          onClick={() => onNavigate("HOME")}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 ${currentScreen === "HOME" ? "text-primary" : "text-gray-400"}`}
        >
          <Home className="w-5 h-5" />
          <span className="text-xs font-medium">ראשי</span>
        </button>
        <button 
          onClick={() => onNavigate("EVENTS")}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 ${currentScreen === "EVENTS" || currentScreen === "DETAILS" || currentScreen === "CONFIRMATION" ? "text-primary" : "text-gray-400"}`}
        >
          <List className="w-5 h-5" />
          <span className="text-xs font-medium">אירועים</span>
        </button>
        <button 
          onClick={() => onNavigate("AI")}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 ${currentScreen === "AI" ? "text-primary" : "text-gray-400"}`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-xs font-medium">עוזר חכם</span>
        </button>
      </div>
    </nav>
  );
}
