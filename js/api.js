// recuperer toutes les plantes depuis data/plants.json
export async function getPlants() {
  const response = await fetch("data/plants.json");

  if (response.ok === false) {
    throw new Error("Erreur " + response.status);
  }

 const data = await response.json();
  return data.plants;
}