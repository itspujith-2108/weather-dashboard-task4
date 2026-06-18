const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = cityInput.value.trim();

    if(city === ""){
        weatherResult.innerHTML = "Please enter a city name";
        return;
    }

    try {

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if(!geoData.results){
            weatherResult.innerHTML = "City not found";
            return;
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        weatherResult.innerHTML = `
            <h2>${city}</h2>
            <p>🌡 Temperature: ${weatherData.current.temperature_2m} °C</p>
            <p>💧 Humidity: ${weatherData.current.relative_humidity_2m}%</p>
            <p>🌬 Wind Speed: ${weatherData.current.wind_speed_10m} km/h</p>
        `;

    } catch(error) {

        weatherResult.innerHTML = `
            <p>Error fetching weather data.</p>
        `;

        console.error(error);
    }
}