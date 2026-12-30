// Global variables

const canteenName = "Campus Canteen";
let cart = [];
let discountApplied = false;


// Function declaration

function calculateTotal(price, quantity) {
    return price * quantity;
}


// Function expression

const calculateGST = function(amount) {
    return amount * 0.05;
};


// Arrow function

const calculateDiscount = (amount) => amount * 0.10;


// Welcome function

function welcome() {
    alert("Welcome to " + canteenName);
}


// IIFE

(function() {
    console.log("Canteen Website Started");
})();


// Variables and scope

document.getElementById("variableBtn").onclick = function() {

    var food = "Biryani";
    let quantity = 2;
    const price = 150;

    // Function scope

    function showBill() {
        let bill = price * quantity;
        return bill;
    }

    // Block scope

    let message = "";

    if (true) {
        let discount = 20;
        const gst = 5;

        message = "Discount: " + discount +
                  ", GST: " + gst + "%";
    }

    // Lexical scope

    function outerFunction() {
        let name = "Campus";

        function innerFunction() {
            return name;
        }

        return innerFunction();
    }

    document.getElementById("variableResult").innerHTML =
        "var: " + food +
        "<br>let: " + quantity +
        "<br>const: " + price +
        "<br>Function scope bill: " + showBill() +
        "<br>" + message +
        "<br>Lexical scope: " + outerFunction();

};


// Function declaration

document.getElementById("functionBtn").onclick = function() {

    let result = calculateTotal(100, 2);

    document.getElementById("functionResult").innerHTML =
        "Function Declaration: " + result;

};


// Function expression

document.getElementById("expressionBtn").onclick = function() {

    let result = calculateGST(500);

    document.getElementById("functionResult").innerHTML =
        "GST Amount: " + result;

};


// Arrow function

document.getElementById("arrowBtn").onclick = function() {

    let result = calculateDiscount(500);

    document.getElementById("functionResult").innerHTML =
        "Discount Amount: " + result;

};


// Anonymous function

document.getElementById("anonymousBtn").addEventListener(
    "click", function() {

        document.getElementById("functionResult").innerHTML =
            "Anonymous Function Executed";

    }
);


// IIFE button

document.getElementById("iifeBtn").onclick = function() {

    (function() {
        document.getElementById("functionResult").innerHTML =
            "IIFE Executed Successfully";
    })();

};


// Mouse events

let mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    document.getElementById("eventResult").innerHTML =
        "Mouse Click Event";
});

mouseBtn.addEventListener("dblclick", function() {
    document.getElementById("eventResult").innerHTML =
        "Double Click Event";
});

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.backgroundColor = "orange";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.backgroundColor = "#315f43";
});


// Keyboard event

document.getElementById("keyInput").addEventListener(
    "keydown", function(event) {

        document.getElementById("eventResult").innerHTML =
            "You pressed: " + event.key;

    }
);


// Form event

document.getElementById("demoForm").addEventListener(
    "submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("studentName").value;

        document.getElementById("eventResult").innerHTML =
            "Hello " + name;

    }
);


// Inline event

function inlineMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Inline Event Executed";
}


// DOM event property

document.getElementById("propertyBtn").onclick = function() {

    document.getElementById("triggerResult").innerHTML =
        "DOM Event Property Executed";

};


// addEventListener

function listenerMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Event Listener Executed";
}

let listenerBtn = document.getElementById("listenerBtn");

listenerBtn.addEventListener("click", listenerMessage);


// removeEventListener

document.getElementById("removeBtn").onclick = function() {

    listenerBtn.removeEventListener("click", listenerMessage);

    document.getElementById("triggerResult").innerHTML =
        "Event Listener Removed";

};


// Popup boxes

document.getElementById("alertBtn").onclick = function() {

    alert("Welcome to Campus Canteen");

};


document.getElementById("confirmBtn").onclick = function() {

    let answer = confirm("Do you want to continue?");

    if (answer) {
        document.getElementById("popupResult").innerHTML =
            "You selected OK";
    } else {
        document.getElementById("popupResult").innerHTML =
            "You selected Cancel";
    }

};


document.getElementById("promptBtn").onclick = function() {

    let name = prompt("Enter your name");

    if (name !== null && name.trim() !== "") {
        document.getElementById("popupResult").innerHTML =
            "Welcome " + name;
    } else {
        document.getElementById("popupResult").innerHTML =
            "No name entered";
    }

};


// Food items

const foods = [
    { name: "Veg Fried Rice", price: 80 },
    { name: "Chicken Biryani", price: 150 },
    { name: "Masala Dosa", price: 60 },
    { name: "Sandwich", price: 50 },
    { name: "Fresh Juice", price: 40 }
];


// Display food menu

