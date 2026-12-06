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

    const messages = docs.map((m) => ({
        date: m.date ? m.date.toISOString().slice(0,10) : '-',
        zodiac: m.zodiac,
        status: m.status === 'draft' ? 'Juodraštis' : 'Paskelbtas',
        about: m.about || '-'
    }));

    const summary = zodiacs.map((sign) => {
        const mine = messages.filter((m) => m.zodiac === sign);
        const drafts = mine.filter((m) => m.status === 'Juodraštis').length;
        return { sign, published: mine.length - drafts, drafts, total: mine.length };
    });

    const drafts = messages.filter((m) => m.status === 'Juodraštis').length;

    return {
        generatedAt: new Date().toLocaleString('lt-LT', { timeZone: 'Europe/Vilnius'}),
        messages,
        summary,
        totals: { published: messages.length - drafts, drafts, total: messages.length}
    }
}