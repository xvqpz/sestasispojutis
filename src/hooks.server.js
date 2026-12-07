import { connectToMongoDB, db } from '#lib/server/db.js';
import { createHash } from 'node:crypto';
import { zodiacById } from '#lib/server/zodiac_helper.js';

connectToMongoDB();

export async function handle({event, resolve}) {
    event.locals.user = null;

    const token = event.cookies.get('session');

    if (token) {
		const tokenHash = createHash('sha256').update(token).digest('hex');
		const session = await db.collection('sessions').findOne({ tokenHash });

		if (session && session.expiresAt > new Date()) {
			const user = await db.collection('users').findOne(
				{ _id: session.userId },
				{ projection: { passwordHash: 0 } }
			);
			if (user) user.zodiac = (await zodiacById(user.zodiacId))?.name ?? null;
			event.locals.user = user;
		} else {
			event.cookies.delete('session', { path: '/' });
		}
	}

	return resolve(event);
}