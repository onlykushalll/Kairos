import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET /api/chemicals — return all chemicals
export async function GET() {
  try {
    const chemicals = await db.chemical.findMany({
      orderBy: { category: 'asc' },
    });
    return NextResponse.json(chemicals);
  } catch (error) {
    console.error('Failed to fetch chemicals:', error);
    return NextResponse.json(
      { error: 'Failed to fetch chemicals' },
      { status: 500 },
    );
  }
}
