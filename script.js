
let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

    alert("Product added to cart!");
}

function searchProducts() {
    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {
        let name = product.querySelector("h3")
            .innerText.toLowerCase();

        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}
