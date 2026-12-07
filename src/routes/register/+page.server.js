import { error, fail, redirect } from '@sveltejs/kit';
import argon2 from 'argon2';
import { db } from '#lib/server/db.js';
import { getZodiac } from '#lib/zodiac.js';
import { zodiacByName } from '#lib/server/zodiac_helper.js';


export const actions = {
    // @ts-ignore
    default:async ({request}) => {
        const data = await request.formData();
		const name = data.get('name')?.toString().trim();
		const email = data.get('email')?.toString().trim().toLowerCase();
        const password = data.get('password')?.toString();
        const DOB = data.get('DOB')?.toString();

        if (!name || !email || !password || !DOB){
            return fail(400, {error: 'Visi laukai privalomi', name, email});
        }

        if (password.length < 8){
            return fail(400, {error: 'Slaptazodis per trumpas', name, email})
        }

        if(!DOB || !/^\d{4}-\d{2}-\d{2}$/.test(DOB)){
            return fail(400, {error: 'Neteisinga gimimo data', name, email})
        }
        const dobDate = new Date(DOB + 'T00:00:00Z');

        if (
            isNaN(dobDate) || 
            dobDate > new Date() || 
            dobDate.toISOString().slice(0,10) !== DOB ||
            dobDate < new Date('1900-01-01T00:00:00Z'))
            {
            return fail(400, {error: 'Neteisinga gimimo data',name, email});
        }

        const passwordHash = await argon2.hash(password, { type: argon2.argon2id })

        const zodiac = await zodiacByName(getZodiac(dobDate));
        if (!zodiac) return fail(500, { error: 'Nepavyko nustatyti zodiako ženklo.', name, email });


        try {
            await db.collection('users').insertOne({
                name,
                email,
                passwordHash,
                zodiacId: zodiac._id,
                role: 'user',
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