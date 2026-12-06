import { db } from "#lib/server/db.js";
import {fail} from '@sveltejs/kit';
import {uniqueSigns} from '#lib/zodiac.js';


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
  const sign = user?.zodiac ?? 'Avinas';


  const doc = await db.collection('messages').findOne(
    { zodiac: sign, date: new Date(today), status: 'published' },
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
export const actions = {
    checkCompatibility: async ({ request }) => {
        const formData = await request.formData();
        // gauname zodiako zenklus is formos
        const sign1 = formData.get('zodiako-zenklas')?.toString();
        const sign2 = formData.get('zodiako-zenklas2')?.toString();

        if (!sign1 || !sign2 || !uniqueSigns.includes(sign1) || !uniqueSigns.includes(sign2)) {
            return fail(400, { error: 'Pasirinkite teisingus zodiako ženklus.' });//failsafe, jei kazkas negerai graziname 400
        }
// gauname suderinamumo rezultata is duomenu bazes
        const match = await db.collection('compatibilities').findOne({
            signs: { $in: [[sign1, sign2], [sign2, sign1]] }
        });

        return {
            sign1,
            sign2,
            score: match?.score ?? 50 //jei kazkas nepavyksta graziname 50
        };
    }
};