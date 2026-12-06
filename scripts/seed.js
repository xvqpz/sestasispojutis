import { MongoClient } from 'mongodb';
import { compScore } from '../src/lib/server/compatibilities_data.js';

const client = new MongoClient(process.env.MONGODB_URI);

async function seed() {
	try {
		await client.connect();
		const db = client.db('mydb');
		const col = db.collection('compatibilities');

		await col.createIndex({ signs: 1 });

		//ikeliam i duomenu baze, jei jau yra, tai atnaujinam
		const operations = compScore.map((item) => ({
			updateOne: {
				filter: { signs: item.signs },
				update: { $set: { signs: item.signs, score: item.score } },
				upsert: true
			}
		}));

		const res = await col.bulkWrite(operations);
		console.log(`Įkelta: ${res.upsertedCount}, atnaujinta: ${res.modifiedCount}`);
	} finally {
		await client.close();
	}
}

seed();