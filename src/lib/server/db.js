import { MongoClient } from 'mongodb';
import { MONGODB_URI } from "$app/env/private";

const client = new MongoClient(MONGODB_URI);
export const db = client.db("mydb");

try {
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
} catch (err) {
    console.error('Could not create unique email index (duplicates already in users?):', err.message);
}

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}