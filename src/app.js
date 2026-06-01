import readline from "readline/promises";
import {fetchCountry} from "./services.js";
import { addToHistory, showHistory, addToFavorites, showFavorites } from './storage.js';
import { Country,TravelCountry } from "./classes.js";

const rl = readline.createInterface({ 
    input: process.stdin, 
    output: process.stdout 
});

function printMenu(){
    console.log(`
        GLOBAL TRAVEL RISK CLI
        1 - Ülke ara
        2 - Favorilere ekle
        3 - Favorileri listele
        4 - Ülke karşılaştır
        5 - Seyahat risk skoru hesapla
        6 - Arama geçmişini göster
        7 - Mini rapor
        8 - Çıkış
    `);
}

async function searchCountry(){
    const countryName = await rl.question("Ülke adı giriniz: ");
    const country = await fetchCountry(countryName.toLowerCase().trim());

    if(!country){
        console.log("Hatalı ülke girişi yaptınız.");
        return;
    }
    console.log(country.getSummary());
}

async function addFavorites(){
    const countryName = await rl.question("Favorilere eklenecek ülkeyi giriniz: ");
    const country = await fetchCountry(countryName.toLowerCase().trim());
    if(!country){
        console.log("Hatalı ülke girişi yaptınız.");
        return;
    }
    addToFavorites(country.name);
}

async function compareCountries(country1,country2){
    const firstCountry = await fetchCountry(country1);
    const secondCountry = await fetchCountry(country2);

    if (!firstCountry || !secondCountry){
        console.log("Ülkelerden biri bulunamadı. Lütfen tekrar deneyin.");
        return;
    }

    const firstRiskScore = firstCountry.getRiskScore();
    const secondRiskScore = secondCountry.getRiskScore();

    let populationResult;
    if (firstCountry.population > secondCountry.population){
        populationResult = `${firstCountry.name} daha kalabalık`;
    } else if (secondCountry.population > firstCountry.population){
        populationResult = `${secondCountry.name} daha kalabalık`;
    } else {
        populationResult = `İki ülkenin nüfusu eşit`;
    }

    let regionResult;
    if (firstCountry.region === secondCountry.region) {
        regionResult = "Aynı";
    } else {
        regionResult = "Farklı";
    }

    let currencyResult;
    if (firstCountry.currency === secondCountry.currency) {
        currencyResult = "Aynı";
    } else {
        currencyResult = "Farklı";
    }

    let riskResult;
    if (firstRiskScore > secondRiskScore) {
        riskResult = `${firstCountry.name} daha güvenli görünüyor`;
    } else if (secondRiskScore > firstRiskScore) {
        riskResult = `${secondCountry.name} daha güvenli görünüyor`;
    } else {
        riskResult = "İki ülkenin risk skoru eşit";
    }

    console.log(`
        ${firstCountry.name} vs ${secondCountry.name}

        Nüfus: ${populationResult}
        Bölge: ${regionResult}
        Para birimi: ${currencyResult}
        Risk skoru: ${riskResult}

        ${firstCountry.name} Risk Skoru: ${firstRiskScore}/100
        ${secondCountry.name} Risk Skoru: ${secondRiskScore}/100
    `);
}

async function calculateRiskScore(){
    const countryName = await rl.question("Risk skoru hesaplanacak ülkeyi giriniz: ");
    const country = await fetchCountry(countryName.toLowerCase().trim());

    if (!country) {
        console.log("Hatalı ülke girişi yaptınız.");
        return;
    }

    console.log(`${country.name} Seyahat Skoru: ${country.getRiskScore()}/100`);
    console.log(`Durum: ${country.getTravelAdvice()}`);
}

async function createReport() {
    const countryName = await rl.question("Rapor oluşturulacak ülkeyi giriniz: ");
    const country = await fetchCountry(countryName);

    if (!country) {
        console.log("Hatalı ülke girişi yaptınız.");
        return;
    }

    console.log(country.getReport());
}

async function main() {
    while(true){
        printMenu();
        const choice = parseInt(await rl.question("Seçiminiz: "));

        switch(choice){
            case 1:
                console.log("Ülke arama işlemi başlatılıyor");
                await searchCountry();
                break;
            case 2:
                console.log("Favorilere ekleniyor.");
                await addFavorites();
                break;
            case 3:
                showFavorites();
                break;
            case 4:
                console.log("Ülke karşılaştırma işlemi başlıyor.");
                const country1 = await rl.question("Karşılaştırmak istediğiniz ilk ülkeyi giriniz : ");
                const country2 = await rl.question("Karşılaştırmak istediğiniz ikinci ülkeyi giriniz : ");
                await compareCountries(country1,country2);
                break;
            case 5:
                console.log("Seyahat risk skoru hesaplanıyor.");
                await calculateRiskScore();
                break;
            case 6:
                console.log("Arama geçmişi listeleniyor.");
                showHistory();
                break;
            case 7:
                console.log("Mini rapor oluşturuluyor.");
                await createReport();
                break;
            case 8:
                console.log("Programdan çıkılıyor.");
                rl.close();
                return;
            default:
                console.log("Geçersiz seçim. Lütfen 1-8 arası bir değer giriniz.");
                break;
        }
    }
}
main()