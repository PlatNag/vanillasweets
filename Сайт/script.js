let cart = [];
let total = 0;

function showAbout() {
    document.getElementById('products-section').style.display = 'none';
    document.getElementById('about-section').style.display = 'block';
}

function showProducts() {
    document.getElementById('about-section').style.display = 'none';
    document.getElementById('products-section').style.display = 'block';
}

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateUI();
}

function updateCoffeePrice(id, price) {
    document.getElementById('price-' + id).innerText = price + ' грн';
}

function addCoffeeToCart(name, id) {
    const price = parseInt(document.getElementById('price-' + id).innerText);
    addToCart(name, price);
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateUI();
}

function updateUI() {
    document.getElementById('cart-counter').innerText = `Кошик: ${cart.length}`;
    document.getElementById('total-price').innerText = total;
    const list = document.getElementById('cart-items');
    if (list) {
        list.innerHTML = '';
        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${item.name} - ${item.price} грн</span><span class="remove-btn" onclick="removeFromCart(${index})">&times;</span>`;
            list.appendChild(li);
        });
    }
}

function openPayment() {
    if (cart.length > 0) document.getElementById('payment-modal').style.display = 'block';
    else alert("Кошик порожній!");
}

function closePayment() { document.getElementById('payment-modal').style.display = 'none'; }

window.onclick = function(event) {
    if (event.target == document.getElementById('payment-modal')) closePayment();
}

window.onload = function() {
    document.getElementById('payment-form').onsubmit = function(e) {
        e.preventDefault();
        alert("Дякуємо! Оплата успішна. Сума: " + total + " грн.");
        cart = []; total = 0; updateUI(); closePayment();
    };
};