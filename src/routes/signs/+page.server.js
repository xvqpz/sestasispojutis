import { db } from '#lib/server/db.js';
import { getZodiac } from '#lib/zodiac.js';


const zodiacs = [
	'Avinas', 'Jautis', 'Dvyniai', 'Vėžys', 'Liūtas', 'Mergelė',
	'Svarstyklės', 'Skorpionas', 'Šaulys', 'Ožiaragis', 'Vandenis', 'Žuvys'
];

export async function load ({locals}){
    const todayStr = new Date().toLocaleDateString('en-CA', {timeZone: 'Europe/Vilnius'});
    const day = new Date(todayStr + 'T00:00:00Z');

    const docs = await db
        .collection('messages')
        .find({date: day, status: 'published' })
        .sort({createdAt: -1})
        .toArray();

    const byZodiac = new Map();
    for (const d of docs){
        if (!byZodiac.has(d.zodiac)) byZodiac.set(d.zodiac, d.about);
    }

    const list = zodiacs.map((name) => ({
        name,
        description: byZodiac.get(name) ?? "Šiandienai prognozės dar nėra."

    }));

        const dob = locals.user?.DOB ? new Date(locals.user.DOB) : null;
        const mine = dob ? getZodiac(dob) : null;

    return {
        date: todayStr,
        mine: list.find((s) => s.name === mine) ?? null,
        others: list.filter((s) => s.name !== mine)
    };
}