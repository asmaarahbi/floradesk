// Affichage dans la page

const plantList = document.getElementById("plantList")
const message = document.getElementById("message")

export function renderKpis(plants) {
  // reduce on additionne les quantités
  const totalQty = plants.reduce(function (total, plant) {
    return total + plant.quantity;
  }, 0);

  // reduce : on additionne quantité x prix
  const totalValue = plants.reduce(function (total, plant) {
    return total + plant.quantity * plant.price
  }, 0);

  document.getElementById("kpiRefs").textContent = plants.length
  document.getElementById("kpiQty").textContent = totalQty
  document.getElementById("kpiValue").textContent = totalValue
}

export function renderPlants(list, onEdit, onDelete)  {
  plantList.innerHTML = "";

  // si Liste vide on affiche un message
  if (list.length === 0) {
    message.textContent = "Inventaire vide. Ajoute une plante."
    return;
  }

  message.textContent = "";

  list.forEach(function (plant) {
    const card = document.createElement("article");
    card.className = "bg-gray-700 rounded overflow-hidden"

    // Badge stock critique
    let badge = "";
    if (plant.quantity <= 5) {
      badge = '<span class="bg-red-500 text-xs px-2 py-1 rounded">Stock critique</span>'
    }

    // Image, ou première lettre si pas d'image
    let picture = "";
    if (plant.image) {
      picture = '<img src="' + plant.image + '" alt="' + plant.name + '" class="w-full h-32 object-cover">'
    } else {
      picture = '<div class="w-full h-32 bg-gray-600 flex items-center justify-center text-4xl">' + plant.name.charAt(0).toUpperCase() + '</div>';
    }

    card.innerHTML =
      picture +
      '<div class="p-3">' +
        '<h3 class="font-bold">' + plant.name + ' ' + badge + '</h3>' +
        '<p class="text-gray-400 text-sm italic">' + plant.scientificName + '</p>' +
        '<p class="text-sm">' + plant.category + ' - ' + plant.exposition + '</p>' +
        '<p class="my-2">' + plant.quantity + ' unités - ' + plant.price + ' DH</p>' +
        '<button class="editBtn bg-green-600 px-3 py-1 rounded mr-2">Modifier</button>' +
        '<button class="deleteBtn bg-red-600 px-3 py-1 rounded">Supprimer</button>' +
      '</div>';

    card.querySelector(".editBtn").addEventListener("click", function () {
      onEdit(plant);
    });
     card.querySelector(".deleteBtn").addEventListener("click", function () {
      onDelete(plant);
    });
    plantList.appendChild(card);
  })
}