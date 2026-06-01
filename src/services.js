import {TravelCountry} from './classes.js';
import {countryCache, addToHistory} from "./storage.js";

async function fetchCountry(name) {
    try{
        const searchKey = name.toLowerCase().trim();
        // cache kontrolü
        if(countryCache.has(searchKey)){
            console.log("Veri API’den değil cache’den getirildi.")
            return countryCache.get(searchKey);
        }

        // api isteği
        const response = await fetch(`https://restcountries.com/v3.1/name/${searchKey}`)

        // response kontrolü
        if (!response.ok) {
            throw new Error("Ülke bulunamadı. Lütfen tekrar deneyin.");
        }

        // JSON'a çevirme
        const data = await response.json();

        // bilgiler
        const countryName = data[0].name.common;
        const capital = data[0].capital[0];
        const population = data[0].population;
        const region = data[0].region;
        const currency = Object.keys(data[0].currencies)[0];

        // travelCountry objesi
        const country = new TravelCountry(countryName, capital, population, region, currency);

        // cache'e kaydet
        countryCache.set(searchKey,country); 
        addToHistory(countryName)

        return country;

    } catch(err){
        console.log(err.message);
        return null;
    }
}
export {fetchCountry}