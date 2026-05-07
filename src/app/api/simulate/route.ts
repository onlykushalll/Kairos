import { NextResponse } from 'next/server';
import { StoichiometryEngine } from '@/lib/chemistry/engine';
import type {
  ChemicalData,
  ContentEntry,
  ReactionData,
} from '@/lib/chemistry/engine';

interface SimulateRequest {
  chemicals: ChemicalData[];
  reactions: ReactionData[];
  contents: ContentEntry[];
  containerVolume?: number;
}

// POST /api/simulate — simulate reaction in a container
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SimulateRequest;
    const { chemicals, reactions, contents, containerVolume = 250 } = body;

    if (!chemicals || !reactions || !contents) {
      return NextResponse.json(
        { error: 'Missing required fields: chemicals, reactions, contents' },
        { status: 400 },
      );
    }

    const engine = new StoichiometryEngine(chemicals, reactions);
    const reaction = engine.findReaction(contents);

    if (!reaction) {
      return NextResponse.json({
        hasReaction: false,
        mixture: engine.calculateMixture(contents, 25, containerVolume),
      });
    }

    const result = engine.calculateReaction(reaction, contents, containerVolume);
    return NextResponse.json({
      hasReaction: true,
      result,
      mixture: engine.calculateMixture(contents, 25, containerVolume),
    });
  } catch (error) {
    console.error('Simulation failed:', error);
    return NextResponse.json(
      { error: 'Simulation failed' },
      { status: 500 },
    );
  }
}
