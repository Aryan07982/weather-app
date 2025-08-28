const API_KEY = '251a33e34a26751b7f7bd12bea2f1b48';
const cityName = document.querySelector(".city-name");
const temperature = document.querySelector(".temperature");
const feelsLike = document.querySelector(".feels-like")
const humidity = document.querySelector(".humidityStat");
const windSpeed = document.querySelector(".windSpeedStat");
const weatherIcon = document.querySelector("#weather-icon");
const searchBtn = document.querySelector(".search");
const citySearch = document.querySelector("#city-search");

function getWeather(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const cityNameData = data.name;
            const temperatureData = data.main.temp;
            const feelsLikeData = data.main.feels_like;
            const humidityData = data.main.humidity;
            const windSpeedData = data.wind.speed;
            const weatherIconCode = data.weather[0].icon;

            const iconUrl = `https://openweathermap.org/img/wn/${weatherIconCode}@4x.png`;

            weatherIcon.src = iconUrl;
            cityName.textContent = cityNameData;
            temperature.textContent = `${temperatureData}°C`;
            feelsLike.textContent = `feels like ${feelsLikeData}°C`;
            humidity.textContent = `${humidityData}%`;
            windSpeed.textContent = `${windSpeedData}kmph`;
        })
        .catch(error=>{
            alert("Could not fetch weather data. Check internet connection.");
            console.error(error);
        })
}

searchBtn.addEventListener('click', ()=>{
    getWeather(citySearch.value);
    citySearch.value = "";
})