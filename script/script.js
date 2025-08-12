const totalDisplay = document.querySelector(".total");

// Fonction qui met à jour le total
function updateTotal() {
const products = document.querySelectorAll(".card");
let total = 0;
products.forEach(product => {
const price = parseFloat(product.querySelector(".unit-price").textContent);
const quantity = parseInt(product.querySelector(".quantity").textContent);
total += price * quantity;
});
totalDisplay.textContent = total.toFixed(2) + " $";
}

// Event delegation sur le conteneur principal
document.addEventListener("click", (e) => {
const target = e.target;

// Bouton "+"
if (target.classList.contains("fa-plus-circle")) {
const quantitySpan = target.nextElementSibling;
quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
updateTotal();
}

// Bouton "-"
if (target.classList.contains("fa-minus-circle")) {
const quantitySpan = target.previousElementSibling;
let quantity = parseInt(quantitySpan.textContent);
if (quantity > 0) {
quantitySpan.textContent = quantity - 1;
updateTotal();
}
}

// Bouton "supprimer"
if (target.classList.contains("fa-trash-alt")) {
const card = target.closest(".card");
if (card) {
card.remove();
updateTotal();
}
}

// Bouton "cœur"
if (target.classList.contains("fa-heart")) {
target.classList.toggle("liked");
target.style.color = target.classList.contains("liked") ? "red" : "black";
}
});

// Calcul initial
updateTotal();
