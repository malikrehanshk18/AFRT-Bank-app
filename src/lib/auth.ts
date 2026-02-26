import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'afrt-bank-secret-key';

export const generateToken = (payload: any) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
};

export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return null;
    }
};

export const getUserFromToken = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get('authentication_token')?.value;
    if (!token) return null;
    return verifyToken(token);
};
