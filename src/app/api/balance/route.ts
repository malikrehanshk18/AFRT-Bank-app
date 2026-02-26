import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

export async function GET() {
    try {
        const user: any = await getUserFromToken();
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const db = await getDb();
        const [users]: any = await db.query('SELECT name, email, mobile, balance FROM users WHERE id = ?', [user.id]);
        
        if (users.length === 0) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        return NextResponse.json(users[0], { status: 200 });
    } catch (error: any) {
        console.error('Balance error:', error);
        return NextResponse.json({ message: 'Failed to fetch balance', error: error.message }, { status: 500 });
    }
}
