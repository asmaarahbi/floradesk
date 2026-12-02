// Météo avec l'API Open-Meteo
import { saveCity } from "./storage.js"
const weatherBox = document.getElementById("weatherBox")

export async function loadWeather(city) {
  if (city === "") {
    weatherBox.textContent = "Écris le nom d'une ville."
    return
  }

  // Loader
  weatherBox.textContent = "Chargement..."

  try {
    // trouver la latitude et la longitude de la ville
    const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?count=1&language=fr&name=" + encodeURIComponent(city)
    const geoResponse = await fetch(geoUrl)
    const geoData = await geoResponse.json()

    if (!geoData.results) {
      weatherBox.textContent = "Ville introuvable."
      return
    }

    const place = geoData.results[0]

    //  demander la meteo de cet endroit
    const weatherUrl = "https://api.open-meteo.com/v1/forecast?current=temperature_2m,precipitation,wind_speed_10m&latitude=" + place.latitude + "&longitude=" + place.longitude
    const weatherResponse = await fetch(weatherUrl)
    const weatherData = await weatherResponse.json()
    const weather = weatherData.current

    // conseil simple pour l'arrosage
    let advice = "Conditions normales : arrosage habituel."
    if (weather.precipitation > 0) {
      advice = "Risque de pluie : réduire l'arrosage extérieur."
    } else if (weather.temperature_2m >= 30) {
      advice = "Forte chaleur : surveiller l'hydratation."
    }

    saveCity(city)
    weatherBox.innerHTML =
      '<p>' + place.name + '</p>' +
      '<p class="text-3xl font-bold">' + weather.temperature_2m + ' °C</p>' +
      '<p>Vent : ' + weather.wind_speed_10m + ' km/h - Pluie : ' + weather.precipitation + ' mm</p>' +
      '<p class="text-green-400 mt-2">' + advice + '</p>'
  } catch (error) {
    // Pas d internet ou API en panne
    weatherBox.textContent = "Erreur réseau : météo indisponible."
  }
}
