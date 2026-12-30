// Library 1: Typed.js - Animated welcome text

let typed = new Typed("#typed-text", {
    strings: [
        "Welcome to Campus Tiffin Corner!",
        "Order Your Favourite Food!",
        "Fresh Food, Happy Campus!"
    ],
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 1500,
    loop: true
});


// Library 2: Particles.js - Moving background particles

particlesJS("particles-js", {

    particles: {
        number: {
            value: 50
        },

        color: {
            value: "#8b4513"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#a0522d",
            opacity: 0.3,
            width: 1
        },

        move: {
            enable: true,
            speed: 2
        }
    },

    interactivity: {
        detect_on: "canvas",

        events: {
            onhover: {
                enable: true,
                mode: "repulse"
            },

            onclick: {
                enable: true,
                mode: "push"
            }
        },

        modes: {
            repulse: {
                distance: 100
            },

            push: {
                particles_nb: 4
            }
        }
    },

    retina_detect: true

});


// Library 3: Vanilla Tilt.js - 3D food card effect

VanillaTilt.init(document.querySelectorAll(".food"), {
    max: 10,
    speed: 400,
    glare: true,
    "max-glare": 0.2
});


// Shopping cart

let cart = [];
let discountApplied = false;


// Add food to cart

document.querySelectorAll(".addBtn").forEach(function(button) {

    button.addEventListener("click", function() {

        let name = button.dataset.name;
        let price = Number(button.dataset.price);

        let found = false;

        for (let i = 0; i < cart.length; i++) {

            if (cart[i].name === name) {
                cart[i].quantity++;
                found = true;
            }

        }

        if (found === false) {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        updateCart();

        alert(name + " added to cart!");

    });

});


// Display cart items

function updateCart() {

    let output = "";
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {

        let amount = cart[i].price * cart[i].quantity;

        subtotal += amount;

        output += `
            <p>
                ${cart[i].name} -
                ₹${cart[i].price} x ${cart[i].quantity}

                <button onclick="changeQty(${i}, 1)">+</button>

                <button onclick="changeQty(${i}, -1)">-</button>

                <button onclick="removeItem(${i})">Remove</button>
            </p>
        `;

    }

    if (cart.length === 0) {
        output = "Your cart is empty.";
    }

    document.getElementById("cartItems").innerHTML = output;


    // Calculate discount

    let discount = 0;

    if (discountApplied && subtotal >= 300) {
        discount = subtotal * 0.10;
    }

    // Calculate GST

    let gst = (subtotal - discount) * 0.05;

    let total = subtotal - discount + gst;


    document.getElementById("subtotal").innerHTML =
        subtotal.toFixed(2);

    document.getElementById("discount").innerHTML =
        discount.toFixed(2);

    document.getElementById("gst").innerHTML =
        gst.toFixed(2);

    document.getElementById("total").innerHTML =
        total.toFixed(2);

}


// Increase or decrease quantity

function changeQty(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();

}


// Remove food item

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// Search food items

document.getElementById("search").addEventListener(
    "input", function() {

        let searchValue = this.value.toLowerCase();

        document.querySelectorAll(".food").forEach(
            function(item) {

                let name = item.querySelector("h3")
                    .innerText.toLowerCase();

                if (name.includes(searchValue)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }

            }
        );

    }
);


// Apply discount

document.getElementById("discountBtn").onclick = function() {

    let subtotal = Number(
        document.getElementById("subtotal").innerText
    );

    if (subtotal < 300) {

        alert("Discount is available for orders above ₹300.");

    } else {

        discountApplied = true;

        updateCart();

        alert("10% discount applied!");

    }

};


// Place order

document.getElementById("orderBtn").onclick = function() {

    if (cart.length === 0) {

        alert("Please add food items first.");

        return;

    }

    let name = prompt("Enter your name:");

    if (name === null || name.trim() === "") {

        alert("Please enter your name.");

        return;

    }

    let confirmOrder = confirm(
        "Hello " + name + ", do you want to place your order?"
    );

    if (confirmOrder) {

        let total = document.getElementById("total").innerText;

        alert(
            "Order placed successfully!\n" +
            "Customer: " + name +
            "\nTotal Bill: ₹" + total
        );

        cart = [];

        discountApplied = false;

        updateCart();

    } else {

        alert("Your order was cancelled.");

    }

};