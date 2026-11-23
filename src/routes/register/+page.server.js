import { error, fail, redirect } from '@sveltejs/kit';
import argon2 from 'argon2';
import { db } from '#lib/server/db.js';

export const actions = {
    // @ts-ignore
    default:async ({request}) => {
        const data = await request.formData();
		const name = data.get('name')?.toString().trim();
		const email = data.get('email')?.toString().trim().toLowerCase();
        const password = data.get('password')?.toString();

        if (!name || !email || !password){
            return fail(400, {error: 'Visi laukai privalomi', name, email});
        }

        if (password.length < 8){
            return fail(400, {error: 'Slaptazodis per trumpas', name, email})
        }

        const passwordHash = await argon2.hash(password, { type: argon2.argon2id })

        try {
            await db.collection('users').insertOne({
                name,
                email,
                passwordHash,
                createdAt: new Date()
            });
        } catch (err) {
            // @ts-ignore
            if (err.code === 11000) {
                return fail(400, {error: 'That email is already registered', name, email});
            }
            throw err;
        }

        redirect(303, '/');
    }
}