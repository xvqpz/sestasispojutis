import { connectToMongoDB, db } from '#lib/server/db.js';
import { createHash } from 'node:crypto';
import { zodiacById } from '#lib/server/zodiac_helper.js';

connectToMongoDB();

	const hits = new Map(); 
	function limited(key, max, windowMs) {
	const now = Date.now(), h = hits.get(key);
	if (!h || h.reset < now) { hits.set(key, { n: 1, reset: now + windowMs }); return false; }
	return ++h.n > max;
	}


export async function handle({event, resolve}) {
    event.locals.user = null;

		if (event.request.method === 'POST' && ['/login', '/register'].includes(event.url.pathname)) {
	if (limited(`${event.url.pathname}:${event.getClientAddress()}`, 10, 15 * 60_000)) {
		return new Response('Per daug bandymų. Bandykite vėliau.', { status: 429 });
	}
	}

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




	const response = await resolve(event);
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	return response;

}