import { error, fail, redirect } from '@sveltejs/kit';
import argon2 from 'argon2';
import { db } from '#lib/server/db.js';
import { randomBytes, createHash } from 'node:crypto'

export const actions = {
    // @ts-ignore
    default:async ({request, cookies}) => {
        const data = await request.formData();
        const username = data.get('username')?.toString().trim().toLowerCase();
        const password = data.get('password')?.toString();

        if (!username || !password){
            return fail(400, {error: 'Visi laukai privalomi', username});
        }

        const user = await db.collection('users').findOne({ username });

        if (!user){
            return fail(400, {error: 'Neteisingas slaptazodis, arba vartotojas neegzistuoja.'})
        }

        const ok = await argon2.verify(user.passwordHash, password);
        if (!ok) {
            return fail(400, {error: 'Neteisingas slaptazodis, arba vartotojas neegzistuoja.'})
        }

        console.log('logged in');
        const token = randomBytes(32).toString('hex');
        const tokenHash = createHash('sha256').update(token).digest('hex');

        await db.collection('sessions').insertOne({
            tokenHash,
            userId: user._id,
            expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)
        });

        cookies.set('session', token, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure : true,
            maxAge : 60 * 60 * 24 * 7
        });

        redirect(303, '/');
    }
}