import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_PATH = path.join(process.cwd(), 'data', 'indiayatra.db');

// ensure data directory exists
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

let _db = null;

export function getDb() {
  if (_db) return _db;
  _db = new Database(DB_PATH);
  _db.pragma('journal_mode = WAL');
  initDb(_db);
  return _db;
}

function initDb(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS destinations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      state TEXT NOT NULL,
      category TEXT NOT NULL,
      image TEXT NOT NULL,
      rating REAL DEFAULT 4.5,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      destination TEXT NOT NULL,
      state TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      duration TEXT NOT NULL,
      rating REAL DEFAULT 4.5,
      reviews INTEGER DEFAULT 0,
      image TEXT NOT NULL,
      tag TEXT,
      flights_included INTEGER DEFAULT 0,
      hotels_included INTEGER DEFAULT 1,
      meals_included INTEGER DEFAULT 0,
      description TEXT,
      highlights TEXT
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      package_id INTEGER,
      from_city TEXT,
      to_city TEXT,
      travel_date TEXT,
      guests INTEGER DEFAULT 1,
      status TEXT DEFAULT 'pending',
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Seed if empty
  const destCount = db.prepare('SELECT COUNT(*) as c FROM destinations').get();
  if (destCount.c === 0) seedDestinations(db);

  const pkgCount = db.prepare('SELECT COUNT(*) as c FROM packages').get();
  if (pkgCount.c === 0) seedPackages(db);
}

