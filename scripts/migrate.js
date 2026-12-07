import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);

async function migrate() {
    try {
        await client.connect();
        const db = client.db('mydb');

        const zodiacs = await db.collection('zodiacs').find().toArray();
        let total = 0;

        for (const z of zodiacs) {
            const res = await db.collection('messages').updateMany(
                { zodiac: z.name },
                { $set: { zodiacId: z._id }, $unset: { zodiac: '' } }
            );
            total += res.modifiedCount;
        }

        const left = await db.collection('messages').countDocuments({ zodiacId: { $exists: false } });
        console.log(`Atnaujinta: ${total}, liko be zodiacId: ${left} (turi būti 0)`);
    } finally {
        await client.close();
    }
}

migrate();