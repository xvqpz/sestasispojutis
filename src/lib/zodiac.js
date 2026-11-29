const signs = ['Ožiaragis', 'Vandenis', 'Žuvys', 'Avinas', 'Jautis', 'Dvyniai', 'Vėžys', 'Liūtas', 'Mergelė', 'Svarstyklės', 'Skorpionas', 'Šaulys', 'Ožiaragis' ];
export const uniqueSigns = signs.slice(0, 12); //pasalina antra oziaragi
const cutoffs = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22];

export function getZodiac(date) {
    const month = date.getUTCMonth(); 
    const day = date.getUTCDate();
    return day < cutoffs[month] ? signs[month] : signs[month + 1];
}