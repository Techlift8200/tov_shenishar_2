import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { BottomNav } from "./components/BottomNav";
import { Home } from "./components/Home";
import { EventsList } from "./components/EventsList";
import { EventDetails } from "./components/EventDetails";
import { Confirmation } from "./components/Confirmation";
import { AIAssistant } from "./components/AIAssistant";
import { events } from "./data";

export type Screen = "HOME" | "EVENTS" | "DETAILS" | "AI" | "CONFIRMATION";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("HOME");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectionData, setSelectionData] = useState<any>(null);

  // Scroll to top on screen change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentScreen]);

  const navigate = (screen: string) => {
    setCurrentScreen(screen as Screen);
    if (screen !== "DETAILS" && screen !== "CONFIRMATION") {
      setSelectedEventId(null);
      setSelectionData(null);
    }
  };

  const handleSelectEvent = (eventId: string) => {
    setSelectedEventId(eventId);
    setCurrentScreen("DETAILS");
  };

  const handleConfirm = (data: any) => {
    setSelectionData(data);
    setCurrentScreen("CONFIRMATION");
  };

  const selectedEvent = events.find(e => e.id === selectedEventId);

  return (
    <div className="min-h-screen bg-background font-sans text-gray-900" dir="rtl">
      <Header onNavigate={navigate} />
      
      <main className="w-full">
        {currentScreen === "HOME" && (
          <Home 
            onNavigate={navigate} 
            onSelectEvent={handleSelectEvent}
            recentEvents={events}
          />
        )}
        
        {currentScreen === "EVENTS" && (
          <EventsList 
            events={events}
            onSelectEvent={handleSelectEvent}
          />
        )}

        {currentScreen === "DETAILS" && selectedEvent && (
          <EventDetails 
            event={selectedEvent}
            onBack={() => setCurrentScreen("EVENTS")}
            onConfirm={handleConfirm}
          />
        )}

        {currentScreen === "CONFIRMATION" && selectedEvent && selectionData && (
          <Confirmation 
            event={selectedEvent}
            selectionData={selectionData}
            onNavigate={navigate}
          />
        )}

        {currentScreen === "AI" && (
          <AIAssistant onSelectEvent={handleSelectEvent} />
        )}
      </main>

      <BottomNav currentScreen={currentScreen} onNavigate={navigate} />
    </div>
  );
}
