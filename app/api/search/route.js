import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { from, to, date, type = 'Flight', guests = 1 } = body;

    if (!to) {
      return NextResponse.json({ success: false, message: 'Destination is required' }, { status: 400 });
    }

    const db = getDb();

    // Search matching packages
    const packages = db.prepare(`
      SELECT * FROM packages 
      WHERE destination LIKE ? OR state LIKE ? OR title LIKE ?
      ORDER BY rating DESC
      LIMIT 5
    `).all(`%${to}%`, `%${to}%`, `%${to}%`);

    const results = packages.map(p => ({
      ...p,
      highlights: p.highlights ? p.highlights.split('|') : [],
      flights_included: Boolean(p.flights_included),
      hotels_included: Boolean(p.hotels_included),
      meals_included: Boolean(p.meals_included),
    }));

    return NextResponse.json({
      success: true,
      query: { from, to, date, type, guests },
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
