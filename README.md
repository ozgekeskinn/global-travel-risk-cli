# Global Travel Risk CLI

Global Travel Risk CLI, kullanıcıdan ülke adı alarak REST Countries API üzerinden ülke bilgilerini çeken, bu bilgileri nesne tabanlı yapı ile işleyen ve konsol üzerinden seyahat risk analizi yapan bir JavaScript CLI projesidir.

Bu proje; modern JavaScript yapıları, API kullanımı, nesne tabanlı programlama, modüler dosya yönetimi, cache sistemi, favori ülke listesi, arama geçmişi, ülke karşılaştırma ve mini rapor üretimi gibi birçok konuyu tek bir uygulama içerisinde birleştirir.

Proje terminal üzerinden çalışır. Kullanıcı menüden işlem seçer, ülke adı girer ve sistem ilgili ülkeye ait bilgileri API üzerinden getirerek kullanıcıya gösterir.

---

## İçindekiler

* [1 - Proje Amacı](#1---proje-amacı)
* [2 - Kullanılan Teknolojiler](#2---kullanılan-teknolojiler)
* [3 - Proje Özeti](#3---proje-özeti)
* [4 - Dosya Yapısı](#4---dosya-yapısı)
* [5 - Kurulum ve Çalıştırma](#5---kurulum-ve-çalıştırma)
* [6 - package.json Dosyası](#6---packagejson-dosyası)
* [7 - Uygulama Akışı](#7---uygulama-akışı)
* [8 - app.js Dosyası](#8---appjs-dosyası)

  * [8.1 - Menü Sistemi](#81---menü-sistemi)
  * [8.2 - Ülke Arama Özelliği](#82---ülke-arama-özelliği)
  * [8.3 - Favorilere Ekleme Özelliği](#83---favorilere-ekleme-özelliği)
  * [8.4 - Favorileri Listeleme Özelliği](#84---favorileri-listeleme-özelliği)
  * [8.5 - Ülke Karşılaştırma Özelliği](#85---ülke-karşılaştırma-özelliği)
  * [8.6 - Seyahat Risk Skoru Hesaplama](#86---seyahat-risk-skoru-hesaplama)
  * [8.7 - Arama Geçmişi Özelliği](#87---arama-geçmişi-özelliği)
  * [8.8 - Mini Rapor Oluşturma](#88---mini-rapor-oluşturma)
* [9 - services.js Dosyası](#9---servicesjs-dosyası)

  * [9.1 - API Kullanımı](#91---api-kullanımı)
* [10 - classes.js Dosyası](#10---classesjs-dosyası)

  * [10.1 - Country Class](#101---country-class)
  * [10.1.1 - getSummary Metodu](#1011---getsummary-metodu)
  * [10.1.2 - getRiskScore Metodu](#1012---getriskscore-metodu)
  * [10.1.3 - getReport Metodu](#1013---getreport-metodu)
  * [10.2 - TravelCountry Class](#102---travelcountry-class)
  * [10.2.1 - getTravelAdvice Metodu](#1021---gettraveladvice-metodu)
* [11 - storage.js Dosyası](#11---storagejs-dosyası)

  * [11.1 - showHistory Fonksiyonu](#111---showhistory-fonksiyonu)
  * [11.2 - addToFavorites Fonksiyonu](#112---addtofavorites-fonksiyonu)
  * [11.3 - showFavorites Fonksiyonu](#113---showfavorites-fonksiyonu)
  * [11.4 - countryCache](#114---countrycache)
* [12 - Hata Yönetimi](#12---hata-yönetimi)
* [13 - Örnek Kullanım Senaryosu](#13---örnek-kullanım-senaryosu)

  * [13.1 - Ülke Arama](#131---ülke-arama)
  * [13.2 - Favorilere Ekleme](#132---favorilere-ekleme)
  * [13.3 - Favorileri Listeleme](#133---favorileri-listeleme)
  * [13.4 - Ülke Karşılaştırma](#134---ülke-karşılaştırma)
  * [13.5 - Seyahat Risk Skoru Hesaplama](#135---seyahat-risk-skoru-hesaplama)
  * [13.6 - Arama Geçmişini Gösterme](#136---arama-geçmişini-gösterme)
  * [13.7 - Mini Rapor Oluşturma](#137---mini-rapor-oluşturma)
* [14 - Projenin Güçlü Yönleri](#projenin-güçlü-yönleri)
* [15 - Geliştirilebilir Özellikler](#geliştirilebilir-özellikler)
* [16 - Sonuç](#sonuç)

---

## 1 - Proje Amacı

Bu projenin amacı, JavaScript ile gerçek bir API üzerinden veri çekerek bu veriyi anlamlı bir şekilde işleyen konsol tabanlı bir uygulama geliştirmektir.

Projede kullanıcı, terminal üzerinden bir ülke adı girer. Uygulama bu ülkeye ait bilgileri REST Countries API üzerinden çeker. Gelen veriler doğrudan kullanılmaz; önce sadeleştirilir, daha sonra class yapısı ile oluşturulan nesnelere dönüştürülür. Böylece ülke bilgileri daha düzenli, okunabilir ve yönetilebilir hale gelir.

Bu proje özellikle şu konuları pratik etmek için geliştirilmiştir:

* Modern JavaScript kullanımı
* Node.js ortamında CLI uygulaması geliştirme
* API'den veri çekme
* `async / await` kullanımı
* `fetch` ile HTTP isteği gönderme
* JSON veri işleme
* Class yapısı
* Inheritance kullanımı
* Array, Set ve Map veri yapıları
* Cache sistemi
* Favori ülke sistemi
* Arama geçmişi tutma
* Hata yönetimi
* Konsol tabanlı menü sistemi
* Basit risk skoru algoritması oluşturma
* Kullanıcıya mini ülke raporu sunma

---

## 2 - Kullanılan Teknolojiler

| Teknoloji          | Açıklama                                                                                       |
| ------------------ | ---------------------------------------------------------------------------------------------- |
| JavaScript         | Projenin ana programlama dilidir.                                                              |
| Node.js            | Projenin terminal üzerinden çalışmasını sağlar.                                                |
| ES Modules         | `import` ve `export` yapıları ile dosyalar arası bağlantı kurmak için kullanılmıştır.          |
| REST Countries API | Ülke bilgilerini almak için kullanılan dış API'dir.                                            |
| readline/promises  | Kullanıcıdan terminal üzerinden veri almak için kullanılmıştır.                                |
| Fetch API          | API'ye HTTP isteği göndermek için kullanılmıştır.                                              |
| Map                | Aynı ülke tekrar arandığında API'ye yeniden gitmemek için cache sistemi olarak kullanılmıştır. |
| Set                | Favori ülke listesinde tekrar eden kayıtları engellemek için kullanılmıştır.                   |
| Array              | Arama geçmişini sıralı şekilde tutmak için kullanılmıştır.                                     |

---

## 3 - Proje Özeti

Uygulama çalıştırıldığında kullanıcıya konsol üzerinde bir menü gösterilir. Kullanıcı bu menü üzerinden yapmak istediği işlemi seçer.

Menü yapısı şu şekildedir:

```txt
GLOBAL TRAVEL RISK CLI

1 - Ülke ara
2 - Favorilere ekle
3 - Favorileri listele
4 - Ülke karşılaştır
5 - Seyahat risk skoru hesapla
6 - Arama geçmişini göster
7 - Mini rapor
8 - Çıkış
```

Bu yapı sayesinde kullanıcı terminal üzerinden farklı ülkelere ait bilgileri çekebilir, ülkeleri favorilerine ekleyebilir, favorilerini listeleyebilir, iki ülkeyi karşılaştırabilir, seyahat risk skorunu hesaplayabilir ve ülke hakkında mini rapor oluşturabilir.

---

## 4 - Dosya Yapısı

Proje modüler bir dosya yapısına sahiptir. Kodlar tek bir dosyada toplanmamış, görevlerine göre farklı dosyalara ayrılmıştır.

```txt
global-travel-risk-cli/
│
├── package.json
├── app.js
├── classes.js
├── services.js
└── storage.js
```

Dosyaların görevleri genel olarak şu şekildedir:

| Dosya          | Görevi                                                                         |
| -------------- | ------------------------------------------------------------------------------ |
| `package.json` | Proje bilgilerini ve Node.js modül ayarlarını tutar.                           |
| `app.js`       | Ana uygulama dosyasıdır. Menü sistemi ve kullanıcı işlemleri burada yönetilir. |
| `classes.js`   | `Country` ve `TravelCountry` class yapılarını içerir.                          |
| `services.js`  | API'den ülke verisi çekme işlemini yapar.                                      |
| `storage.js`   | Arama geçmişi, favoriler ve cache verilerini yönetir.                          |

---

## 5 - Kurulum ve Çalıştırma

Bu proje Node.js üzerinde çalışan bir CLI uygulamasıdır. Bu nedenle projeyi çalıştırmadan önce bilgisayarda Node.js kurulu olmalıdır. Node.js kurulu olup olmadığını kontrol etmek için terminal veya komut satırında şu komut çalıştırılabilir:

```bash
node -v
```

Eğer ekrana Node.js sürümü geliyorsa kurulum yapılmış demektir. Örnek çıktı:

```bash
v20.11.0
```

Proje şu komut ile çalıştırılabilir: 

```bash
node src/app.js
```

---

## 6 - package.json Dosyası

`package.json` dosyası projenin temel bilgilerini ve modül tipini belirtir.

```json
{
  "name": "global-travel-risk-cli",
  "version": "1.0.0",
  "type": "module",
  "main": "src/app.js"
}
```

Bu dosyada yer alan `"type": "module"` ifadesi önemlidir. Çünkü projede CommonJS yapısı yerine ES Modules yapısı kullanılmıştır.

Yani dosyalar arasında bağlantı kurmak için şu yapılar kullanılır:

```js
import { fetchCountry } from "./services.js";
export { fetchCountry };
```

Eğer `"type": "module"` yazılmasaydı, Node.js bu `import` ve `export` yapılarını doğrudan desteklemeyebilirdi.

---

## 7 - Uygulama Akışı

Uygulamanın ana çalışma mantığı `app.js` dosyasındaki `main()` fonksiyonu üzerinden ilerler. Program çalıştığında sürekli olarak menü gösterilir. Kullanıcı bir seçim yapar ve bu seçime göre ilgili işlem çalıştırılır. Kullanıcı çıkış seçeneğini seçene kadar program çalışmaya devam eder. Genel akış şu şekildedir:

1. Menü ekrana yazdırılır.
2. Kullanıcıdan seçim alınır.
3. Seçim `switch-case` yapısı ile kontrol edilir.
4. Seçime uygun fonksiyon çalıştırılır.
5. İşlem tamamlanınca menü tekrar gösterilir.
6. Kullanıcı `8 - Çıkış` seçeneğini seçerse program sonlanır.

---

## 8 - app.js Dosyası

`app.js`, projenin ana dosyasıdır. Kullanıcı ile doğrudan iletişim kuran dosyadır. Bu dosyada şu işlemler yapılır:

* Terminalden kullanıcı girişi alınır.
* Menü ekrana yazdırılır.
* Kullanıcının seçimine göre ilgili fonksiyon çalıştırılır.
* Ülke arama işlemi başlatılır.
* Favorilere ülke eklenir.
* Favoriler listelenir.
* İki ülke karşılaştırılır.
* Seyahat risk skoru hesaplanır.
* Arama geçmişi görüntülenir.
* Mini rapor oluşturulur.
* Programdan çıkış yapılır.

---

### 8.1 - Menü Sistemi

Menü sistemi `printMenu()` fonksiyonu ile oluşturulmuştur.

```js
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
```

Bu fonksiyon, kullanıcıya hangi işlemleri yapabileceğini gösterir. Menü her işlemden sonra tekrar ekrana gelir. Böylece kullanıcı uygulamayı kapatmadan birden fazla işlem yapabilir.

---

### 8.2 - Ülke Arama Özelliği

Ülke arama işlemi `searchCountry()` fonksiyonu ile yapılır. Kullanıcıdan ülke adı alınır:

```js
const countryName = await rl.question("Ülke adı giriniz: ");
```

Daha sonra bu ülke adı `fetchCountry()` fonksiyonuna gönderilir:

```js
const country = await fetchCountry(countryName.toLowerCase().trim());
```

Burada `toLowerCase()` ve `trim()` kullanılmıştır.

* `toLowerCase()` girilen metni küçük harfe çevirir.
* `trim()` metnin başındaki ve sonundaki boşlukları temizler.

Bu sayede kullanıcı ülke adını büyük harfle, küçük harfle veya boşluklu girse bile sistem daha sağlıklı çalışır. Eğer ülke bulunamazsa kullanıcıya hata mesajı gösterilir:

```js
if(!country){
    console.log("Hatalı ülke girişi yaptınız.");
    return;
}
```

Eğer ülke bulunursa ülkenin özeti ekrana yazdırılır:

```js
console.log(country.getSummary());
```

Örnek çıktı:

```txt
name: "Turkey",
capital: "Ankara",
population: "85326000",
region: "Asia",
currency: "TRY"
```

---

### 8.3 - Favorilere Ekleme Özelliği

Kullanıcı istediği ülkeyi favorilerine ekleyebilir. Bu işlem `addFavorites()` fonksiyonu ile yapılır. Önce kullanıcıdan favorilere eklenecek ülke adı alınır.

```js
const countryName = await rl.question("Favorilere eklenecek ülkeyi giriniz: ");
```

Sonra ülke API üzerinden aranır:

```js
const country = await fetchCountry(countryName.toLowerCase().trim());
```

Eğer ülke bulunamazsa işlem durdurulur:

```js
if(!country){
    console.log("Hatalı ülke girişi yaptınız.");
    return;
}
```

Ülke bulunursa favorilere eklenir:

```js
addToFavorites(country.name);
```

Favorilere ekleme işlemi `storage.js` dosyasında bulunan `addToFavorites()` fonksiyonu ile yapılır.

---

### 8.4 - Favorileri Listeleme Özelliği

Favorileri listeleme işlemi `showFavorites()` fonksiyonu ile yapılır. Bu fonksiyon `storage.js` dosyasında bulunur. Eğer favori listesi boşsa kullanıcıya şu mesaj gösterilir:

```txt
Favori listesi boş
```

Eğer favori ülke varsa şu şekilde listelenir:

```txt
FAVORİLER
Turkey
Germany
France
```

Favorilerin tutulması için `Set` kullanılmıştır. `Set`, aynı değeri birden fazla kez tutmaz. Bu nedenle aynı ülke tekrar favorilere eklenemez.

---

### 8.5 - Ülke Karşılaştırma Özelliği

Ülke karşılaştırma işlemi `compareCountries()` fonksiyonu ile yapılır. Kullanıcıdan iki farklı ülke adı alınır:

```js
const country1 = await rl.question("Karşılaştırmak istediğiniz ilk ülkeyi giriniz : ");
const country2 = await rl.question("Karşılaştırmak istediğiniz ikinci ülkeyi giriniz : ");
```

Daha sonra iki ülke de API üzerinden getirilir. Eğer ülkelerden biri bulunamazsa kullanıcıya hata mesajı gösterilir. Karşılaştırma yapılırken şu alanlar dikkate alınır:

* Nüfus
* Bölge
* Para birimi
* Risk skoru

Örnek çıktı:

```txt
Turkey vs Germany

Nüfus: Turkey daha kalabalık
Bölge: Farklı
Para birimi: Farklı
Risk skoru: Germany daha güvenli görünüyor

Turkey Risk Skoru: 85/100
Germany Risk Skoru: 90/100
```

---

### 8.6 - Seyahat Risk Skoru Hesaplama

Seyahat risk skoru hesaplama işlemi `calculateRiskScore()` fonksiyonu ile yapılır. Kullanıcıdan ülke adı alınır. Sonra ülke API'den getirilir. Eğer ülke bulunursa risk skoru ve seyahat yorumu ekrana yazdırılır.Örnek çıktı:

```txt
Turkey Seyahat Skoru: 85/100
Durum: Genel olarak seyahat için uygun görünüyor.
```

---

### 8.7 - Arama Geçmişi Özelliği

Uygulamada kullanıcı tarafından aranan ülkeler arama geçmişine eklenir. Arama geçmişi `storage.js` dosyasında bulunan `searchHistory` array'i ile tutulur. Bir ülke başarıyla arandığında `addToHistory()` fonksiyonu çalışır.

---

### 8.8 - Mini Rapor Oluşturma

Mini rapor oluşturma işlemi `createReport()` fonksiyonu ile yapılır. Kullanıcıdan rapor oluşturulacak ülke adı alınır. Sonra ülke bilgileri API'den çekilir. Eğer ülke bulunursa `getReport()` metodu çalıştırılır. Örnek çıktı:

```txt
COUNTRY INTELLIGENCE REPORT

Ülke: Turkey
Başkent: Ankara
Bölge: Asia
Nüfus: 85326000
Para Birimi: TRY
Risk Skoru: 85/100
Seyahat Yorumu: Genel olarak seyahat için uygun görünüyor.
```

Bu özellik sayesinde kullanıcı, aradığı ülke hakkında daha düzenli ve rapor formatına yakın bir çıktı alabilir.

---


Burada her arama için iki bilgi saklanır:

* Aramanın yapıldığı tarih ve saat
* Aranan ülke adı

Arama geçmişini göstermek için `showHistory()` fonksiyonu kullanılır. Örnek çıktı:

```txt
21.05.2026 19:42 - Turkey
21.05.2026 19:45 - Germany
```

Burada `toLocaleString("tr-TR")` kullanıldığı için tarih ve saat Türkiye formatına uygun şekilde gösterilir.

---

## 9 - services.js Dosyası

`services.js` dosyası API işlemlerinden sorumludur. Bu dosyada `fetchCountry()` fonksiyonu bulunur.Bu fonksiyonun yaptığı işlemler sırasıyla şunlardır:

1. Kullanıcının girdiği ülke adı düzenlenir.
2. Ülkenin cache içinde olup olmadığı kontrol edilir.
3. Cache içinde varsa veri oradan döndürülür.
4. Cache içinde yoksa REST Countries API'ye istek gönderilir.
5. API cevabı kontrol edilir.
6. Gelen veri JSON formatına çevrilir.
7. Ülke bilgileri JSON içinden alınır.
8. Bu bilgilerle `TravelCountry` nesnesi oluşturulur.
9. Oluşturulan nesne cache'e eklenir.
10. Ülke arama geçmişine kaydedilir.
11. Ülke nesnesi geri döndürülür.
12. Hata oluşursa kullanıcıya hata mesajı gösterilir.

---

### 9.1 - API Kullanımı

Projede ülke bilgileri REST Countries API üzerinden alınır. Kullanılan endpoint yapısı şu şekildedir:

```txt
https://restcountries.com/v3.1/name/{countryName}
```

Örnek:

```txt
https://restcountries.com/v3.1/name/turkey
```

API'den gelen veriler oldukça detaylıdır. Ancak proje içerisinde yalnızca ihtiyaç duyulan bilgiler alınmıştır. Kullanılan bilgiler:

```js
const countryName = data[0].name.common;
const capital = data[0].capital[0];
const population = data[0].population;
const region = data[0].region;
const currency = Object.keys(data[0].currencies)[0];
```

Burada API'den gelen veriler sadeleştirilerek uygulama içinde kullanılacak hale getirilmiştir.

---

## 10 - classes.js Dosyası

`classes.js` dosyasında projenin nesne tabanlı yapısı bulunur. Bu dosyada iki class vardır:

* `Country`
* `TravelCountry`

---

### 10.1 - Country Class

`Country` class'ı ülkeye ait temel bilgileri tutmak için oluşturulmuştur. Bu class içinde şu özellikler bulunur:

| Özellik      | Açıklama                         |
| ------------ | -------------------------------- |
| `name`       | Ülke adını tutar.                |
| `capital`    | Ülkenin başkentini tutar.        |
| `population` | Ülkenin nüfus bilgisini tutar.   |
| `region`     | Ülkenin bulunduğu bölgeyi tutar. |
| `currency`   | Ülkenin para birimini tutar.     |

---

### 10.1.1 - getSummary Metodu

`getSummary()` metodu, ülkeye ait bilgileri özet formatında döndürür.

```js
getSummary(){
    return `
    name: "${this.name}",
    capital: "${this.capital}",
    population: "${this.population}",
    region: "${this.region}",
    currency: "${this.currency}"
    `;
}
```

---

### 10.1.2 - getRiskScore Metodu

`getRiskScore()` metodu, ülkeye ait basit bir seyahat risk skoru hesaplar. Başlangıç skoru 100 olarak belirlenmiştir.Daha sonra bazı durumlara göre bu skordan puan düşülür. Risk skoru hesaplama kuralları:

| Durum                                | Düşülen Puan |
| ------------------------------------ | ------------ |
| Nüfus 100.000.000'dan büyükse        | -10          |
| Başkent bilgisi yoksa                | -15          |
| Para birimi yoksa                    | -10          |
| Bölge bilgisi yoksa                  | -10          |
| API verisinde temel bilgiler eksikse | -20          |

Bu algoritma gerçek bir güvenlik analizi değildir. Proje kapsamında API verilerinden basit bir puanlama sistemi oluşturmak için geliştirilmiştir.

---

### 10.1.3 - getReport Metodu

`getReport()` metodu, ülke bilgilerini rapor formatında döndürür.

```js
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
```

Bu metot içinde hem ülke bilgileri hem de risk skoru gösterilir. Ayrıca `getTravelAdvice()` metodu kullanılarak seyahat yorumu da eklenir.

---

### 10.2 - TravelCountry Class

`TravelCountry`, `Country` class'ından türetilmiş bir class'tır.Burada `extends` anahtar kelimesi ile `Country` class'ının özellikleri miras alınır. `super()` ise üst class olan `Country` class'ının constructor metodunu çalıştırır. Bu sayede `TravelCountry` class'ı, `Country` class'ındaki tüm özellikleri kullanabilir.

---

### 10.2.1 - getTravelAdvice Metodu

`TravelCountry` class'ı içinde `getTravelAdvice()` metodu bulunur. Bu metot, risk skoruna göre kullanıcıya seyahat yorumu verir. Yorumlama mantığı şu şekildedir:

| Risk Skoru    | Yorum                                                               |
| ------------- | ------------------------------------------------------------------- |
| 85 ve üzeri   | Genel olarak seyahat için uygun görünüyor.                          |
| 60 - 84 arası | Orta risk seviyesinde. Seyahat öncesi bilgileri kontrol et.         |
| 60 altı       | Dikkatli olunmalı. Ülke verilerinde eksik veya riskli bilgiler var. |

Bu yapı sayesinde kullanıcı sadece sayısal skor değil, skora bağlı açıklayıcı bir seyahat yorumu da görür.

---
## 11 - storage.js Dosyası

`storage.js` dosyası, uygulama içinde geçici olarak kullanılan verilerin tutulduğu ve bu veriler üzerinde işlem yapan yardımcı fonksiyonların bulunduğu dosyadır. Bu dosyada arama geçmişi, favori ülkeler ve cache sistemi yönetilir. Ayrıca bu veriler ve fonksiyonlar `export` edilerek diğer dosyalarda da kullanılabilir hale getirilir.

---

### 11.1 - showHistory Fonksiyonu

`showHistory()` fonksiyonu, arama geçmişini ekrana yazdırmak için kullanılır. Fonksiyon ilk olarak `searchHistory` dizisinin boş olup olmadığını kontrol eder.Eğer kullanıcı henüz hiç ülke aramamışsa ekrana şu mesaj yazdırılır:

```txt
Henüz bir ülke araması yapılmadı
```

Eğer arama geçmişinde kayıt varsa `forEach()` ile tüm kayıtlar tek tek gezilir ve ekrana yazdırılır. Burada `toLocaleString("tr-TR")` kullanılarak tarih ve saat bilgisi Türkiye formatına uygun şekilde gösterilir.

Örnek çıktı:

```txt
21.05.2026 19:42 - Turkey
21.05.2026 19:45 - Germany
```

---

### 11.2 - addToFavorites Fonksiyonu

`addToFavorites()` fonksiyonu, kullanıcının girdiği ülkeyi favoriler listesine eklemek için kullanılır. Fonksiyon önce ülkenin favorilerde olup olmadığını kontrol eder. Eğer ülke zaten favorilerde varsa tekrar eklenmez ve kullanıcıya şu mesaj gösterilir:

```txt
Ülke zaten favorilerde var!
```

Eğer ülke favorilerde yoksa `add()` metodu ile `favoriteCountries` içine eklenir. Daha sonra kullanıcıya şu mesaj gösterilir:

```txt
Favorilere eklendi
```

Bu yapı sayesinde favori ülke listesi tekrar eden kayıtlardan korunmuş olur.

---

### 11.3 - showFavorites Fonksiyonu

`showFavorites()` fonksiyonu, kullanıcının favorilere eklediği ülkeleri ekrana yazdırır. Fonksiyon önce favori listesinin boş olup olmadığını kontrol eder. Burada `size`, `Set` içindeki eleman sayısını verir. Eğer favori ülke yoksa ekrana şu mesaj yazdırılır:

```txt
Favori listesi boş
```

Daha sonra `forEach()` ile favori ülkeler tek tek ekrana yazdırılır. Örnek çıktı:

```txt
FAVORİLER
Turkey
Germany
France
```

---

### 11.4 - countryCache

`countryCache`, daha önce API'den çekilen ülke verilerini saklamak için kullanılan bir `Map` yapısıdır.

```js
const countryCache = new Map();
```

Bu yapı sayesinde kullanıcı aynı ülkeyi tekrar aradığında uygulama REST Countries API'ye tekrar istek göndermez. Bunun yerine daha önce saklanan ülke verisini `countryCache` üzerinden getirir. `Map` yapısı key-value mantığıyla çalışır.

Bu projede:

| Map Alanı | Açıklama                                                           |
| --------- | ------------------------------------------------------------------ |
| Key       | Aranan ülkenin küçük harfe çevrilmiş ve boşlukları temizlenmiş adı |
| Value     | API'den gelen bilgilerle oluşturulan `TravelCountry` nesnesi       |

Eğer ülke cache içinde varsa veri doğrudan cache üzerinden alınır. Ülke cache içinde yoksa API'ye istek atılır ve gelen veri daha sonra cache'e kaydedilir:

```js
countryCache.set(searchKey,country);
```

Bu sistemin avantajları şunlardır:

* Gereksiz API isteklerini azaltır.
* Uygulamanın daha hızlı çalışmasını sağlar.
* Aynı ülke tekrar arandığında veri daha hızlı getirilir.
* API kullanımını daha verimli hale getirir.

---


## 12 - Hata Yönetimi

Projede hata yönetimi `try-catch` yapısı ile yapılmıştır. API isteği sırasında hata oluşursa veya kullanıcı geçersiz bir ülke adı girerse sistem tamamen durmaz. Bunun yerine kullanıcıya hata mesajı gösterilir. Bu yapı sayesinde uygulama daha güvenli ve kullanıcı dostu hale gelir. Kullanıcı yanlış ülke adı girerse şu mesaj gösterilir:

```txt
Ülke bulunamadı. Lütfen tekrar deneyin.
```

veya:

```txt
Hatalı ülke girişi yaptınız.
```

---

## 13 - Örnek Kullanım Senaryosu

### 13.1 - Ülke Arama

Kullanıcı menüden `1 - Ülke ara` seçeneğini seçer.

```txt
Seçiminiz: 1
Ülke adı giriniz: turkey
```

Program API'den Türkiye bilgilerini çeker ve ekrana yazdırır.

```txt
name: "Turkey",
capital: "Ankara",
population: "85326000",
region: "Asia",
currency: "TRY"
```

---

### 13.2 - Favorilere Ekleme

Kullanıcı menüden `2 - Favorilere ekle` seçeneğini seçer.

```txt
Seçiminiz: 2
Favorilere eklenecek ülkeyi giriniz: germany
```

Eğer ülke bulunursa favorilere eklenir.

```txt
Favorilere eklendi
```

---

### 13.3 - Favorileri Listeleme

Kullanıcı menüden `3 - Favorileri listele` seçeneğini seçer.

```txt
Seçiminiz: 3
```

Program favori ülkeleri listeler.

```txt
FAVORİLER
Germany
Turkey
```

---

### 13.4 - Ülke Karşılaştırma

Kullanıcı menüden `4 - Ülke karşılaştır` seçeneğini seçer.

```txt
Seçiminiz: 4
Karşılaştırmak istediğiniz ilk ülkeyi giriniz: turkey
Karşılaştırmak istediğiniz ikinci ülkeyi giriniz: germany
```

Program iki ülkeyi karşılaştırır.

```txt
Turkey vs Germany

Nüfus: Turkey daha kalabalık
Bölge: Farklı
Para birimi: Farklı
Risk skoru: Germany daha güvenli görünüyor

Turkey Risk Skoru: 85/100
Germany Risk Skoru: 90/100
```

---

### 13.5 - Seyahat Risk Skoru Hesaplama

Kullanıcı menüden `5 - Seyahat risk skoru hesapla` seçeneğini seçer.

```txt
Seçiminiz: 5
Risk skoru hesaplanacak ülkeyi giriniz: turkey
```

Program ülkeye ait risk skorunu hesaplar.

```txt
Turkey Seyahat Skoru: 85/100
Durum: Genel olarak seyahat için uygun görünüyor.
```

---

### 13.6 - Arama Geçmişini Gösterme

Kullanıcı menüden `6 - Arama geçmişini göster` seçeneğini seçer.

```txt
Seçiminiz: 6
```

Program daha önce aranan ülkeleri tarih ve saat bilgisiyle birlikte listeler.

```txt
21.05.2026 19:42 - Turkey
21.05.2026 19:45 - Germany
```

---

### 13.7 - Mini Rapor Oluşturma

Kullanıcı menüden `7 - Mini rapor` seçeneğini seçer.

```txt
Seçiminiz: 7
Rapor oluşturulacak ülkeyi giriniz: turkey
```

Program ülkeye ait mini rapor oluşturur.

```txt
COUNTRY INTELLIGENCE REPORT

Ülke: Turkey
Başkent: Ankara
Bölge: Asia
Nüfus: 85326000
Para Birimi: TRY
Risk Skoru: 85/100
Seyahat Yorumu: Genel olarak seyahat için uygun görünüyor.
```

---

## 14 - Projenin Güçlü Yönleri

Bu projenin güçlü yönleri şunlardır:

* Gerçek bir API ile çalışmaktadır.
* Konsol tabanlı kullanıcı etkileşimi vardır.
* Modüler dosya yapısı kullanılmıştır.
* Class ve inheritance mantığı uygulanmıştır.
* Cache sistemi ile gereksiz API istekleri azaltılmıştır.
* Favori sistemi `Set` ile kontrollü hale getirilmiştir.
* Arama geçmişi tarih bilgisiyle birlikte tutulmuştur.
* Risk skoru algoritması ile gelen veri analiz edilmiştir.
* Mini rapor çıktısı ile kullanıcıya düzenli bilgi sunulmuştur.
* Hata yönetimi sayesinde kullanıcı yanlış giriş yaptığında program bozulmaz.

---

## 15 - Geliştirilebilir Özellikler

Proje mevcut haliyle terminal üzerinde çalışan işlevsel bir CLI uygulamasıdır. Ancak ileride şu özellikler eklenerek daha gelişmiş hale getirilebilir:

* Favori ülkeleri kalıcı olarak dosyaya kaydetme
* Arama geçmişini JSON dosyasında saklama
* Ülkeleri kıtaya göre filtreleme
* Para birimine göre ülke arama
* Daha detaylı risk skoru algoritması ekleme
* Ülke bayrağı bilgisini gösterme
* Dil bilgilerini ekrana yazdırma
* Komşu ülkeleri listeleme
* Kullanıcıya daha renkli bir terminal arayüzü sunma
* Ülke karşılaştırmasını daha fazla kritere göre yapma
* API hatalarını daha detaylı sınıflandırma
* Web arayüzü ekleme
* Favorilerden ülke silme özelliği ekleme
* Arama geçmişini temizleme özelliği ekleme

---

## 16 - Sonuç

Global Travel Risk CLI, JavaScript ile geliştirilmiş konsol tabanlı bir ülke bilgi ve seyahat risk analiz uygulamasıdır. Proje, kullanıcıdan alınan ülke adına göre REST Countries API üzerinden veri çeker, bu veriyi class yapısı ile nesneye dönüştürür ve kullanıcıya anlamlı çıktılar sunar.

Projede modern JavaScript konuları pratik edilmiştir. `async / await`, `fetch`, JSON veri işleme, class, inheritance, Array, Set, Map, hata yönetimi ve modüler dosya yapısı gibi önemli konular gerçek bir uygulama üzerinde kullanılmıştır.

Bu proje sayesinde yalnızca API'den veri çekme işlemi değil, aynı zamanda gelen veriyi düzenleme, analiz etme, kullanıcıya sunma ve uygulama içinde yönetme süreçleri de uygulanmıştır.

Sonuç olarak Global Travel Risk CLI, hem JavaScript temellerini pekiştiren hem de gerçek API kullanımıyla pratik deneyim kazandıran geliştirilebilir bir CLI projesidir.