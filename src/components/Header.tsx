import { Leaf } from "lucide-react";

interface HeaderProps {
  onNavigate: (screen: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-surface/50 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <button 
          onClick={() => onNavigate("HOME")}
          className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight"
        >
          <Leaf className="w-6 h-6" />
          <span>טוב שנשאר</span>
        </button>
        
        <nav className="hidden md:flex items-center gap-6 font-medium text-gray-600">
          <button onClick={() => onNavigate("HOME")} className="hover:text-primary transition-colors">ראשי</button>
          <button onClick={() => onNavigate("EVENTS")} className="hover:text-primary transition-colors">אירועים</button>
          <button onClick={() => onNavigate("AI")} className="hover:text-primary transition-colors">עוזר אישי</button>
        </nav>
      </div>
    </header>
  );
}
