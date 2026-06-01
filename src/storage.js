const searchHistory = [];
const favoriteCountries = new Set();
const comparisonList = [];
const countryCache = new Map();

function addToHistory(countryName){
    searchHistory.push({
        date : new Date(),
        country : countryName 
    });
}

function showHistory(){
    if(searchHistory.length === 0){
        console.log("Henüz bir ülke araması yapılmadı");
        return;
    }
    searchHistory.forEach((item) => {
        console.log(`${item.date.toLocaleString("tr-TR")} - ${item.country}`);
    });
}

function addToFavorites(countryName){
    if(favoriteCountries.has(countryName)){
        console.log("Ülke zaten favorilerde var!");
    } else{
        favoriteCountries.add(countryName);
        console.log("Favorilere eklendi");
    }
}

function showFavorites(){
    if(favoriteCountries.size === 0){
        console.log("Favori listesi boş");
        return;
    }
    console.log("FAVORİLER");
    favoriteCountries.forEach(countries => {
        console.log(countries);
    })
}

export {
    searchHistory,
    favoriteCountries,
    comparisonList,
    countryCache,
    addToHistory,
    showHistory,
    addToFavorites,
    showFavorites
};