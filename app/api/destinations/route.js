import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    const db = getDb();
    let query = 'SELECT * FROM destinations';
    const params = [];

    if (category && category !== 'All') {
      query += ' WHERE category = ?';
      params.push(category);
    }

    query += ' ORDER BY rating DESC';
    const destinations = db.prepare(query).all(...params);

    return NextResponse.json({ success: true, data: destinations });
  } catch (error) {
    console.error('Destinations API error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
