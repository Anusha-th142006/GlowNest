/************** SIGN UP **************/
function signupUser() {
    let username = document.getElementById("newUsername").value;
    let password = document.getElementById("newPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if username already exists
    let exists = users.find(user => user.username === username);
    if (exists) {
        alert("Username already exists!");
        return false;
    }

    users.push({ username: username, password: password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    window.location.href = "login.html";
    return false;
}

/************** LOGIN **************/
function loginUser() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(
        user => user.username === username && user.password === password
    );

    if (validUser) {
        localStorage.removeItem("cart"); // ✅ clears old cart
        window.location.href = "products.html";
    } else {
        alert("Invalid Username or Password");
    }
    return false;
}



/************** CART **************/
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* Ensure qty exists */
cart = cart.map(item => {
    if (!item.qty) {
        item.qty = 1;
    }
    return item;
});

/* Add to cart */
function addToCart(name, price) {
    cart.push({ name: name, price: price, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart");
}

/* Display cart */
function displayCart() {
    let list = document.getElementById("cartItems");
    if (!list) return;   // prevents error on other pages

    list.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        list.innerHTML = "<li>Cart is empty</li>";
    } else {
        cart.forEach((item, index) => {
            let li = document.createElement("li");

            li.innerHTML = `
                ${item.name} - ₹${item.price} <br>
                Quantity:
                <button onclick="decreaseQty(${index})">-</button>
                ${item.qty}
                <button onclick="increaseQty(${index})">+</button>
                <button onclick="deleteItem(${index})">Delete</button>
            `;

            list.appendChild(li);
            total += item.price * item.qty;
        });
    }

    let discount = 0;
    if (total > 1000) {
        discount = total * 0.1;
    }
    let finalTotal = total - discount;

    document.getElementById("total").innerText =
        "Total Amount: ₹" + finalTotal;

    localStorage.setItem("cart", JSON.stringify(cart));
}

/* Increase quantity */
function increaseQty(index) {
    cart[index].qty++;
    displayCart();
}

/* Decrease quantity */
function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty--;
    }
    displayCart();
}

/* Delete item */
function deleteItem(index) {
    cart.splice(index, 1);
    displayCart();
}

/************** RATING **************/
function rateProduct(stars) {
    alert("You rated: " + stars);
}

/* Auto-load cart when cart page opens */
document.addEventListener("DOMContentLoaded", displayCart);
/************** BILLING **************/
function displayBilling() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let billList = document.getElementById("billItems");
    let billTotal = document.getElementById("billTotal");

    if (!billList || !billTotal) return;

    billList.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        billList.innerHTML = "No items in cart";
        billTotal.innerText = "";
        return;
    }

    cart.forEach(item => {
        let price = Number(item.price);
        let qty = Number(item.qty);
        let li = document.createElement("li");
        li.innerText = `${item.name} - ₹${price} × ${qty}`;
        billList.appendChild(li);
        total += price * qty;
    });

    let discount = 0;
    if (total > 1000) {
        discount = total * 0.10;
    }
    let finalTotal = total - discount;

    billTotal.innerHTML = `
        Total Amount: ₹${total}<br>
        Discount (10%): ₹${discount}<br>
        <strong>Final Payable Amount: ₹${finalTotal}</strong>
    `;
}

/* Place Order - navigates to payment and stores last order */
function placeOrder() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!cart || cart.length === 0) {
        alert("Your cart is empty. Add items before placing an order.");
        return;
    }

    // Save a snapshot of the order for the payment page or record keeping
    let order = {
        items: cart,
        timestamp: new Date().toLocaleString()
    };
    localStorage.setItem("lastOrder", JSON.stringify(order));

    // Redirect to payment page (payment page clears the cart on successful pay)
    window.location.href = "payment.html";
}
