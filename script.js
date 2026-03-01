
let cart = [];

function addToCart(name, price) {
    cart.push({name, price});
    updateCart();
}

function updateCart() {
    const cartList = document.getElementById("cart-items");
    const totalDisplay = document.getElementById("total");
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name + " - RM" + item.price;
        cartList.appendChild(li);
        total += parseFloat(item.price);
    });

    totalDisplay.textContent = "Total: RM" + total.toFixed(2);
}

function searchProduct() {
    let input = document.getElementById("search").value.toLowerCase();
    let products = document.getElementsByClassName("product");

    for (let i = 0; i < products.length; i++) {
        let title = products[i].getAttribute("data-name");
        if (title.includes(input)) {
            products[i].style.display = "block";
        } else {
            products[i].style.display = "none";
        }
    }
}
