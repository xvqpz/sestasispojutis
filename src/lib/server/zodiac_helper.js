import {db} from './db.js'

let cache = null;

export async function getAllZodiacs(){
    if (!cache) cache = await db.collection('zodiacs').find().sort({order: 1}).toArray();
    return cache;
}

export async function zodiacByName(name){
    return (await getAllZodiacs()).find((z) => z.name === name ) ?? null;
}

export async function  zodiacById(id){
    if (!id) return null;
    return (await getAllZodiacs()).find((z) => z._id.equals(id)) ?? null;
}