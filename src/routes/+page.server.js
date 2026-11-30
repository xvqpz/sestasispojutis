import { db } from "#lib/server/db.js";
import { getZodiac } from '#lib/zodiac.js';
import { createServerHotChannel } from "vite";



const phases =[
    ['Jaunatis', 'Nauja pradžia, įsiklausykite į savo vidinį balsą ir nebijokite svajoti'],
    ['Augantis pjautuvas', 'Nesidrovėkite dalintis savo mintimis, skirkite laiko sau'],
    ['Pirmasis ketvirtis', 'Būkite drąsūs ir atviri savo jausmams'],
    ['Augantis priešpilnis', 'Tikėkite savo jėgomis, prisiminkite kokį kelią nuėjote'],
    ['Pilnatis', 'Neišsigąskite pajautę savo jėgą ir emocijų antplūdį'],
    ['Dylanti delčia', 'Paskambinkite senam draugui, ištaisykite praeities klaidas'],
    ['Trečiasis ketvirtis', 'Užbaikite pradėtus darbus, paleiskite tai kas nereikalinga'],
    ['Dylantis pjautuvas', 'Leiskite sau pailsėti, įsiklausykite į gamtos ritmus']
];
     //pakeiskit vardus jei ka, as bbz kaip jie istikro vadinasi

let cache = {date: '', value: null};

async function getMoonPhase(){
  const today = new Date().toISOString().slice(0,10);
  if (cache.date === today && cache.value) return cache.value;

  try{
    const res = await fetch(
      `https://api.met.no/weatherapi/sunrise/3.0/moon?lat=54.8985&lon=23.9036&date=${today}`,
      { headers:{ 'User-Agent': 'sestasispojutis/1.0 schrodingus@proton.mail'}}
    );
    if (!res.ok) throw new Error('HTTP ${res.status}');

    const json = await res.json();
    const raw = json.properties.moonphase;
    const degrees = typeof raw === 'number' ? raw : raw.value;
    const index = Math.floor((degrees + 22.5) /45 ) % 8;
    const [title,content] = phases[index];

    cache = {date:today, value: {title, content, degrees, index}};
    return cache.value;
  } catch (err){
    console.error('Menulis ni bum bum', err.message);
    return null;
  }
}

async function getDailyMessage(user) {

  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Vilnius' });
  const sign = user?.DOB ? getZodiac(new Date(user.DOB)) : 'Avinas';

  const doc = await db.collection('messages').findOne(
    { zodiac: sign, date: new Date(today) },
    {
      sort: { createdAt: -1 },
      collation: { locale: 'lt', strength: 2 }
    }
  );

  return { today, dailyMessage: doc?.about ?? null };
}

export async function load({ parent }) {
  const { user } = await parent();

  await db.command({ ping: 1 });
  const moon = await getMoonPhase();
  const { today, dailyMessage } = await getDailyMessage(user);

  return { status: "Connected to MongoDB", moon, today, dailyMessage };
}
