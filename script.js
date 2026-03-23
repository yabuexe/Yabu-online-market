let cart = [];
let total = 0;

function addToCart(name, price) {
    // Check if product already exists
    let product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    updateCart();
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCart();
}

function updateCart() {
    const cartList = document.getElementById("cart");
    cartList.innerHTML = "";

    total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        let li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - $${item.price} × ${item.quantity}
            <button onclick="removeFromCart('${item.name}')">❌</button>
        `;

        cartList.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}
function payNow() {
    let name = document.getElementById("name").value;
    let card = document.getElementById("card").value;
    let address = document.getElementById("address").value;

    if (name === "" || card === "" || address === "") {
        document.getElementById("message").textContent = "❌ Please fill all fields!";
        document.getElementById("message").style.color = "red";
        return;
    }

    if (cart.length === 0) {
        document.getElementById("message").textContent = "🛒 Your cart is empty!";
        document.getElementById("message").style.color = "red";
        return;
    }

    // Fake payment success
    document.getElementById("message").textContent = "✅ Payment Successful!";
    document.getElementById("message").style.color = "green";

    // Clear cart after payment
    cart = [];
    updateCart();

    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("card").value = "";
    document.getElementById("address").value = "";
}