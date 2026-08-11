import { useState } from "react";
import { ArrowRight, MapPin, Clock, Utensils, AlertCircle, Check, Gift } from "lucide-react";
import { EventListing, Dish } from "../data";

interface EventDetailsProps {
  event: EventListing;
  onBack: () => void;
  onConfirm: (data: any) => void;
}

export function EventDetails({ event, onBack, onConfirm }: EventDetailsProps) {
  const [selectionType, setSelectionType] = useState<"none" | "surprise" | "specific">("none");
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [peopleCount, setPeopleCount] = useState<number>(2);

  const toggleDish = (dishId: string) => {
    setSelectedDishes(prev => 
      prev.includes(dishId) 
        ? prev.filter(id => id !== dishId)
        : [...prev, dishId]
    );
  };

  const handleConfirm = () => {
    if (selectionType === "surprise") {
      onConfirm({
        type: "surprise",
        peopleCount
      });
    } else if (selectionType === "specific" && selectedDishes.length > 0) {
      const dishes = event.dishes.filter(d => selectedDishes.includes(d.id));
      onConfirm({
        type: "specific",
        dishes,
        peopleCount
      });
    }
  };

  return (
    <div className="pb-24 max-w-2xl mx-auto md:py-8">
      <div className="bg-white md:rounded-3xl shadow-sm border-x border-b md:border border-gray-100 overflow-hidden">
        {/* Header Image & Back button */}
        <div className="relative h-64 md:h-80">
          <img src={event.image} alt={event.type} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          
          <button 
            onClick={onBack}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-2 rounded-full transition-colors"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
          
          <div className="absolute bottom-4 right-4 left-4 text-white">
            <div className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
              {event.status}
            </div>
            <h1 className="text-3xl font-bold mb-1">{event.type}</h1>
            <p className="text-white/90">{event.description}</p>
          </div>
        </div>

        <div className="p-6">
          {/* Quick Info Bar */}
          <div className="flex flex-wrap gap-4 p-4 bg-surface rounded-2xl mb-8 border border-gray-100">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs text-gray-500">אזור איסוף</div>
                <div className="font-medium">{event.area}</div>
              </div>
            </div>
            <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs text-gray-500">איסוף עד</div>
                <div className="font-medium text-secondary-dark">{event.pickupTime}</div>
              </div>
            </div>
            <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-primary" />
              <div>
                <div className="text-xs text-gray-500">כמות מוערכת</div>
                <div className="font-medium">{event.portions} מנות</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">{event.foodCategory}</span>
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">{event.kosherStatus}</span>
            {event.isVegetarianAvailable && (
              <span className="bg-green-50 text-green-700 border border-green-100 px-3 py-1 rounded-full text-sm font-medium">אפשרות לצמחוני</span>
            )}
          </div>

          <h2 className="text-xl font-bold mb-4">איך תרצו לאסוף?</h2>
          
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {/* Surprise Box Option */}
            <button 
              onClick={() => setSelectionType("surprise")}
              className={`text-right p-4 rounded-2xl border-2 transition-all ${selectionType === "surprise" ? "border-primary bg-primary/5" : "border-gray-100 hover:border-gray-200"}`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-xl ${selectionType === "surprise" ? "bg-primary text-white" : "bg-gray-100 text-gray-500"}`}>
                  <Gift className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg">קופסת הפתעה</h3>
              </div>
              <p className="text-sm text-gray-600">קבלו מבחר מנות בהתאם למה שנשאר באירוע.</p>
            </button>

            {/* Specific Dishes Option */}
            <button 
              onClick={() => setSelectionType("specific")}
              className={`text-right p-4 rounded-2xl border-2 transition-all ${selectionType === "specific" ? "border-primary bg-primary/5" : "border-gray-100 hover:border-gray-200"}`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-xl ${selectionType === "specific" ? "bg-primary text-white" : "bg-gray-100 text-gray-500"}`}>
                  <Utensils className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg">בחירת מנות</h3>
              </div>
              <p className="text-sm text-gray-600">בחרו את המנות שתרצו מתוך הרשימה הזמינה.</p>
            </button>
          </div>

          {/* Selection Forms */}
          {selectionType === "surprise" && (
            <div className="mb-8 animate-in slide-in-from-top-2">
              <h3 className="font-bold mb-3">לכמה אנשים?</h3>
              <div className="flex flex-wrap gap-3">
                {[1, 2, 4, 6].map(num => (
                  <button 
                    key={num}
                    onClick={() => setPeopleCount(num)}
                    className={`px-5 py-2.5 rounded-xl font-medium transition-colors ${peopleCount === num ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                  >
                    {num} {num === 1 ? "אדם" : "אנשים"}
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-3 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" />
                התכולה המדויקת תלויה במה שנשאר בפועל בסוף האירוע.
              </p>
            </div>
          )}

          {selectionType === "specific" && (
            <div className="mb-8 animate-in slide-in-from-top-2">
              <div className="flex justify-between items-end mb-4">
                <h3 className="font-bold text-lg">המנות הזמינות</h3>
                <span className="text-sm text-gray-500">{selectedDishes.length} נבחרו</span>
              </div>
              <div className="space-y-2 mb-6">
                {event.dishes.map(dish => (
                  <label key={dish.id} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${selectedDishes.includes(dish.id) ? "border-primary bg-primary/5" : "border-gray-100 hover:bg-gray-50"}`}>
                    <div className={`w-5 h-5 rounded flex items-center justify-center border ${selectedDishes.includes(dish.id) ? "bg-primary border-primary" : "border-gray-300"}`}>
                      {selectedDishes.includes(dish.id) && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span className="font-medium text-gray-800">{dish.name}</span>
                  </label>
                ))}
              </div>

              <h3 className="font-bold mb-3">כמות מבוקשת (אנשים)</h3>
              <div className="flex flex-wrap gap-3">
                {[1, 2, 4, 6].map(num => (
                  <button 
                    key={num}
                    disabled={num > event.portions}
                    onClick={() => setPeopleCount(num)}
                    className={`px-5 py-2.5 rounded-xl font-medium transition-colors ${num > event.portions ? "opacity-50 cursor-not-allowed bg-gray-50 text-gray-400" : peopleCount === num ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                  >
                    {num} {num === 1 ? "אדם" : "אנשים"}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-start gap-3 mb-8">
            <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
            <p className="text-sm text-orange-800">
              <strong>שימו לב:</strong> נתונים אלו הם לצורך הדגמה בלבד. לא יבוצע איסוף אמיתי ואין להגיע לכתובת.
            </p>
          </div>

          <button 
            disabled={selectionType === "none" || (selectionType === "specific" && selectedDishes.length === 0)}
            onClick={handleConfirm}
            className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white text-lg font-bold py-4 rounded-2xl shadow-sm transition-all"
          >
            אישור הבחירה
          </button>
        </div>
      </div>
    </div>
  );
}
