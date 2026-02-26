import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDb } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const user: any = await getUserFromToken();
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { currentPassword, newPassword } = await req.json();

        if (!currentPassword || !newPassword) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        const db = await getDb();
        const [users]: any = await db.query('SELECT * FROM users WHERE id = ?', [user.id]);
        
        if (users.length === 0) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        const dbUser = users[0];
        const isMatch = await bcrypt.compare(currentPassword, dbUser.password);

        if (!isMatch) {
            return NextResponse.json({ message: 'Current password incorrect' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await db.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, user.id]);

        return NextResponse.json({ message: 'Password changed successfully' }, { status: 200 });
    } catch (error: any) {
        console.error('Password change error:', error);
        return NextResponse.json({ message: 'Password change failed', error: error.message }, { status: 500 });
    }
}
