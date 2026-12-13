

let cartCount = 0;

const cartButton = document.getElementById("cartButton");
const addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach((button) => {
    button.addEventListener("click", () => {
        cartCount++;

        cartButton.textContent = "Cart (" + cartCount + ")";

        alert("Product added to cart!");
    });
});

cartButton.addEventListener("click", () => {
    alert("Your cart has " + cartCount + " products.");
});
  
