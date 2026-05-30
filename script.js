// Sélection des éléments
const plusBtns = document.querySelectorAll(".plus");
const minusBtns = document.querySelectorAll(".minus");
const deleteBtns = document.querySelectorAll(".delete");
const likeBtns = document.querySelectorAll(".like");

const totalDisplay = document.getElementById("total");

// 🔄 Fonction pour mettre à jour le total
function updateTotal() {
  let total = 0;

  const items = document.querySelectorAll(".cart-item");

  items.forEach(item => {
    const price = parseFloat(item.querySelector(".price").textContent);
    const qty = parseInt(item.querySelector(".qty").textContent);

    total += price * qty;
  });

  totalDisplay.textContent = total;
}

// ➕ Bouton plus
plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const qtyElement = btn.parentElement.querySelector(".qty");
    qtyElement.textContent = parseInt(qtyElement.textContent) + 1;

    updateTotal();
  });
});

// ➖ Bouton moins
minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const qtyElement = btn.parentElement.querySelector(".qty");
    let qty = parseInt(qtyElement.textContent);

    if (qty > 1) {
      qtyElement.textContent = qty - 1;
    }

    updateTotal();
  });
});

// 🗑️ Supprimer un produit
deleteBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".cart-item").remove();
    updateTotal();
  });
});

// ❤️ Like produit
likeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
  });
});

// Initialisation
updateTotal();