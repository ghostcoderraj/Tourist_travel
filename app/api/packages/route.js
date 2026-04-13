import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const maxPrice = searchParams.get('maxPrice');
    const minPrice = searchParams.get('minPrice');
    const search = searchParams.get('search');

    const db = getDb();
    let query = 'SELECT * FROM packages WHERE 1=1';
    const params = [];

    if (category && category !== 'All') {
      query += ' AND category = ?';
      params.push(category);
    }
    if (minPrice) {
      query += ' AND price >= ?';
      params.push(Number(minPrice));
    }
    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(Number(maxPrice));
    }
    if (search) {
      query += ' AND (title LIKE ? OR destination LIKE ? OR state LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    query += ' ORDER BY rating DESC, reviews DESC';
    const packages = db.prepare(query).all(...params);

    // Parse highlights from pipe-separated string
    const result = packages.map(p => ({
      ...p,
      highlights: p.highlights ? p.highlights.split('|') : [],
      flights_included: Boolean(p.flights_included),
      hotels_included: Boolean(p.hotels_included),
      meals_included: Boolean(p.meals_included),
    }));

    return NextResponse.json({ success: true, data: result, total: result.length });
  } catch (error) {
    console.error('Packages API error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
