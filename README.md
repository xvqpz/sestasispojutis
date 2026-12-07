# Šeštasis pojūtis

Kasdienio horoskopo internetinė programa, sukurta naudojant SvelteKit ir MongoDB.

## Komandos nariai

- Augustas Eiva
- Adam Kaminski
- Benediktas Jaunius Gelažius

## Atsakomybių suvestinė
- Benediktas: Dizainas, Front End, Back End, Ataskaita.
- Augustas: Back End, Front End, Ataskaita, Muzika.
- Adam: Back End, Ataskaita, nedideli Front End pakeitimai.

## Technologijų rinkinys, versijos ir reikalingos priklausomybės

- Node.js – 20.6 arba naujesnė versija
- Svelte – 5.57.2
- SvelteKit – 3.0.0
- MongoDB – 7.9.1
- Tailwind CSS – 4.3.0
- Vite - 8.3.0
- Argon2 – 0.45.2
- Svelte Check – 4.7.9
- @sveltejs/adapter-auto – 8.0.0
- @sveltejs/vite-plugin-svelte – 7.2.0
- @tailwindcss/vite – 4.3.0

## Reikalavimai

- Node.js 20.6 arba naujesnė versija
- MongoDB duomenų bazė (pvz., nemokamas MongoDB Atlas klasteris)

## Diegimas ir paleidimas

1. Įdiekite projekto priklausomybes:

   ```bash
   npm install
   ```

2. Pagrindiniame projekto kataloge sukurkite `.env` failą ir įrašykite prisijungimo prie duomenų bazės eilutę:

   ```env
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/
   ```

   Programa naudoja duomenų bazę `mydb`.

3. Užpildykite duomenų bazę pradiniais duomenimis, vykdydami komandas nurodyta tvarka:

   ```bash
   node --env-file=.env scripts/seed-zodiacs.js
   npm run seed
   ```

   Pirmoji komanda sukuria 12 Zodiako ženklų, o antroji įkelia jų suderinamumo įverčius. Prieš vykdant antrąją komandą, Zodiako ženklai jau turi būti sukurti.

4. Paleiskite programą:

   ```bash
   npm run dev
   ```

   Naršyklėje atidarykite http://localhost:5173.

## Administratoriaus prieiga

Užregistruokite paskyrą programoje. Tuomet duomenų bazės kolekcijoje `users` pasirinkto naudotojo laukui `role` priskirkite reikšmę `"admin"`. Administratoriaus skydelis pasiekiamas adresu `/admin`.

## Saugaus demonstracinio naudotojo instrukcijos

1. Paleiskite projektą ir atidarykite registracijos puslapį `/register`.
2. Užpildykite registracijos formą naudodami demonstracinius duomenis:
   - Vardas: Testuotojas
   - Vartotojo vardas: demo_user
   - Slaptažodis: sugalvokite unikalų, bent 15 simbolių slaptažodį.
   - Gimimo data: 2000-01-01
3. Pateikite registracijos formą.
4. Prisijunkite prie sukurtos paskyros puslapyje `/login`.
5. Išbandykite paprastam vartotojui prieinamas sistemos funkcijas.
6. Baigę testavimą, atsijunkite nuo paskyros.

Testuojant nenaudokite tikrų asmens duomenų ar kitose sistemose
naudojamų slaptažodžių. Sukurtai paskyrai automatiškai priskiriamas
`user` vaidmuo, todėl ji neturi administratoriaus teisių.

## Pagrindinės funkcijos
- Mėnulio fazės rodymas
- Zodiako ženklų suderinamumo tikrinimas
- Dienos horoskopo peržiūra ir archyvavimas

## Prieigos teisių lygiai
- `user` – paprastas vartotojas, turintis teisę balsuoti už Orakulo pranešimus.
- `admin` – administratorius, turintis teisę kurti, redaguoti ir trinti pranešimus.

## Žinomi sistemos apribojimai: 
- Vartotojai negali redaguoti savo profilio 
- Vartotojai negali keisti slaptažodžio 
- Vartotojai negali ištrinti paskyros.  
- Administratorius negali paskelbti juodraščio po vieną pranešimą. 

## Trečiųjų šalių ištekliai, jų autoriai ir licencijos

| Išteklius | Autorius / šaltinis | Licencija | Kur naudojama |
|---|---|---|---|
| Mėnulio duomenų API | [MET Norway](https://api.met.no/weatherapi/sunrise/3.0/documentation) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Mėnulio fazės nustatymas pradžios puslapyje. API grąžinamas kampas susiejamas su atitinkama mėnulio faze. |
| Muzika | Augustas Eiva, komandos narys | Originalus kūrinys šiam projektui | Muzikos grotuvas antraštėje. |
| Mėnulio fazių vaizdai (0–7) | [Jay Tanner, 2014 (Wikimedia Commons)](https://commons.wikimedia.org/wiki/User:JayTanner/lunar-near-side-phase-set) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Mėnulio fazės kortelė pradžios puslapyje. Failai pervadinti, vaizdai priartinti. |
| Logo.svg | BJG, komandos narys | Originalus kūrinys šiam projektui | Navigacijos meniu logotipas. |
| Ratas.svg | BJG, komandos narys | Originalus kūrinys šiam projektui | Pradžios puslapio fono vaizdas. |
| Cormorant SC | [Christian Thalmann](https://fonts.google.com/specimen/Cormorant+SC) | [SIL OFL 1.1](https://spdx.org/licenses/OFL-1.1.html) | Antraštės šriftas. |
| DM Sans | [Colophon Foundry](https://fonts.google.com/specimen/DM+Sans) | [SIL OFL 1.1](https://spdx.org/licenses/OFL-1.1.html) | Pagrindinio teksto šriftas. |
| Explora | [Robert Leuschke](https://fonts.google.com/specimen/Explora) | [SIL OFL 1.1](https://spdx.org/licenses/OFL-1.1.html) | Pradžios puslapio antraštės šriftas. |
| Material Symbols | [Google](https://fonts.google.com/icons) | [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) | Profilio piktograma. |
| Font Awesome Free 6.5.2 | [Fonticons, Inc.](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Balsavimo aukštyn ir žemyn piktogramos. |
| Lucide | [Lucide Contributors](https://lucide.dev/) | [ISC](https://lucide.dev/license) | Garso valdymo ir redagavimo piktogramos. |

## DI Deklaracija
Šio darbo kūrimo metu  buvo naudoti „Google Gemini Hydrogen 4“ ir „Claude Opus 5.5“ modeliai. Šie įrankiai buvo naudojami kaip paskutinė išeitis neradus atsakymo internete ar nesupratus rastos informacijos, taisant iškilusias klaidas.