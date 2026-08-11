import { ArrowLeft, Sparkles, MapPin, Clock } from "lucide-react";
import { EventListing } from "../data";

interface HomeProps {
  onNavigate: (screen: string) => void;
  onSelectEvent: (eventId: string) => void;
  recentEvents: EventListing[];
}

export function Home({ onNavigate, onSelectEvent, recentEvents }: HomeProps) {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="bg-surface pt-12 pb-16 px-4 text-center rounded-b-3xl shadow-sm">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          אוכל טוב לא <span className="text-secondary">צריך להיזרק</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-lg mx-auto mb-8 leading-relaxed">
          מחברים בין אוכל שנשאר מאירועים לבין אנשים שזקוקים לו — לפני שהוא נזרק. 
          מצאו אוכל איכותי זמין לאיסוף באזורכם.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
          <button 
            onClick={() => onNavigate("EVENTS")}
            className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-medium py-3 px-8 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
          >
            למציאת אוכל זמין
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onNavigate("AI")}
            className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-8 rounded-full shadow-sm border border-gray-200 transition-all flex items-center justify-center gap-2"
          >
            עזרה בבחירה עם AI
            <Sparkles className="w-5 h-5 text-secondary" />
          </button>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10 text-gray-800">איך זה עובד?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold text-primary">1</div>
            <h3 className="font-bold text-lg mb-2">מוצאים אירוע</h3>
            <p className="text-gray-500 text-sm">מחפשים אירוע קרוב שמציע אוכל שנשאר.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold text-primary">2</div>
            <h3 className="font-bold text-lg mb-2">בוחרים את האוכל</h3>
            <p className="text-gray-500 text-sm">בוחרים מנות ספציפיות או מארז הפתעה.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold text-primary">3</div>
            <h3 className="font-bold text-lg mb-2">מקבלים אישור ואוספים</h3>
            <p className="text-gray-500 text-sm">מגיעים לאסוף את האוכל בזמן שהוגדר.</p>
          </div>
        </div>
        
        <div className="mt-8 bg-orange-50 border border-orange-100 rounded-xl p-4 text-center">
          <p className="text-sm text-orange-800">
            <strong>הערה:</strong> אפליקציה זו מציגה נתוני הדגמה בלבד ואינה שומרת מידע אישי.
          </p>
        </div>
      </section>

      {/* Preview Events */}
      <section className="pb-16 px-4 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">הזדמנויות אחרונות</h2>
          <button 
            onClick={() => onNavigate("EVENTS")}
            className="text-primary font-medium hover:text-primary-dark text-sm flex items-center gap-1"
          >
            לכל האירועים
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentEvents.slice(0, 3).map(event => (
            <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-40 bg-gray-200 relative">
                <img src={event.image} alt={event.type} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-secondary">
                  {event.status}
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{event.type}</h3>
                  <span className="bg-surface text-primary-dark px-2 py-0.5 rounded text-xs font-medium">{event.foodCategory}</span>
                </div>
                <div className="space-y-1 mb-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span>{event.area}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>איסוף עד {event.pickupTime}</span>
                  </div>
                </div>
                <button 
                  onClick={() => onSelectEvent(event.id)}
                  className="w-full py-2 bg-gray-50 hover:bg-gray-100 text-gray-800 font-medium rounded-lg transition-colors border border-gray-200"
                >
                  צפה בפרטים
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
