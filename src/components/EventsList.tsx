import { useState, useMemo } from "react";
import { Filter, MapPin, Clock, Utensils, X } from "lucide-react";
import { EventListing } from "../data";

interface EventsListProps {
  events: EventListing[];
  onSelectEvent: (eventId: string) => void;
}

export function EventsList({ events, onSelectEvent }: EventsListProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    kosherOnly: false,
    meat: false,
    dairy: false,
    vegetarian: false,
  });

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (filters.kosherOnly && event.kosherStatus === "לא כשר") return false;
      if (filters.meat && event.foodCategory !== "בשרי" && event.foodCategory !== "מעורב") return false;
      if (filters.dairy && event.foodCategory !== "חלבי" && event.foodCategory !== "מעורב") return false;
      if (filters.vegetarian && !event.isVegetarianAvailable && event.foodCategory !== "צמחוני") return false;
      return true;
    }).sort((a, b) => {
      // Simple sort by pickup time urgency (assuming HH:MM format today)
      // For demo, just sort "זמין עכשיו" first, then by time string
      if (a.status === "זמין עכשיו" && b.status !== "זמין עכשיו") return -1;
      if (b.status === "זמין עכשיו" && a.status !== "זמין עכשיו") return 1;
      if (a.status === "נותרו מנות אחרונות" && b.status !== "נותרו מנות אחרונות") return -1;
      if (b.status === "נותרו מנות אחרונות" && a.status !== "נותרו מנות אחרונות") return 1;
      return a.pickupTime.localeCompare(b.pickupTime);
    });
  }, [events, filters]);

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  const clearFilters = () => {
    setFilters({
      kosherOnly: false,
      meat: false,
      dairy: false,
      vegetarian: false,
    });
    setShowFilters(false);
  };

  return (
    <div className="pb-24 max-w-4xl mx-auto px-4 pt-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">אירועים פעילים</h1>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-colors ${showFilters || activeFiltersCount > 0 ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
        >
          <Filter className="w-4 h-4" />
          <span>סינון</span>
          {activeFiltersCount > 0 && (
            <span className="bg-white text-primary w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {showFilters && (
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6 animate-in slide-in-from-top-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">אפשרויות סינון</h3>
            <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-700">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex flex-wrap gap-3 mb-6">
            <label className="flex items-center gap-2 cursor-pointer bg-surface px-4 py-2 rounded-full border border-gray-200 has-[:checked]:border-primary has-[:checked]:bg-primary/10 transition-colors">
              <input 
                type="checkbox" 
                checked={filters.kosherOnly}
                onChange={(e) => setFilters({...filters, kosherOnly: e.target.checked})}
                className="w-4 h-4 text-primary accent-primary" 
              />
              <span className="text-sm font-medium">כשר בלבד</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer bg-surface px-4 py-2 rounded-full border border-gray-200 has-[:checked]:border-primary has-[:checked]:bg-primary/10 transition-colors">
              <input 
                type="checkbox" 
                checked={filters.meat}
                onChange={(e) => setFilters({...filters, meat: e.target.checked})}
                className="w-4 h-4 text-primary accent-primary" 
              />
              <span className="text-sm font-medium">בשרי</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer bg-surface px-4 py-2 rounded-full border border-gray-200 has-[:checked]:border-primary has-[:checked]:bg-primary/10 transition-colors">
              <input 
                type="checkbox" 
                checked={filters.dairy}
                onChange={(e) => setFilters({...filters, dairy: e.target.checked})}
                className="w-4 h-4 text-primary accent-primary" 
              />
              <span className="text-sm font-medium">חלבי</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer bg-surface px-4 py-2 rounded-full border border-gray-200 has-[:checked]:border-primary has-[:checked]:bg-primary/10 transition-colors">
              <input 
                type="checkbox" 
                checked={filters.vegetarian}
                onChange={(e) => setFilters({...filters, vegetarian: e.target.checked})}
                className="w-4 h-4 text-primary accent-primary" 
              />
              <span className="text-sm font-medium">צמחוני</span>
            </label>
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <span className="text-sm text-gray-500">נמצאו {filteredEvents.length} תוצאות</span>
            <div className="flex gap-3">
              <button 
                onClick={clearFilters}
                className="text-gray-500 text-sm hover:text-gray-800 font-medium px-4 py-2"
              >
                ניקוי סינון
              </button>
              <button 
                onClick={() => setShowFilters(false)}
                className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800"
              >
                הצגת תוצאות
              </button>
            </div>
          </div>
        </div>
      )}

      {filteredEvents.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 text-center">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <Utensils className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold mb-2">לא מצאנו אירועים</h3>
          <p className="text-gray-500 mb-6">לא מצאנו כרגע אירועים שמתאימים לסינון שבחרתם.</p>
          <button 
            onClick={clearFilters}
            className="bg-primary hover:bg-primary-dark text-white font-medium py-2 px-6 rounded-full shadow-sm transition-colors"
          >
            ניקוי סינון
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map(event => (
            <div key={event.id} className="bg-white flex flex-col sm:flex-row rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-full sm:w-2/5 h-48 sm:h-auto relative shrink-0">
                <img src={event.image} alt={event.type} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-secondary shadow-sm">
                  {event.status}
                </div>
              </div>
              <div className="p-5 flex flex-col justify-between w-full">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-xl">{event.type}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="bg-surface text-primary-dark px-2 py-0.5 rounded text-xs font-medium">{event.foodCategory}</span>
                    <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-medium">{event.kosherStatus}</span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 shrink-0 text-gray-400" />
                      <span className="truncate">{event.area}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 shrink-0 text-gray-400" />
                      <span>איסוף עד {event.pickupTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Utensils className="w-4 h-4 shrink-0 text-gray-400" />
                      <span>כ-{event.portions} מנות זמינות</span>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => onSelectEvent(event.id)}
                  className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-primary-dark font-semibold rounded-xl transition-colors border border-gray-200"
                >
                  צפה בפרטים
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
