document.addEventListener("DOMContentLoaded", function () {

  const totalElement = document.querySelector(".total");

  function updateTotal() {
    let total = 0;

    document.querySelectorAll(".card").forEach(card => {
      const price = parseInt(card.querySelector(".unit-price").textContent);
      const quantity = parseInt(card.querySelector(".quantity").textContent);
      total += price * quantity;
    });

    totalElement.textContent = total + " $";
  }

  // ➕ PLUS
  document.querySelectorAll(".fa-plus-circle").forEach(btn => {
    btn.addEventListener("click", function () {
      const quantitySpan = this.parentElement.querySelector(".quantity");
      quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
      updateTotal();
    });
  });

  // ➖ MOINS
  document.querySelectorAll(".fa-minus-circle").forEach(btn => {
    btn.addEventListener("click", function () {
      const quantitySpan = this.parentElement.querySelector(".quantity");
      let value = parseInt(quantitySpan.textContent);

      if (value > 0) {
        quantitySpan.textContent = value - 1;
        updateTotal();
      }
    });
  });

  // 🗑️ DELETE
  document.querySelectorAll(".fa-trash-alt").forEach(btn => {
    btn.addEventListener("click", function () {
      this.closest(".card-body").remove();
      updateTotal();
    });
  });

  // ❤️ LIKE
  document.querySelectorAll(".fa-heart").forEach(btn => {
    btn.addEventListener("click", function () {
      this.classList.toggle("liked");
    });
  });

});