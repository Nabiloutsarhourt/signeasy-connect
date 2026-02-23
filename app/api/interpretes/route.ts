import { NextResponse } from 'next/server';
import { db } from '@/db';
import { interpretes } from '@/db/schema';
import { eq, like, or } from 'drizzle-orm';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');
  const specialite = searchParams.get('specialite');

  try {
    let query = db.select().from(interpretes);
    
    // Note: In a real app with proper JSON querying in SQLite, we'd use JSON functions.
    // For simplicity here, we fetch all and filter if needed, or use basic LIKE.
    const allInterpretes = await query;
    
    let filtered = allInterpretes;
    
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(i => 
        i.name.toLowerCase().includes(s) || 
        i.specialties.some(spec => spec.toLowerCase().includes(s))
      );
    }
    
    if (specialite) {
      const s = specialite.toLowerCase();
      filtered = filtered.filter(i => 
        i.specialties.some(spec => spec.toLowerCase() === s)
      );
    }

    return NextResponse.json(filtered);
  } catch (error) {
    console.error('Error fetching interpretes:', error);
    return NextResponse.json({ error: 'Failed to fetch interpretes' }, { status: 500 });
  }
}
