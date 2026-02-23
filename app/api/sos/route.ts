import { NextResponse } from 'next/server';
import { db } from '@/db';
import { interpretes, sessions } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { context, mode } = body;

    // Simulate finding an available interpreter
    const availableInterpretes = await db
      .select()
      .from(interpretes)
      .where(eq(interpretes.available, true));

    if (availableInterpretes.length === 0) {
      return NextResponse.json({ error: 'Aucun interprète disponible pour le moment.' }, { status: 404 });
    }

    // Pick a random available interpreter
    const selectedInterprete = availableInterpretes[Math.floor(Math.random() * availableInterpretes.length)];

    // Create a new session
    const newSession = await db.insert(sessions).values({
      clientId: 1, // Mock client ID
      interpreteId: selectedInterprete.id,
      date: new Date().toISOString(),
      duration: 0,
      price: 0,
      mode: mode === 'visio' ? 'Visio' : 'Présentiel',
      status: 'pending',
    }).returning();

    return NextResponse.json({
      message: 'Un interprète a accepté votre demande.',
      session: newSession[0],
      interprete: selectedInterprete,
    });
  } catch (error) {
    console.error('Error processing SOS:', error);
    return NextResponse.json({ error: 'Failed to process SOS request' }, { status: 500 });
  }
}
