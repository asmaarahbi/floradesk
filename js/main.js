import { state } from "./state.js"
import { getPlants } from "./api.js"
import { renderKpis, renderPlants } from "./render.js"
import { validateForm, resetErrors, watchFields } from "./validation.js"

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
 

// La plante qu on est en train de modifier null  pour ajouter une nvelle plante
let editedPlant = null

// Affiche les kpis et les cartes
function showAll() {
  renderKpis(state.plants)
  renderPlants(state.plants, startEdit)
}





async function startApp() {
  try {
    state.plants = await getPlants()
  } catch (error) {
    message.textContent = "Impossible de charger les plantes."
    return;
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
    // AJOUT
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
    // MODIFICATION
    editedPlant.name = nameInput.value.trim()
    editedPlant.category = categoryInput.value
    editedPlant.exposition = exposureInput.value
    editedPlant.quantity = Number(qtyInput.value)
    editedPlant.price = Number(priceInput.value)
    editedPlant.image = imageInput.value.trim()
  }

  resetForm()
  showAll()
})

// Remplit le formulaire avec la plante à modifier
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

// Remet le formulaire à zéro
function resetForm() {
  editedPlant = null
  form.reset()
  formTitle.textContent = "Ajouter une plante"
  saveBtn.textContent = "Ajouter"
  cancelBtn.classList.add("hidden")
  resetErrors()
}

cancelBtn.addEventListener("click", resetForm)

watchFields()
startApp()