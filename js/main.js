import { state } from "./state.js";
import { getPlants } from "./api.js";
import { renderPlants } from "./render.js";
import { watchFields } from "./validation.js";

const message = document.getElementById("message");

async function startApp() {
  try {
    state.plants = await getPlants();
  } catch (error) {
    message.textContent = "Impossible de charger les plantes.";
    return;
  }

  renderPlants(state.plants);
}
watchFields();
startApp();