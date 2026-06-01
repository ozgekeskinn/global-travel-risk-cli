class Country {
    constructor(name,capital,population,region,currency){
        this.name = name;
        this.capital = capital;
        this.population = population;
        this.region = region;
        this.currency = currency;
    }

    getSummary(){
        return `
        name: "${this.name}",
        capital: "${this.capital}",
        population: "${this.population}",
        region: "${this.region}",
        currency: "${this.currency}"
        `;
    }

    getRiskScore(){
        let score = 100;

        // nüfus çok yüksekse -10
        if (this.population > 100000000){
            score -= 10;
        }

        // başkent bilgisi yoksa -15
        if (!this.capital){
            score -= 15;
        }

        // para birimi yoksa -10
        if(!this.currency){
            score -= 10;
        }

        // bölge bilinmiyorsa -10
        if(!this.region){
            score -= 10;
        }
        
        // api verisi eksikse -20
        if(!this.name || !this.capital || !this.population || !this.region || !this.currency){
            score -= 20;
        }
        return score;
    }

    getReport(){
        return `
                  COUNTRY INTELLIGENCE REPORT

            Ülke: ${this.name}
            Başkent: ${this.capital}
            Bölge: ${this.region}
            Nüfus: ${this.population}
            Para Birimi: ${this.currency}
            Risk Skoru: ${this.getRiskScore()}/100
            Seyahat Yorumu: ${this.getTravelAdvice()}
        `;
    }
}

class TravelCountry extends Country{
    constructor(name,capital,population,region,currency){
        super(name,capital,population,region,currency);
    }

    getTravelAdvice(){
        const riskScore = this.getRiskScore();

        if(riskScore >= 85){
            return 'Genel olarak seyahat için uygun görünüyor.';
        } else if(riskScore >= 60) {
            return 'Orta risk seviyesinde. Seyahat öncesi bilgileri kontrol et';
        } else {
            return 'Dikkatli olunmalı. Ülke verilerinde eksik veya riskli bilgiler var.';
        }
    }
}

export { Country, TravelCountry };