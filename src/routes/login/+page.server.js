import { error, fail, redirect } from '@sveltejs/kit';
import argon2 from 'argon2';
import { db } from '#lib/server/db.js';

export const actions = {
    // @ts-ignore
    default:async ({request}) => {
        const data = await request.formData();
        const email = data.get('email')?.toString().trim().toLowerCase();
        const password = data.get('password')?.toString();

        if (!email || !password){
            return fail(400, {error: 'Visi laukai privalomi', email});
        }

        const user = await db.collection('users').findOne({ email });

        if (!user){
            return fail(400, {error: 'Neteisingas slaptazodis, arba vartotojas neegzistuoja.'})
        }

        const ok = await argon2.verify(user.passwordHash, password);
        if (!ok) {
            return fail(400, {error: 'Neteisingas slaptazodis, arba vartotojas neegzistuoja.'})
        }

        console.log('logged in');
        redirect(303, '/');
    }
}