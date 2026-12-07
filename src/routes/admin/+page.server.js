import { error, fail } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { db } from '#lib/server/db';
import { getAllZodiacs, zodiacByName } from '#lib/server/zodiac_helper.js';



function requireAdmin(locals){
	if (locals.user?.role !== 'admin') error(403, 'Prieiga draudžiama'); //tiesiog checkas kad useris neturintis admin roles negaletu ateit
}

export const actions = {
	save: async ({ request, locals }) => {
		requireAdmin(locals)
		const data = await request.formData();
		const zodiac = data.get('zodiac')?.toString();
		const about = data.get('about')?.toString().trim() ?? '';
		const date = data.get('date')?.toString() || null;

		const z = await zodiacByName(zodiac)
		if (!z) return fail(400, { error: 'Pasirinkite teisingą zodiako ženklą.' });

		if (about.length > 500) {
			return fail(400, { error: 'Pranešimas per ilgas (maks. 500 simbolių).' });
		}
		
		if (!about) return fail(400, {error: 'Įrašas negali būti tuščias'} )

		if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail(400, { error: 'Neteisinga data.' });

		const d = new Date(date + 'T00:00:00Z');
		if(isNaN(d) || d.toISOString().slice(0,10) !== date) return fail(400, {error: 'Įveskite teisingą datą'})

		try {
			await db.collection('messages').insertOne({
				zodiacId: z._id,
				about,
				date: d,
				status: 'draft',
				createdAt: new Date()
			});
		} catch (err) {
			console.error(err);
			return fail(500, { error: 'Nepavyko išsaugoti. Bandykite vėliau.' });
		}

		return { saved: true };
	},

publish: async ({locals}) => {
	requireAdmin(locals);
	const res = await db.collection('messages').updateMany(
		{status: 'draft', date: {$type: 'date'}},
		{$set: { status: 'published', publishedAt: new Date() } }
	);
	return {published: res.modifiedCount};
},

remove: async({request, locals}) => {
	requireAdmin(locals);
	const id = (await request.formData()).get('id')?.toString();
	if( !id || !ObjectId.isValid(id)) return fail(400, {error: 'Neteisingas ID'});

	await db.collection('messages').deleteOne({ _id: new ObjectId(id)});
        return { removed: true };
},

setRole: async ({ request, locals}) => {
	requireAdmin(locals);

	const f = await request.formData();
	const id = f.get('id')?.toString();
	const  role = f.get('role')?.toString();
	
	if(!id || !ObjectId.isValid(id) || !['user', 'admin'].includes(role)){
		 return fail(400, { roleError: 'Neteisingi duomenys.' });
	}
	if (id === String(locals.user._id)) {
        return fail(400, { roleError: 'Savo rolės keisti negalima.' });
    }
	
	 const res = await db.collection('users').updateOne(
        { _id: new ObjectId(id) },
        { $set: { role } }
    );
    if (res.matchedCount === 0) return fail(404, { roleError: 'Vartotojas nerastas.' });
	await db.collection('sessions').deleteMany({ userId: new ObjectId(id) });

    return { roleSaved: true };

},

update: async ({ request, locals}) => {
	requireAdmin(locals);

	const f = await request.formData();
	const id = f.get('id')?.toString();
	const zodiac = f.get('zodiac')?.toString();
	const about = f.get('about')?.toString().trim() ?? '';
	const date = f.get('date')?.toString() || null;

	const z = await zodiacByName(zodiac);

	if (!z) return fail(400, { editId: id, editError: 'Pasirinkite teisingą ženklą.' });
	if (!id || !ObjectId.isValid(id)) return fail(400, { editId: id, editError: 'Neteisingas ID.' });
	if (!about) return fail(400, { editId: id, editError: 'Tekstas negali būti tuščias.' });
	if (about.length > 500) return fail(400, { editId: id, editError: 'Per ilgas tekstas (maks. 500).' });
	if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail(400, { editId: id, editError: 'Neteisinga data.' });
	if (date) {
	const d = new Date(date + 'T00:00:00Z');
	if (isNaN(d) || d.toISOString().slice(0, 10) !== date) {
		return fail(400, { editId: id, editError: 'Neteisinga data.' });
	}
}
	

	const existing = await db.collection('messages').findOne(
		{ _id: new ObjectId(id) },
		{projection: {status: 1}}
	);
	if(!existing) return fail(404, {editId: id, editError: 'Įrašas nerastas'});
	if(existing.status !== 'draft' && !date){
		return fail(400, {editId: id, editError: 'Paskelbtas įrašas turi turėti datą.'});
	}

	await db.collection('messages').updateOne(
		{_id: new ObjectId(id)},
		{$set: {zodiacId: z._id,about, date: date ? new Date(date + 'T00:00:00Z') : null, updatedAt: new Date() }}
	);
	return {updated : true };
}

};

export async function load({ url, locals }){
	requireAdmin(locals);
	const all = await getAllZodiacs();
	const nameOf = (id) => all.find((z) => id && z._id.equals(id))?.name ?? '-';
	const todayStr = new Date().toLocaleDateString('en-CA', {timeZone: 'Europe/Vilnius'});

	const param = url.searchParams.get('date');
	let selected=todayStr;
	if (param && /^\d{4}-\d{2}-\d{2}$/.test(param)){
		const d = new Date(param + 'T00:00:00Z');
		if (!isNaN(d) && d.toISOString().slice(0,10) === param) selected = param;
	}

	const day= new Date(selected + 'T00:00:00Z');

	const docs = await db
		.collection('messages')
		.find({date:day, status: { $ne: "draft"}})
		.sort({createdAt: -1} )
		.toArray();

	const shift = (days) => {
		const d = new Date(day)
		d.setUTCDate(d.getUTCDate() +days);
		return d.toISOString().slice(0,10);
	};


	const users = await db.collection('users')
		.find({}, {projection: { name: 1, username: 1, zodiacId: 1, role: 1}})
		.sort( {createdAt: -1})
		.toArray();

	const drafts = await db
		.collection('messages')
		.find({ status: 'draft'})
		.sort({createdAt: -1} )
		.toArray();

	return{
		selected,
		isToday: selected === todayStr,
		prev: shift(-1),
		next: shift(1),
		zodiacs: all.map((z) => z.name),
		messages: docs.map((d) => ({
			id: d._id.toString(),
			zodiac: nameOf(d.zodiacId),
			about: d.about,
			status: d.status ?? 'published',
			date: d.date ? d.date.toISOString().slice(0,10) : null
		})),
		drafts: drafts.map((d) => ({
			id: d._id.toString(),
			zodiac: nameOf(d.zodiacId),
			about: d.about,
			date: d.date ? d.date.toISOString().slice(0,10) :null 
		})),
		
		me: String(locals.user._id),
		users: users.map((u) => ({
			id: String(u._id),
			name: u.name,
			username: u.username,
			zodiac: nameOf(u.zodiacId),
			role: u.role ?? 'user'
		}))

	};

	};