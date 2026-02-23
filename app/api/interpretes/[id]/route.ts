import { NextResponse } from 'next/server';
import { db } from '@/db';
import { interpretes } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const interpreteId = parseInt(id, 10);
    
    if (isNaN(interpreteId)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const result = await db.select().from(interpretes).where(eq(interpretes.id, interpreteId)).limit(1);
    
    if (result.length === 0) {
      return NextResponse.json({ error: 'Interprete not found' }, { status: 404 });
    }

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error('Error fetching interprete:', error);
    return NextResponse.json({ error: 'Failed to fetch interprete' }, { status: 500 });
  }
}
