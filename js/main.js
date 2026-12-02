import { state } from "./state.js"
import { getPlants } from "./api.js"
import { renderKpis, renderPlants } from "./render.js"
import { validateForm, resetErrors, watchFields } from "./validation.js"
import { loadWeather } from "./weather.js"
import { getVisiblePlants } from "./filters.js"
import { savePlants, loadPlants, loadCity } from "./storage.js"

const message = document.getElementById("message")
const form = document.getElementById("plantForm")
 const nameInput = document.getElementById("nameInput")
const categoryInput = document.getElementById("categoryInput")
const exposureInput = document.getElementById("exposureInput")
const qtyInput = document.getElementById("qtyInput")
const priceInput = document.getElementById("priceInput")
const imageInput = document.getElementById("imageInput")
const saveBtn = document.getElementById("saveBtn")
 const cancelBtn = document.getElementById("cancelBtn")
 const formTitle = document.getElementById("formTitle")
 
const searchInput = document.getElementById("searchInput")
const filterSelect = document.getElementById("filterSelect")
const sortSelect = document.getElementById("sortSelect")

// La plante qu on est en train de modifier null  pour ajouter une nvelle plante
let editedPlant = null


// Affiche les kpis et les cartes
function showAll() {
  renderKpis(state.plants)

  // la liste filtree et triee
  const list = getVisiblePlants(
    state.plants,
    searchInput.value,
    filterSelect.value,
    sortSelect.value
  )

  renderPlants(list, startEdit, removePlant)
  if (list.length === 0 && state.plants.length > 0) {
    message.textContent = "Aucun résultat pour cette recherche."
  }
}


async function startApp() {
  const savedPlants = loadPlants()

  if (savedPlants !== null) {
    // On a des plantes sauvegardées et on les reprend
    state.plants = savedPlants
  } else {
    // sinon on lit le fichier plants.json
    try {
      state.plants = await getPlants()
    } catch (error) {
      message.textContent = "Impossible de charger les plantes."
      return
    }
  }

  showAll()
}
// formulaire ajouter une plante
form.addEventListener("submit", function (event) {
  event.preventDefault()

  if (validateForm() === false) {
    return
  }

  if (editedPlant === null) {
    // ajout 
    const newPlant = {
      id: Date.now(),
      name: nameInput.value.trim(),
      scientificName: "",
      category: categoryInput.value,
      exposition: exposureInput.value,
      watering: "Modéré",
      quantity: Number(qtyInput.value),
      price: Number(priceInput.value),
      image: imageInput.value.trim()
    }
    state.plants.push(newPlant)
  } else {
    // modification
    editedPlant.name = nameInput.value.trim()
    editedPlant.category = categoryInput.value
    editedPlant.exposition = exposureInput.value
    editedPlant.quantity = Number(qtyInput.value)
    editedPlant.price = Number(priceInput.value)
    editedPlant.image = imageInput.value.trim()
  }
  savePlants(state.plants)
  resetForm()
  showAll()
})

// Remplit le formulaire avec la plante a modifier
function startEdit(plant) {
  editedPlant = plant

  nameInput.value = plant.name
  categoryInput.value = plant.category
  exposureInput.value = plant.exposition
  qtyInput.value = plant.quantity
  priceInput.value = plant.price
  imageInput.value = plant.image

  formTitle.textContent = "Modifier la plante"
  saveBtn.textContent = "Enregistrer"
  cancelBtn.classList.remove("hidden")
  form.scrollIntoView()
}

// Remet le formulaire a zero
function resetForm() {
  editedPlant = null
  form.reset()
  formTitle.textContent = "Ajouter une plante"
  saveBtn.textContent = "Ajouter"
  cancelBtn.classList.add("hidden")
  resetErrors()
}
// Supprime une plante après confirmation
function removePlant(plant) {
  const sure = confirm("Supprimer " + plant.name + " ?")
  if (sure === false) {
    return
  }

  // filtrer on garde toutes les plantes sauf cellecei
  state.plants = state.plants.filter(function (p) {
    return p !== plant
  })

  // si on modifie plt on remet le formulaire a zero
  if (editedPlant === plant) {
      savePlants(state.plants)
    resetForm()
  }

  savePlants(state.plants)
  showAll()
}

const cityInput = document.getElementById("cityInput")
const cityBtn = document.getElementById("cityBtn")

cityBtn.addEventListener("click", function () {
  loadWeather(cityInput.value.trim())
})

cityInput.value = loadCity()
loadWeather(cityInput.value)


cancelBtn.addEventListener("click", resetForm)
searchInput.addEventListener("input", showAll)
filterSelect.addEventListener("change", showAll)
sortSelect.addEventListener("change", showAll)
watchFields()
startApp()