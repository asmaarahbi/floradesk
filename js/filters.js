// Recherche, filtre par catégorie et tri

export function getVisiblePlants(plants, searchText, category, sortChoice) {
  const text = searchText.toLowerCase()

  // filter
  const result = plants.filter(function (plant) {
    const nameMatch = plant.name.toLowerCase().includes(text)
    const scientificMatch = plant.scientificName.toLowerCase().includes(text)
    const categoryMatch = category === "" || plant.category === category

    return (nameMatch || scientificMatch) && categoryMatch
  })

  //  trie selon le choix
  if (sortChoice === "nameAZ") {
    result.sort(function (a, b) {
      return a.name.localeCompare(b.name)
    })
  }
  if (sortChoice === "nameZA") {
    result.sort(function (a, b) {
      return b.name.localeCompare(a.name)
    })
  }
  if (sortChoice === "priceUp") {
    result.sort(function (a, b) {
      return a.price - b.price
    })
  }
  if (sortChoice === "priceDown") {
    result.sort(function (a, b) {
      return b.price - a.price
    })
  }
  if (sortChoice === "qtyUp") {
    result.sort(function (a, b) {
      return a.quantity - b.quantity
    })
  }
  if (sortChoice === "qtyDown") {
    result.sort(function (a, b) {
      return b.quantity - a.quantity
    })
  }

  return result
}