function seedDestinations(db) {
  const insert = db.prepare(`
    INSERT INTO destinations (name, state, category, image, rating, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const destinations = [
    ['Goa', 'Goa', 'Beach', 'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?w=400&h=400&fit=crop', 4.8, 'Sun-kissed beaches, Portuguese heritage & vibrant nightlife'],
    ['Taj Mahal, Agra', 'Uttar Pradesh', 'Heritage', 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=400&fit=crop', 4.9, 'The iconic monument of eternal love, a UNESCO World Heritage Site'],
    ['Kerala Backwaters', 'Kerala', 'Nature', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=400&fit=crop', 4.7, 'Serene houseboat cruise through lush green backwaters'],
    ['Jaipur', 'Rajasthan', 'Heritage', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&h=400&fit=crop', 4.6, 'The Pink City with magnificent forts, palaces & vibrant bazaars'],
    ['Manali', 'Himachal Pradesh', 'Adventure', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&h=400&fit=crop', 4.8, 'Snow-capped mountains, adventure sports & breathtaking valleys'],
    ['Varanasi', 'Uttar Pradesh', 'Spiritual', 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=400&h=400&fit=crop', 4.5, 'Ancient spiritual city on the banks of the holy Ganga'],
    ['Andaman Islands', 'Andaman & Nicobar', 'Beach', 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400&h=400&fit=crop', 4.9, 'Crystal-clear waters, pristine beaches & vibrant coral reefs'],
    ['Leh-Ladakh', 'Jammu & Kashmir', 'Adventure', 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=400&h=400&fit=crop', 4.9, 'Dramatic high-altitude landscapes, monasteries & ancient culture'],
    ['Rishikesh', 'Uttarakhand', 'Adventure', 'https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?w=400&h=400&fit=crop', 4.6, 'Yoga capital of the world with thrilling river rafting'],
    ['Rann of Kutch', 'Gujarat', 'Nature', 'https://images.unsplash.com/photo-1609766857163-82a91efdc060?w=400&h=400&fit=crop', 4.7, 'Salt desert stretching endlessly under a sea of stars'],
  ];

  const insertMany = db.transaction((rows) => rows.forEach(r => insert.run(...r)));
  insertMany(destinations);
}

function seedPackages(db) {
  const insert = db.prepare(`
    INSERT INTO packages (title, destination, state, category, price, duration, rating, reviews, image, tag, flights_included, hotels_included, meals_included, description, highlights)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const packages = [
    ['Goa Beach Paradise', 'Goa', 'Goa', 'Beach', 15999, '5 Days / 4 Nights', 4.8, 312, 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=400&fit=crop', 'BESTSELLER', 0, 1, 1, 'Experience the best of Goa — golden beaches, Portuguese architecture, fresh seafood, and vibrant nightlife. Perfect for couples & groups.', 'Baga Beach|Basilica of Bom Jesus|Dudhsagar Falls|Spice Plantation Tour|Night Market'],
    ['Royal Rajasthan Tour', 'Jaipur', 'Rajasthan', 'Heritage', 24999, '7 Days / 6 Nights', 4.7, 245, 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&h=400&fit=crop', 'POPULAR', 0, 1, 1, 'Explore the majestic forts and palaces of the Pink City. Visit Udaipur, Jodhpur, and Jaisalmer on this royal heritage circuit.', 'Amber Fort|City Palace|Mehrangarh Fort|Jaisalmer Desert Safari|Lake Pichola Boat Ride'],
    ['Kerala Backwaters Bliss', 'Alleppey', 'Kerala', 'Nature', 18999, '6 Days / 5 Nights', 4.9, 198, 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&h=400&fit=crop', 'POPULAR', 0, 1, 1, 'Drift through emerald backwaters on a traditional houseboat, explore spice gardens, and rejuvenate with authentic Ayurvedic treatments.', 'Alleppey Houseboat|Munnar Tea Gardens|Periyar Wildlife|Ayurvedic Spa|Kathakali Show'],
    ['Leh-Ladakh Adventure', 'Leh', 'Jammu & Kashmir', 'Adventure', 32999, '8 Days / 7 Nights', 4.9, 178, 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=600&h=400&fit=crop', 'ADVENTURE', 1, 1, 1, 'Conquer the world highest motorable road, explore ancient monasteries, and marvel at the lunar landscape of Ladakh.', 'Pangong Tso Lake|Khardung La Pass|Thiksey Monastery|Nubra Valley|Zanskar River Rafting'],
    ['Andaman Island Escape', 'Port Blair', 'Andaman & Nicobar', 'Beach', 28999, '6 Days / 5 Nights', 4.8, 156, 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&h=400&fit=crop', 'TRENDING', 1, 1, 0, 'Discover untouched beaches, go scuba diving in Havelock, and explore the historic Cellular Jail. A tropical paradise awaits.', 'Radhanagar Beach|Scuba Diving Havelock|Cellular Jail|Neil Island|Water Sports'],
    ['Manali Snow Retreat', 'Manali', 'Himachal Pradesh', 'Adventure', 16999, '5 Days / 4 Nights', 4.7, 289, 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop', 'POPULAR', 0, 1, 1, 'Experience snow-capped Himalayas, go skiing at Solang Valley, and enjoy the scenic Rohtang Pass with amazing valley views.', 'Rohtang Pass|Solang Valley Skiing|Old Manali|Hadimba Temple|River Rafting Beas'],
    ['Varanasi Spiritual Journey', 'Varanasi', 'Uttar Pradesh', 'Spiritual', 12999, '4 Days / 3 Nights', 4.6, 134, 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=600&h=400&fit=crop', 'SPIRITUAL', 0, 1, 1, 'Walk through one of the world oldest living cities. Experience the divine Ganga Aarti, sunrise boat ride, and ancient temples.', 'Ganga Aarti Ceremony|Sunrise Boat Ride|Sarnath Buddhist Site|Kashi Vishwanath Temple|Local Street Food Tour'],
    ['Rishikesh Yoga & Adventure', 'Rishikesh', 'Uttarakhand', 'Adventure', 14999, '5 Days / 4 Nights', 4.8, 201, 'https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?w=600&h=400&fit=crop', 'TRENDING', 0, 1, 1, 'Combine spiritual awakening with adrenaline rush. Yoga at sunrise, white-water rafting, bungee jumping and camping by the Ganges.', 'Ganga Rafting|Bungee Jumping|Neer Gaddu Waterfall|Beatles Ashram|Sunrise Yoga Sessions'],
  ];

  const insertMany = db.transaction((rows) => rows.forEach(r => insert.run(...r)));
  insertMany(packages);
}
