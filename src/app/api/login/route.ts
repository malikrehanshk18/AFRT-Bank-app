import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDb } from '@/lib/db';
import { generateToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
    try {
        const { identifier, password } = await req.json(); // identifier can be email or mobile

        if (!identifier || !password) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        const db = await getDb();
        const [users]: any = await db.query('SELECT * FROM users WHERE email = ? OR mobile = ? OR name = ?', [identifier, identifier, identifier]);
        
        if (users.length === 0) {
            return NextResponse.json({ message: 'Wrong user name and password' }, { status: 401 });
        }

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return NextResponse.json({ message: 'Wrong user name and password' }, { status: 401 });
        }

        const token = generateToken({ id: user.id, name: user.name, email: user.email });

        const response = NextResponse.json({ message: 'Login successful' }, { status: 200 });
        
        const cookieStore = await cookies();
        cookieStore.set('authentication_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24, // 1 day
            path: '/',
        });

        return response;
    } catch (error: any) {
        console.error('Login error:', error);
        return NextResponse.json({ message: 'Login failed', error: error.message }, { status: 500 });
    }
}
