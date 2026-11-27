import { redirect } from '@sveltejs/kit';
import { createHash } from 'node:crypto';
import { db } from '#lib/server/db.js';

export async function POST({ cookies }) {
	const token = cookies.get('session');

	if (token) {
		const tokenHash = createHash('sha256').update(token).digest('hex');
		await db.collection('sessions').deleteOne({ tokenHash });
		cookies.delete('session', { path: '/' });
	}

	redirect(303, '/');
}

export function GET() {
	redirect(303, '/');
}