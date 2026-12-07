import { fail, redirect } from '@sveltejs/kit';
import argon2 from 'argon2';
import { db } from '#lib/server/db.js';
import { getZodiac } from '#lib/zodiac.js';
import { zodiacByName } from '#lib/server/zodiac_helper.js';


export const actions = {
    // @ts-ignore
    default:async ({request}) => {
        const data = await request.formData();
		const name = data.get('name')?.toString().trim();
		const username = data.get('username')?.toString().trim().toLowerCase();
        const password = data.get('password')?.toString();
        const DOB = data.get('DOB')?.toString();

        if (!name || !username || !password || !DOB){
            return fail(400, {error: 'Visi laukai privalomi', name, username});
        }

        if(name.length > 50){
            return fail(400, {error: 'Jūsų vardas per ilgas', name: name.slice(0,50), username});
        }

        if (!/^[a-z0-9_.]{3,30}$/.test(username)) {
        return fail(400, { error: 'Vartotojo vardas: 3–30 simbolių, tik raidės a–z, skaičiai, _ ir .', name, username });
        }

        if (password.length < 15){
            return fail(400, {error: 'Slaptazodis per trumpas', name, username})
        }

        if (password.length > 100){
            return fail(400, {error: 'Slaptažodis per ilgas', name, username})
        }

        if(!DOB || !/^\d{4}-\d{2}-\d{2}$/.test(DOB)){
            return fail(400, {error: 'Neteisinga gimimo data', name, username})
        }
        const dobDate = new Date(DOB + 'T00:00:00Z');

        if (
            isNaN(dobDate) || 
            dobDate > new Date() || 
            dobDate.toISOString().slice(0,10) !== DOB ||
            dobDate < new Date('1900-01-01T00:00:00Z'))
            {
            return fail(400, {error: 'Neteisinga gimimo data',name, username});
        }

        const passwordHash = await argon2.hash(password, { type: argon2.argon2id })

        const zodiac = await zodiacByName(getZodiac(dobDate));
        if (!zodiac) return fail(500, { error: 'Nepavyko nustatyti zodiako ženklo.', name, username });


        try {
            await db.collection('users').insertOne({
                name,
                username,
                passwordHash,
                zodiacId: zodiac._id,
                role: 'user',
                createdAt: new Date()
            });
        } catch (err) {
            // @ts-ignore
            if (err.code === 11000) {
                return fail(400, {error: 'Toks vartotojo vardas jau registruotas', name, username});
            }
            throw err;
        }

        redirect(303, '/');
    }
}