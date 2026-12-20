import { NextResponse } from 'next/server';
import { getRoomsState } from '@/lib/hotelStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const rooms = await getRoomsState();
    return NextResponse.json({ rooms }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Unable to load room availability.' }, { status: 500 });
  }
}
