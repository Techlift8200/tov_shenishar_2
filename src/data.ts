export interface Dish {
  id: string;
  name: string;
}

export interface EventListing {
  id: string;
  type: string; // חתונה, בר מצווה, etc.
  area: string; // תל אביב, etc.
  pickupTime: string; // 23:00
  portions: number;
  foodCategory: "בשרי" | "חלבי" | "צמחוני" | "מעורב";
  kosherStatus: string;
  isVegetarianAvailable: boolean;
  image: string;
  description: string;
  dishes: Dish[];
  status: "זמין עכשיו" | "נותרו מנות אחרונות" | string;
}

export const events: EventListing[] = [
  {
    id: "e1",
    type: "חתונה",
    area: "תל אביב",
    pickupTime: "23:00",
    portions: 15,
    foodCategory: "בשרי",
    kosherStatus: "כשר",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&auto=format&fit=crop&q=60",
    description: "אוכל בשרי איכותי שנשאר מחתונת צהריים. כולל תוספות חמות וסלטים.",
    dishes: [
      { id: "d1", name: "עוף בתנור ברוטב סילאן" },
      { id: "d2", name: "אורז עם ירקות שורש" },
      { id: "d3", name: "תפוחי אדמה אפויים" },
      { id: "d4", name: "סלט ירוק עם פקאנים" },
    ],
    status: "זמין עכשיו"
  },
  {
    id: "e2",
    type: "בר מצווה",
    area: "רמת גן",
    pickupTime: "22:30",
    portions: 12,
    foodCategory: "בשרי",
    kosherStatus: "כשר",
    isVegetarianAvailable: false,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=60",
    description: "מנות עיקריות בשר מעולות ושלל תוספות שנשארו מבר מצווה.",
    dishes: [
      { id: "d1", name: "קציצות בקר ברוטב עגבניות" },
      { id: "d2", name: "קוסקוס" },
      { id: "d3", name: "ירקות מבושלים" },
    ],
    status: "נותרו מנות אחרונות"
  },
  {
    id: "e3",
    type: "ברית",
    area: "פתח תקווה",
    pickupTime: "15:00",
    portions: 25,
    foodCategory: "חלבי",
    kosherStatus: "כשר למהדרין",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop&q=60",
    description: "אירוע בוקר שהסתיים ויש שפע של מאפים, סלטים ופסטות.",
    dishes: [
      { id: "d1", name: "לזניה גבינות" },
      { id: "d2", name: "קיש בטטה" },
      { id: "d3", name: "סלט יווני" },
      { id: "d4", name: "פלטת גבינות" },
    ],
    status: "זמין עכשיו"
  },
  {
    id: "e4",
    type: "כנס חברה",
    area: "ירושלים",
    pickupTime: "16:30",
    portions: 8,
    foodCategory: "צמחוני",
    kosherStatus: "כשר",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format&fit=crop&q=60",
    description: "כריכים מגוונים וסלטים טריים שנשארו מכנס הייטק.",
    dishes: [
      { id: "d1", name: "כריך חביתה וירקות" },
      { id: "d2", name: "כריך טבעוני (טופו)" },
      { id: "d3", name: "סלט פסטה קר" },
    ],
    status: "איסוף עד 16:30"
  },
  {
    id: "e5",
    type: "חתונה",
    area: "חיפה",
    pickupTime: "00:00",
    portions: 30,
    foodCategory: "בשרי",
    kosherStatus: "לא כשר",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=60",
    description: "מגוון מנות מעולות כולל פירות ים ובשרים מהאירוע.",
    dishes: [
      { id: "d1", name: "פילה בקר" },
      { id: "d2", name: "שיפודי פרגית" },
      { id: "d3", name: "שרימפס ברוטב חמאה ושום" },
      { id: "d4", name: "אנטיפסטי" },
    ],
    status: "זמין עכשיו"
  },
  {
    id: "e6",
    type: "בת מצווה",
    area: "ראשון לציון",
    pickupTime: "22:00",
    portions: 4,
    foodCategory: "חלבי",
    kosherStatus: "כשר",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop&q=60",
    description: "שאריות קלות של פיצות ופוקאצ'ות ודוכני מתוקים.",
    dishes: [
      { id: "d1", name: "משולשי פיצה מרגריטה" },
      { id: "d2", name: "פוקאצ'ה עם ירקות" },
      { id: "d3", name: "קינוחי כוסות (שוקולד ווניל)" },
    ],
    status: "נותרו מנות אחרונות"
  },
  {
    id: "e7",
    type: "אירוע חברה",
    area: "הרצליה",
    pickupTime: "20:30",
    portions: 50,
    foodCategory: "מעורב",
    kosherStatus: "כשר",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&auto=format&fit=crop&q=60",
    description: "האפי האוור שהסתיים, נותרו המון נשנושים ומנות ביס אסיאתיות.",
    dishes: [
      { id: "d1", name: "סושי (צמחוני ודגים)" },
      { id: "d2", name: "אגרול ירקות" },
      { id: "d3", name: "נודלס מוקפץ" },
    ],
    status: "זמין עכשיו"
  },
  {
    id: "e8",
    type: "ברית",
    area: "באר שבע",
    pickupTime: "14:00",
    portions: 10,
    foodCategory: "בשרי",
    kosherStatus: "כשר למהדרין",
    isVegetarianAvailable: false,
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&auto=format&fit=crop&q=60",
    description: "מנות בשר עשירות כולל אסאדו מתחתית הסיר.",
    dishes: [
      { id: "d1", name: "אסאדו בבישול ארוך" },
      { id: "d2", name: "תפוחי אדמה" },
      { id: "d3", name: "אורז לבן" },
    ],
    status: "איסוף עד 14:00"
  },
  {
    id: "e9",
    type: "חתונה",
    area: "רחובות",
    pickupTime: "23:30",
    portions: 20,
    foodCategory: "צמחוני",
    kosherStatus: "כשר",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1498837167922-41c46b66432b?w=800&auto=format&fit=crop&q=60",
    description: "חתונה טבעונית, אוכל טעים ומזין לחלוטין ללא רכיבים מהחי.",
    dishes: [
      { id: "d1", name: "קציצות עדשים" },
      { id: "d2", name: "תבשיל קארי וירקות" },
      { id: "d3", name: "אורז בסמטי" },
      { id: "d4", name: "סלט שורשים אסיאתי" },
    ],
    status: "זמין עכשיו"
  },
  {
    id: "e10",
    type: "כנס",
    area: "נתניה",
    pickupTime: "17:00",
    portions: 5,
    foodCategory: "חלבי",
    kosherStatus: "כשר",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=60",
    description: "כיבוד של סוף כנס. נשארו מספר מגשי פירות ומאפים מתוקים.",
    dishes: [
      { id: "d1", name: "מגש פירות חתוכים" },
      { id: "d2", name: "רוגלך וקרואסונים" },
    ],
    status: "נותרו מנות אחרונות"
  },
  {
    id: "e11",
    type: "חתונה",
    area: "כפר סבא",
    pickupTime: "23:45",
    portions: 18,
    foodCategory: "בשרי",
    kosherStatus: "לא כשר",
    isVegetarianAvailable: false,
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&auto=format&fit=crop&q=60",
    description: "סטייקים ואוכל עשיר מחתונת ערב, נשאר אוכל במצב מצוין.",
    dishes: [
      { id: "d1", name: "סטייק אנטריקוט פרוס" },
      { id: "d2", name: "פירה תפוחי אדמה חלבי" },
      { id: "d3", name: "שעועית ירוקה מוקפצת" },
    ],
    status: "זמין עכשיו"
  },
  {
    id: "e12",
    type: "בר מצווה",
    area: "ירושלים",
    pickupTime: "21:30",
    portions: 8,
    foodCategory: "בשרי",
    kosherStatus: "כשר למהדרין",
    isVegetarianAvailable: true,
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&auto=format&fit=crop&q=60",
    description: "אוכל ביתי וחם שנשאר מאירוע משפחתי.",
    dishes: [
      { id: "d1", name: "צלי בקר" },
      { id: "d2", name: "שניצלונים" },
      { id: "d3", name: "פסטה ברוטב עגבניות" },
      { id: "d4", name: "סלט כרוב" },
    ],
    status: "זמין עכשיו"
  }
];
