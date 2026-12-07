import { MongoClient } from 'mongodb';

const zodiacs = [
	{ order: 1,  name: 'Avinas' },
	{ order: 2,  name: 'Jautis' },
	{ order: 3,  name: 'Dvyniai' },
	{ order: 4,  name: 'Vėžys' },
	{ order: 5,  name: 'Liūtas' },
	{ order: 6,  name: 'Mergelė' },
	{ order: 7,  name: 'Svarstyklės' },
	{ order: 8,  name: 'Skorpionas' },
	{ order: 9,  name: 'Šaulys' },
	{ order: 10, name: 'Ožiaragis' },
	{ order: 11, name: 'Vandenis' },
	{ order: 12, name: 'Žuvys' }
];

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const col = client.db('mydb').collection('zodiacs');

await col.createIndex({ name: 1 }, { unique: true });

const res = await col.bulkWrite(
	zodiacs.map((z) => ({
		updateOne: {
			filter: { name: z.name },
			update: { $set: z },
			upsert: true
		}
	}))
);

console.log(`Nauji: ${res.upsertedCount}, atnaujinti: ${res.modifiedCount}`);
console.log(`Iš viso kolekcijoje: ${await col.countDocuments()} (turi būti 12)`);
await client.close();