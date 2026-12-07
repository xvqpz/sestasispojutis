import { db } from '#lib/server/db.js';
import { ObjectId } from 'mongodb';
import { fail, redirect } from '@sveltejs/kit';
import { getAllZodiacs } from '#lib/server/zodiac_helper.js';



const isDay = (s) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s ?? '')) return false;
    const d = new Date(s + 'T00:00:00Z');
    return !isNaN(d) && d.toISOString().slice(0, 10) === s;
};


function votesOf(d, uid) {
    return {
        id: d._id.toString(),
        description: d.about,
        up: d.upvoters?.length ?? 0,
        down: d.downvoters?.length ?? 0,
        myVote: d.upvoters?.some((v) => String(v) === uid) ? 'up'
              : d.downvoters?.some((v) => String(v) === uid) ? 'down' : null
    }; 
}


export async function load({ locals, url }) {

    const todayStr = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Vilnius' });
    const uid = locals.user ? String(locals.user._id) : null;
    const zodiacs = await getAllZodiacs();






        const filters = {
        zodiac: url.searchParams.get('zodiac') || '',
        from: url.searchParams.get('from') || '',
        to: url.searchParams.get('to') || '',
    };
        const filtering = Boolean(locals.user && (filters.zodiac || filters.from || filters.to) );
        let results = null;

        if(filtering){
            const match = { status: 'published', date: {$lte: new Date(todayStr+ 'T00:00:00Z') } };
            if (isDay(filters.from)) match.date.$gte = new Date(filters.from + 'T00:00:00Z');
            if (isDay(filters.to) && filters.to < todayStr) match.date.$lte = new Date(filters.to + 'T00:00:00Z');

            const pipeline = [
                {$match: match},
                {$lookup: {from: 'zodiacs', localField: 'zodiacId', foreignField: '_id', as: 'zodiac'}},
                {$unwind: '$zodiac'}
            ];

            if(filters.zodiac) pipeline.push({$match: {'zodiac.name': filters.zodiac}});
             pipeline.push({ $sort: { date: -1, 'zodiac.order': 1 } }, { $limit: 100 });
             const found = await db.collection('messages').aggregate(pipeline).toArray();
        results = found.map((d) => ({
            name: d.zodiac.name,
            date: d.date.toISOString().slice(0, 10),
            ...votesOf(d, uid)
        }));
        }


    const param = url.searchParams.get('date');
    const selected = locals.user && isDay(param) && param <= todayStr ? param : todayStr;


    

    const day = new Date(selected + 'T00:00:00Z');
  

    const docs = await db
        .collection('messages')
        .find({date: day, status: 'published' })
        .sort({createdAt: -1})
        .toArray();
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
        others: list.filter((s) => s.zid !== mine),
        zodiacs: zodiacs.map((z) => z.name),
        filters,
        results,
        loggedIn: Boolean(locals.user)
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
