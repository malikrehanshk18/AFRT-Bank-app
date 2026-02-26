import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDb } from '@/lib/db';

export async function POST(req: Request) {
    try {
        const { name, email, mobile, password } = await req.json();

        if (!name || !email || !mobile || !password) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const db = await getDb();

        const [existingUser]: any = await db.query('SELECT * FROM users WHERE email = ? OR mobile = ?', [email, mobile]);
        if (existingUser.length > 0) {
            return NextResponse.json({ message: 'User already exists' }, { status: 400 });
        }

        await db.query('INSERT INTO users (name, email, mobile, password, balance) VALUES (?, ?, ?, ?, ?)', [name, email, mobile, hashedPassword, 500000]);

        return NextResponse.json({ message: 'User created' }, { status: 201 });
    } catch (error: any) {
        console.error('Signup error:', error);
        return NextResponse.json({ message: 'Signup failed', error: error.message }, { status: 500 });
    }
}
