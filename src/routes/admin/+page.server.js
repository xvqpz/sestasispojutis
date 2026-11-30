import { fail } from '@sveltejs/kit';
import { db } from '#lib/server/db';

const zodiacs = [
	'Avinas', 'Jautis', 'Dvyniai', 'Vėžys', 'Liūtas', 'Mergelė',
	'Svarstyklės', 'Skorpionas', 'Šaulys', 'Ožiaragis', 'Vandenis', 'Žuvys'
];

export const actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const zodiac = data.get('zodiac')?.toString();
		const about = data.get('about')?.toString().trim() ?? '';
		const date = data.get('date')?.toString() || null;

		if (!zodiac || !zodiacs.includes(zodiac)) {
			return fail(400, { error: 'Pasirinkite teisingą zodiako ženklą.' });
		}
		if (about.length > 500) {
			return fail(400, { error: 'Pranešimas per ilgas (maks. 500 simbolių).' });
		}

		try {
			await db.collection('messages').insertOne({
				zodiac,
				about,
				date: date ? new Date(date) : null,
				createdAt: new Date()
			});
		} catch (err) {
			console.error(err);
			return fail(500, { error: 'Nepavyko išsaugoti. Bandykite vėliau.' });
		}

		return { success: true };
	}
};