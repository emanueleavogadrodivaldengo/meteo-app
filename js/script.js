const input = document.getElementById('cityInput');
const btn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');
const cityName = document.getElementById('cityName');
const temp = document.getElementById('temp');
const desc = document.getElementById('description');

// Traduttore dei codici meteo
function getWeaterText(code) {
    if (code === 0) return "Cielo Sereno ☀️";
    if (code >= 1 && code <= 3) return "Nuvoloso ☁️";
    if (code >= 51 && code <= 67) return "Pioggia 🌧️";
    if (code >= 95) return "Temporale ⚡";
    return "Meteo Variabile";
}

async function checkWeather() {
    const city = input.value;
    if (!city) return;

    try {
        // 1. Troviamo le coordinate della città
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=it&format=json`);
        const geoData = await geoRes.json();

        if (!geoData.results) {
            alert("Città non trovata!");
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];

        // 2. Usiamo le coordinate per il meteo
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        const weatherData = await weatherRes.json();

        // 3. Mostriamo i dati
        cityName.innerText = name;
        temp.innerText = Math.round(weatherData.current_weather.temperature) + "°C";
        desc.innerText = getWeaterText(weatherData.current_weather.weathercode);
        
        weatherInfo.style.display = "block";

    } catch (error) {
        console.error(error);
        alert("Errore nel caricamento!");
    }
}

btn.addEventListener('click', checkWeather);