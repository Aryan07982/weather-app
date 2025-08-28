# weather-app

🌦️ Weather App

A simple weather web app that lets you check real-time weather information for cities or countries using the OpenWeather API.

✨ Features

Search by city or country name.

Fetches live weather data from OpenWeather API.

Displays temperature, humidity, wind speed, and more.

Alerts the user in case of:

Invalid or empty input

Network/API errors

⚠️ Known Limitations

Some inputs may return unexpected locations.

Example: Searching "India" shows the weather of a place called Innichen.

This happens because of how the OpenWeather API indexes and searches places.

The issue is with the API itself, not the code.

🚀 How it Works

User enters a city/country name.

The app calls the OpenWeather API.

Weather data is fetched as JSON.

The page updates dynamically with JavaScript.

🛠️ Tech Stack

HTML

CSS

JavaScript

OpenWeather API
