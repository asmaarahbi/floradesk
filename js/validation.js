// validation du formulaire avec des regex

const nameInput = document.getElementById("nameInput");
const qtyInput = document.getElementById("qtyInput");
const priceInput = document.getElementById("priceInput");
const imageInput = document.getElementById("imageInput");

const nameError = document.getElementById("nameError");
const qtyError = document.getElementById("qtyError");
const priceError = document.getElementById("priceError");
const imageError = document.getElementById("imageError");

// affiche une erreur sous un champ si text vide on efface l erreur
function showError(input, errorElement, text) {
  errorElement.textContent = text;

  if (text === "") {
    input.classList.remove("border-red-500");
    input.classList.add("border-gray-600");
    input.setAttribute("aria-invalid", "false");
  } else {
    input.classList.add("border-red-500");
    input.classList.remove("border-gray-600");
    input.setAttribute("aria-invalid", "true");
  }
}

// Teste un champ avec un regex  et on renvoie true si c est bon sinon false
function checkField(input, errorElement, regex, errorText) {
  if (regex.test(input.value.trim())) {
    showError(input, errorElement, "");
    return true;
  }

  showError(input, errorElement, errorText);
  return false;
}

function checkName() {
  const regex = /^[A-Za-zÀ-ÿŒœ' -]{2,40}$/;
  return checkField(nameInput, nameError, regex, "Nom invalide (2 à 40 lettres).");
}

function checkQty() {
  const regex = /^[0-9]+$/;
  return checkField(qtyInput, qtyError, regex, "Nombre entier obligatoire.");
}

function checkPrice() {
  const regex = /^[0-9]+(\.[0-9]{1,2})?$/;
  return checkField(priceInput, priceError, regex, "Prix positif obligatoire.");
}

function checkImage() {
  // vide est autorise sinon ça doit commencer par http
  const regex = /^(https?:\/\/[^\s"'<>]+)?$/;
  return checkField(imageInput, imageError, regex, "URL invalide.");
}

// verification en direct pendant la saisie
export function watchFields() {
  nameInput.addEventListener("input", checkName);
  qtyInput.addEventListener("input", checkQty);
  priceInput.addEventListener("input", checkPrice);
  imageInput.addEventListener("input", checkImage);
}

// verification a l envoi ,true si tout est bon
export function validateForm() {
  const nameOk = checkName();
  const qtyOk = checkQty();
  const priceOk = checkPrice();
  const imageOk = checkImage();

  return nameOk && qtyOk && priceOk && imageOk;
}

// Efface toutes les erreurs
export function resetErrors() {
  showError(nameInput, nameError, "");
  showError(qtyInput, qtyError, "");
  showError(priceInput, priceError, "");
  showError(imageInput, imageError, "");
}