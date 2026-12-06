import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.js';

const zodiacs = [
	'Avinas', 'Jautis', 'Dvyniai', 'Vėžys', 'Liūtas', 'Mergelė',
	'Svarstyklės', 'Skorpionas', 'Šaulys', 'Ožiaragis', 'Vandenis', 'Žuvys'
];

export async function load({ locals }){
    if (locals.user?.role !== 'admin') error(403, 'Prieiga draudžiama'); //tiesiog checkas kad useris neturintis admin roles negaletu ateit

    const docs = await db.collection('messages')
        .find({})
        .sort({ date: -1, createdAt: -1})
        .toArray();
}