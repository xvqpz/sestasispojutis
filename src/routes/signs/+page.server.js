import { db } from '#lib/server/db.js';
import { ObjectId } from 'mongodb';
import { fail } from '@sveltejs/kit';
import { getAllZodiacs } from '#lib/server/zodiac_helper.js';




export async function load({ locals, url }) {
    const todayStr = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Vilnius' });

    const param = url.searchParams.get('date');
    let selected = todayStr;
    if (param && /^\d{4}-\d{2}-\d{2}$/.test(param) && param <= todayStr) {
        const d = new Date(param + 'T00:00:00Z');
        if (!isNaN(d) && d.toISOString().slice(0, 10) === param) selected = param;
    }

    

    const day = new Date(selected + 'T00:00:00Z');
    const uid = locals.user ? String(locals.user._id) : null;

    const docs = await db
        .collection('messages')
        .find({date: day, status: 'published' })
        .sort({createdAt: -1})
        .toArray();
    console.log('signs:', day, docs.length, docs.map((d) => d.zodiacId));
    const byZodiac = new Map();
    for (const d of docs) {
        const key = String(d.zodiacId);
        if (!byZodiac.has(key)) {
            byZodiac.set(key, {
                id: d._id.toString(),
                description: d.about,
                up: d.upvoters?.length ?? 0,
                down: d.downvoters?.length ?? 0,
                myVote: d.upvoters?.some((v) => String(v) === uid) ? 'up'
                      : d.downvoters?.some((v) => String(v) === uid) ? 'down' : null  
                       
            });
        }
    }

    const list = (await getAllZodiacs()).map((z) => ({
        zid: String(z._id),
        name: z.name,
        id: null,
        up: 0,
        down: 0,
        myVote: null,
        description: 'Šiandienai prognozės dar nėra.',
        ...byZodiac.get(String(z._id))
    }));

    const mine = locals.user?.zodiacId ? String(locals.user.zodiacId) : null;

    return {
        date: selected,
        today: todayStr,
        mine: list.find((s) => s.zid === mine) ?? null,
        others: list.filter((s) => s.zid !== mine)
    };
}

export const actions = {
    vote: async ({ request, locals }) => {
        if (!locals.user) return fail(401);
       
        const form = await request.formData();
        const id = form.get('id');
        const value = form.get('value'); // 'up' or 'down'
        if (!ObjectId.isValid(id) || !['up', 'down'].includes(value)) return fail(400);

        const uid = locals.user._id;
        const add = value === 'up' ? 'upvoters' : 'downvoters';
        const remove = value === 'up' ? 'downvoters' : 'upvoters';

        await db.collection('messages').updateOne(
            { _id: new ObjectId(id), status: 'published' },
            { $addToSet: { [add]: uid }, $pull: { [remove]: uid } }
        );
    }
};
