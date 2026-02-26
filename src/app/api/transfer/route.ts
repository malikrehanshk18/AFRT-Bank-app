import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const user: any = await getUserFromToken();
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { recipientIdentifier, amount, description } = await req.json();

        if (!recipientIdentifier || !amount) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        if (amount <= 0) {
            return NextResponse.json({ message: 'Invalid amount' }, { status: 400 });
        }

        const db = await getDb();
        const [senders]: any = await db.query('SELECT * FROM users WHERE id = ?', [user.id]);
        if (senders.length === 0) return NextResponse.json({ message: 'Sender not found' }, { status: 404 });
        
        const sender = senders[0];
        if (sender.balance < amount) {
            return NextResponse.json({ message: 'Insufficient balance' }, { status: 400 });
        }

        const [recipients]: any = await db.query('SELECT * FROM users WHERE email = ? OR mobile = ?', [recipientIdentifier, recipientIdentifier]);
        if (recipients.length === 0) {
            return NextResponse.json({ message: 'Recipient not found' }, { status: 404 });
        }

        const recipient = recipients[0];

        if (sender.id === recipient.id) {
            return NextResponse.json({ message: 'Cannot transfer to yourself' }, { status: 400 });
        }

        const connection = await db.getConnection();
        try {
            await connection.beginTransaction();

            await connection.query('UPDATE users SET balance = balance - ? WHERE id = ?', [amount, sender.id]);
            await connection.query('UPDATE users SET balance = balance + ? WHERE id = ?', [amount, recipient.id]);
            await connection.query('INSERT INTO transactions (sender_id, receiver_id, amount, description) VALUES (?, ?, ?, ?)', [sender.id, recipient.id, amount, description || 'Transfer']);

            await connection.commit();
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }

        return NextResponse.json({ message: 'Transfer successful' }, { status: 200 });
    } catch (error: any) {
        console.error('Transfer error:', error);
        return NextResponse.json({ message: 'Transfer failed', error: error.message }, { status: 500 });
    }
}
