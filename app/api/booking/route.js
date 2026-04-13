import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, packageId, fromCity, toCity, travelDate, guests } = body;

    if (!name || !email || !toCity) {
      return NextResponse.json({ success: false, message: 'Name, email, and destination are required' }, { status: 400 });
    }

    const db = getDb();
    const result = db.prepare(`
      INSERT INTO bookings (name, email, phone, package_id, from_city, to_city, travel_date, guests)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(name, email, phone || null, packageId || null, fromCity || null, toCity, travelDate || null, guests || 1);

    return NextResponse.json({
      success: true,
      message: 'Booking enquiry received! Our team will contact you within 24 hours.',
      bookingId: result.lastInsertRowid,
    });
  } catch (error) {
    console.error('Booking API error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const db = getDb();
    const bookings = db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all();
    return NextResponse.json({ success: true, data: bookings, total: bookings.length });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
