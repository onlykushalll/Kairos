import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET /api/reactions — return all reactions with their reactants and products
export async function GET() {
  try {
    const reactions = await db.reaction.findMany({
      include: {
        reactants: { include: { chemical: true } },
        products: { include: { chemical: true } },
      },
      orderBy: { name: 'asc' },
    });
    return NextResponse.json(reactions);
  } catch (error) {
    console.error('Failed to fetch reactions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reactions' },
      { status: 500 },
    );
  }
}
