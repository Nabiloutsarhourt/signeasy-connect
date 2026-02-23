import { NextResponse } from 'next/server';
import { db } from '@/db';
import { sessions, interpretes } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';

export async function GET(request: Request) {
  try {
    // In a real app, we'd get the client_id from the session/auth
    const clientId = 1; 

    const userSessions = await db
      .select({
        session: sessions,
        interprete: interpretes,
      })
      .from(sessions)
      .innerJoin(interpretes, eq(sessions.interpreteId, interpretes.id))
      .where(eq(sessions.clientId, clientId))
      .orderBy(desc(sessions.date));

    return NextResponse.json(userSessions);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
  }
}
