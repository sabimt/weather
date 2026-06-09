const weatherCardContainer = document.querySelector("#weather-card");
const forecastContainer = document.querySelector(".forecast-container");

async function getCoordinates(city){
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    try{
        const response = await fetch(geoUrl);
        const data = await response.json();
        if(!data.results || data.results.length ===0){
            alert(`Could not find a city named "${city}".Please try again!`);
            return null;
        
        }
        const topResult = data.results[0];
        return{
            latitude: topResult.latitude,
            longitude: topResult.longitude,
            displayName: `${topResult.name}, ${topResult.country || ''}`
        };
    }
    catch(error){
        console.error(" Geocoding Error: ", error);
        alert("Error trying to process city coordinates.");
        return null;

    }
}

async function fetchingWeather(lat, lon){
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`;
    try{
        const response = await fetch(url);
        const data = await response.json();
        if(data.error===true){
            alert(`API error: ${data.reason}`);
            return null;
        }
        return data;

    }
    catch(error){
        console.error("Network Error: ", error);
        alert("Failed to reach the weather server.");
        return null;

    }
}
//current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code;
// UI display function 
function displayWeather(displayName, data) {
    const current = data.current;
    const units = data.current_units;

    // Target the ID container safely without it being null
    weatherCardContainer.innerHTML = `
        <h2>${displayName}</h2>
        <div class="temperature">${current.temperature_2m}${units.temperature_2m}</div>
        <div class="weather-icon"><span style="font-size: 3rem;"></span></div>
        <div class="details">
            <p>${getWeatherEmoji(current.weather_code)} Wind: ${current.wind_speed_10m} ${units.wind_speed_10m}</p>
            <p>${getWeatherEmoji(current.weather_code)} Humidity: ${current.relative_humidity_2m}${units.relative_humidity_2m}</p>
        </div>
    `;
}


function displayForecast(data){

    const daily = data.daily;

    forecastContainer.innerHTML = "";

    for(let i = 0; i < daily.time.length; i++){

        forecastContainer.innerHTML += `
            <div class="forecast-card">

                <h3>${daily.time[i]}</h3>

                <div style="font-size:2rem;">
                    🌤️
                </div>

                <p>
                    Max:
                    ${daily.temperature_2m_max[i]}°C
                </p>

                <p>
                    Min:
                    ${daily.temperature_2m_min[i]}°C
                </p>

            </div>
        `;
    }
}
function getWeatherEmoji(code){

    if(code === 0){
        return "☀️";
    }

    if(code >= 1 && code <= 3){
        return "⛅";
    }

    if(code >= 45 && code <= 48){
        return "🌫️";
    }

    if(code >= 51 && code <= 67){
        return "🌧️";
    }

    if(code >= 71 && code <= 77){
        return "❄️";
    }

    if(code >= 80 && code <= 82){
        return "🌦️";
    }

    if(code >= 95){
        return "⛈️";
    }

    return "🌍";
}