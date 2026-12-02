// Sauvegarde dans le localStorage

export function savePlants(plants) {
  localStorage.setItem("plants", JSON.stringify(plants))
}

// Renvoie les plantes sauvegardees ou null s il n en a pas
export function loadPlants() {
  const text = localStorage.getItem("plants")

  if (text === null) {
    return null
  }

  return JSON.parse(text)
}

export function saveCity(city) {
  localStorage.setItem("city", city)
}

// Renvoie la derniere ville ou Marrakech si on n en a pas
export function loadCity() {
  const city = localStorage.getItem("city")

  if (city === null) {
    return "Marrakech"
  }

  return city
}