function displayFoods() {

    let output = "";

    for (let i = 0; i < foods.length; i++) {

        output += `
            <div class="food">
                <h3>${foods[i].name}</h3>
                <p>Price: ₹${foods[i].price}</p>
                <button onclick="addToCart(${i})">
                    Add to Cart
                </button>
            </div>
        `;

    }

    document.getElementById("foodItems").innerHTML = output;

}

displayFoods();


// Add food to cart

function addToCart(index) {

    let selectedFood = foods[index];

    let found = false;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].name === selectedFood.name) {
            cart[i].quantity++;
            found = true;
            break;
        }

    }

    if (!found) {

        cart.push({
            name: selectedFood.name,
            price: selectedFood.price,
            quantity: 1
        });

    }

    updateCart();

    document.getElementById("cart").dispatchEvent(
        new Event("cartUpdated")
    );

}


// Auto click event

document.getElementById("autoBtn").onclick = function() {

    document.querySelector(
        "#foodItems button"
    ).click();

};


// Cart custom event

document.getElementById("cart").addEventListener(
    "cartUpdated", function() {

        console.log("Cart has been updated");

    }
);


// Update cart

function updateCart() {

    let output = "";
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {

        let amount = calculateTotal(
            cart[i].price,
            cart[i].quantity
        );

        subtotal += amount;

        output += `
            <p>
                ${cart[i].name} -
                ${cart[i].quantity} x ₹${cart[i].price}

                <button onclick="changeQuantity(${i}, 1)">+</button>

                <button onclick="changeQuantity(${i}, -1)">-</button>

                <button onclick="removeItem(${i})">Remove</button>
            </p>
        `;

    }

    if (cart.length === 0) {
        output = "No items added yet.";
    }

    document.getElementById("cart").innerHTML = output;


    // Discount calculation

    let discount = 0;

    if (discountApplied) {
        discount = calculateDiscount(subtotal);
    }

    // GST calculation

    let gst = calculateGST(subtotal - discount);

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


// Change quantity

function changeQuantity(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();

}


// Remove item

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// Search food

document.getElementById("search").addEventListener(
    "input", function() {

        let value = this.value.toLowerCase();

        let result = "";

        for (let i = 0; i < foods.length; i++) {

            if (foods[i].name.toLowerCase().includes(value)) {

                result += `
                    <div class="food">
                        <h3>${foods[i].name}</h3>
                        <p>Price: ₹${foods[i].price}</p>
                        <button onclick="addToCart(${i})">
                            Add to Cart
                        </button>
                    </div>
                `;

            }

        }

        document.getElementById("foodItems").innerHTML =
            result;

    }
);


// Apply discount

document.getElementById("discountBtn").onclick = function() {

    if (cart.length === 0) {
        alert("Please add food items first");
        return;
    }

    discountApplied = true;

    updateCart();

};


// Custom event

document.getElementById("customBtn").onclick = function() {

    let orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            message: "Order event generated"
        }
    });

    document.dispatchEvent(orderEvent);

};

document.addEventListener("orderPlaced", function(event) {

    document.getElementById("triggerResult").innerHTML =
        event.detail.message;

});


// Place order

document.getElementById("orderBtn").onclick = function() {

    if (cart.length === 0) {
        alert("Your cart is empty");
        return;
    }

    let answer = confirm("Do you want to place your order?");

    if (answer) {

        let name = prompt("Enter your name");

        if (name === null || name.trim() === "") {
            alert("Please enter your name");
            return;
        }

        let total = document.getElementById("total").innerHTML;

        alert(
            "Order placed successfully!\n" +
            "Thank you " + name +
            "\nYour bill is ₹" + total
        );

        cart = [];
        discountApplied = false;

        updateCart();

    } else {

        alert("Order cancelled");

    }

};

/* 1. TYPEWRITER.JS */

const writer = new Typewriter('#typingText', {
    loop: true,
    delay: 60
});

writer
    .typeString('Order Your Favourite Food!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Fresh Food, Happy Campus!')
    .pauseFor(1500)
    .deleteAll()
    .start();


/* 2. PARTICLES.JS */

particlesJS("particles-js", {
    particles: {
        number: {
            value: 50
        },
        color: {
            value: "#ffffff"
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
            color: "#ffffff",
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 3
        }
    },
    interactivity: {
        events: {
            onhover: {
                enable: true,
                mode: "grab"
            },
            onclick: {
                enable: true,
                mode: "push"
            }
        },
        modes: {
            grab: {
                distance: 140
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});


/* 3. VANILLA TILT.JS */

function applyTilt() {
    const cards = document.querySelectorAll(
        '#foodItems > *:not([data-tilt-initialized])'
    );

    cards.forEach(card => {
        VanillaTilt.init(card, {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.3
        });

        card.setAttribute('data-tilt-initialized', 'true');
    });
}

// Apply tilt to existing and newly added food cards
applyTilt();

const observer = new MutationObserver(applyTilt);

observer.observe(document.getElementById('foodItems'), {
    childList: true
});