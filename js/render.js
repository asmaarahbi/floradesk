// Affichage dans la page

const plantList = document.getElementById("plantList");

export function renderPlants(list) {
  plantList.innerHTML = "";

  list.forEach(function (plant) {
    const card = document.createElement("article");
    card.className = "bg-gray-700 rounded overflow-hidden";

    // Image, ou première lettre si pas d'image
    let picture = "";
    if (plant.image !== "") {
      picture = '<img src="' + plant.image + '" alt="' + plant.name + '" class="w-full h-32 object-cover">';
    } else {
      picture = '<div class="w-full h-32 bg-gray-600 flex items-center justify-center text-4xl">' + plant.name.charAt(0).toUpperCase() + '</div>';
    }

    card.innerHTML =
      picture +
      '<div class="p-3">' +
        '<h3 class="font-bold">' + plant.name + '</h3>' +
        '<p class="text-gray-400 text-sm italic">' + plant.scientific + '</p>' +
        '<p class="text-sm">' + plant.category + ' - ' + plant.exposure + '</p>' +
        '<p class="my-2">' + plant.quantity + ' unités - ' + plant.price + ' DH</p>' +
      '</div>';

    plantList.appendChild(card);
  });
}