import { MongoClient } from 'mongodb';
import { compScore } from '../src/lib/server/compatibilities_data.js';


const client = new MongoClient(process.env.MONGODB_URI);

async function seed() {
    try {
        await client.connect();
        const db = client.db('mydb');

        const zodiacs = await db.collection('zodiacs').find().toArray();
        const byName = new Map(zodiacs.map((z) => [z.name, z]));
        if (byName.size !== 12) {
            throw new Error(`zodiacs kolekcijoje ${byName.size} ženklų, turi būti 12. Pirma paleiskite seed-zodiacs.js`);
        }

        const docs = compScore.map(({ signs: [a, b], score }) => {
            const za = byName.get(a);
            const zb = byName.get(b);
            if (!za || !zb) throw new Error(`Nežinomas ženklas: ${a} / ${b}`);
            if (!Number.isInteger(score) || score < 0 || score > 101) {
                throw new Error(`Bloga reikšmė ${a} + ${b}: ${score}`);
            }
            // pora visada saugoma ta pačia tvarka (pagal order)
            const [first, second] = za.order <= zb.order ? [za, zb] : [zb, za];
            return { zodiacAId: first._id, zodiacBId: second._id, score };
        });

        const col = db.collection('compatibilities');
        await col.drop().catch(() => {});   // seni įrašai su "signs" ir senas indeksas lauk
        await col.createIndex({ zodiacAId: 1, zodiacBId: 1 }, { unique: true });
        await col.insertMany(docs);

        console.log(`Įkelta ${docs.length} porų (turi būti 78)`);
    } finally {
        await client.close();
    }
}

seed();