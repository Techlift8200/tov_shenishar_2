import { CheckCircle2, Calendar, MapPin, Clock, ArrowRight, Home } from "lucide-react";
import { EventListing } from "../data";

interface ConfirmationProps {
  event: EventListing;
  selectionData: any;
  onNavigate: (screen: string) => void;
}

export function Confirmation({ event, selectionData, onNavigate }: ConfirmationProps) {
  return (
    <div className="pb-24 max-w-md mx-auto px-4 pt-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">הבחירה שלכם נקלטה</h1>
        <p className="text-gray-600">האוכל שבחרתם נשמר עבורכם בגרסת ההדגמה.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-2 bg-primary"></div>
        
        <h3 className="font-bold text-lg mb-4 text-center">{event.type}</h3>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3 text-gray-700">
            <MapPin className="w-5 h-5 text-gray-400" />
            <span>{event.area}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Clock className="w-5 h-5 text-gray-400" />
            <span className="font-medium">איסוף עד: {event.pickupTime}</span>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <div className="text-sm text-gray-500 mb-1">הבחירה שלכם</div>
          <div className="font-bold mb-2">
            {selectionData.type === "surprise" ? "🎁 קופסת הפתעה" : "🍽️ בחירת מנות ספציפיות"}
            <span className="text-gray-500 font-normal text-sm mr-2">
              (ל-{selectionData.peopleCount} {selectionData.peopleCount === 1 ? "אדם" : "אנשים"})
            </span>
          </div>
          
          {selectionData.type === "specific" && selectionData.dishes && (
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mt-2">
              {selectionData.dishes.map((dish: any) => (
                <li key={dish.id}>{dish.name}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-8">
        <h4 className="font-bold text-orange-800 mb-1">חשוב להגיע לפני שעת האיסוף האחרונה</h4>
        <p className="text-sm text-orange-700">זו גרסת הדגמה, ולכן הבחירה אינה נשמרת לאחר סגירת האפליקציה.</p>
      </div>

      <div className="space-y-3">
        <button 
          onClick={() => onNavigate("EVENTS")}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-medium py-3.5 rounded-xl transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
          חזרה לרשימת האירועים
        </button>
        <button 
          onClick={() => onNavigate("HOME")}
          className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium py-3.5 rounded-xl transition-colors"
        >
          <Home className="w-5 h-5" />
          חזרה למסך הבית
        </button>
      </div>
    </div>
  );
}
