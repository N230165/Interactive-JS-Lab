// GLOBAL VARIABLE

const canteenName = "Campus Canteen";


// SHOPPING CART ARRAY

let cart = [];


// WELCOME MESSAGE

document.getElementById("welcomeButton").addEventListener("click", function() {

    alert("Welcome to " + canteenName + "!");

});


// VARIABLES AND SCOPE

function showVariables() {

    var food = "Biryani";

    let quantity = 2;

    const price = 150;

    // Block Scope

    if (true) {

        let discount = 20;

        console.log(discount);

    }

    // Function Scope

    let total = price * quantity;

    // Lexical Scope

    function displayTotal() {

        console.log(total);

    }

    displayTotal();

    document.getElementById("variableResult").innerHTML =
        "Food: " + food +
        "<br>Quantity: " + quantity +
        "<br>Price: ₹" + price +
        "<br>Total: ₹" + total;

}


// VARIABLE BUTTON

document.getElementById("variableButton").addEventListener("click", showVariables);


// FUNCTIONS


// 1. FUNCTION DECLARATION

function normalFunction() {

    function calculateTotal(price, quantity) {

        return price * quantity;

    }

    let result = calculateTotal(100, 2);

    document.getElementById("functionResult").innerHTML =
        "Function Declaration: ₹" + result;

}

document.getElementById("normalButton").addEventListener("click", normalFunction);


// 2. FUNCTION EXPRESSION

function expressionFunction() {

    const calculateGST = function(amount) {

        return amount * 0.05;

    };

    let result = calculateGST(500);

    document.getElementById("functionResult").innerHTML =
        "Function Expression GST: ₹" + result;

}

document.getElementById("expressionButton").addEventListener("click", expressionFunction);


// 3. ARROW FUNCTION

function arrowFunction() {

    const calculateDiscount = (amount) => amount * 0.10;

    let result = calculateDiscount(500);

    document.getElementById("functionResult").innerHTML =
        "Arrow Function Discount: ₹" + result;

}

document.getElementById("arrowButton").addEventListener("click", arrowFunction);


// 4. ANONYMOUS FUNCTION

function anonymousFunction() {

    setTimeout(function() {

        document.getElementById("functionResult").innerHTML =
            "Anonymous Function Executed!";

    }, 500);

}

document.getElementById("anonymousButton").addEventListener("click", anonymousFunction);


// 5. IIFE FUNCTION

function runIIFE() {

    (function() {

        document.getElementById("functionResult").innerHTML =
            "IIFE Executed Immediately!";

    })();

}

document.getElementById("iifeButton").addEventListener("click", runIIFE);


// EVENTS


// CLICK EVENT

document.getElementById("clickButton").addEventListener("click", function() {

    document.getElementById("eventResult").innerHTML =
        "Button clicked successfully!";

});


// INPUT EVENT

document.getElementById("searchBox").addEventListener("input", function() {

    document.getElementById("searchResult").innerHTML =
        "You typed: " + this.value;

});


// KEYBOARD EVENT

document.getElementById("searchBox").addEventListener("keydown", function(event) {

    console.log("Key pressed: " + event.key);

});


// FOCUS EVENT

document.getElementById("nameBox").addEventListener("focus", function() {

    this.style.backgroundColor = "lightyellow";

});


// BLUR EVENT

document.getElementById("nameBox").addEventListener("blur", function() {

    this.style.backgroundColor = "white";

    document.getElementById("nameResult").innerHTML =
        "Name field lost focus";

});


// MOUSE EVENTS

let mouseButton = document.getElementById("mouseButton");

mouseButton.addEventListener("mouseover", function() {

    mouseButton.style.backgroundColor = "green";

    document.getElementById("mouseResult").innerHTML =
        "Mouse is over the button";

});

mouseButton.addEventListener("mouseout", function() {

    mouseButton.style.backgroundColor = "#8e44ad";

    document.getElementById("mouseResult").innerHTML =
        "Mouse moved away";

});


// EVENT TRIGGERS


// EVENT HANDLER

function showTriggerMessage() {

    document.getElementById("triggerResult").innerHTML =
        "Button Event Triggered!";

}


// ADD EVENT LISTENER

const triggerButton = document.getElementById("triggerButton");

triggerButton.addEventListener("click", showTriggerMessage);


// TRIGGER CLICK EVENT

document.getElementById("triggerClickButton").addEventListener("click", function() {

    triggerButton.click();

});


// REMOVE EVENT LISTENER

document.getElementById("removeEventButton").addEventListener("click", function() {

    triggerButton.removeEventListener("click", showTriggerMessage);

    alert("Event Listener Removed!");

});


// CUSTOM EVENT

document.getElementById("customEventButton").addEventListener("click", function() {

    let cartEvent = new Event("cartUpdated");

    document.dispatchEvent(cartEvent);

});

document.addEventListener("cartUpdated", function() {

    document.getElementById("triggerResult").innerHTML =
        "Custom Cart Event Triggered!";

});


// POPUP BOXES


// ALERT BOX

document.getElementById("alertButton").addEventListener("click", function() {

    alert("Welcome to Campus Canteen!");

});


// CONFIRM BOX

document.getElementById("confirmButton").addEventListener("click", function() {

    let result = confirm("Do you want to place an order?");

    if (result == true) {

        alert("Order Confirmed!");

    } else {

        alert("Order Cancelled!");

    }

});


// PROMPT BOX

document.getElementById("promptButton").addEventListener("click", function() {

    let customerName = prompt("Enter your name");

    if (customerName != null && customerName.trim() != "") {

        document.getElementById("popupResult").innerHTML =
            "Welcome " + customerName + "!";

    }

});


// SHOPPING CART


// ADD TO CART FUNCTION

function addToCart(item, price) {

    let found = false;

    // Check whether item already exists

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].name == item) {

            cart[i].quantity++;

            found = true;

            break;

        }

    }

    // Add new item if it does not exist

    if (found == false) {

        cart.push({

            name: item,

            price: price,

            quantity: 1

        });

    }

    // Display updated cart

    displayCart();

}


// CONNECT ALL ADD TO CART BUTTONS

let addButtons = document.querySelectorAll(".addButton");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let item = this.getAttribute("data-name");

        let price = Number(this.getAttribute("data-price"));

        addToCart(item, price);

    });

});


// DISPLAY CART FUNCTION

function displayCart() {

    let cartHTML = "";

    let total = 0;

    // Display every item

    for (let i = 0; i < cart.length; i++) {

        let itemTotal = cart[i].price * cart[i].quantity;

        total = total + itemTotal;

        cartHTML +=
            "<p>" +
            cart[i].name +
            " - ₹" + cart[i].price +
            " x " + cart[i].quantity +
            " = ₹" + itemTotal +

            " <button class='increaseButton' data-index='" + i + "'>+</button>" +

            " <button class='decreaseButton' data-index='" + i + "'>-</button>" +

            " <button class='removeButton' data-index='" + i + "'>Remove</button>" +

            "</p>";

    }


    // Show cart items

    if (cart.length == 0) {

        cartHTML = "Your cart is empty.";

    }

    document.getElementById("cartItems").innerHTML = cartHTML;


    // TOTAL AMOUNT

    document.getElementById("total").innerHTML =
        "Total: ₹" + total.toFixed(2);


    // GST CALCULATION

    const calculateGST = function(amount) {

        return amount * 0.05;

    };

    let gstAmount = calculateGST(total);


    // DISCOUNT CALCULATION

    const calculateDiscount = (amount) => amount * 0.10;

    let discountAmount = calculateDiscount(total);


    // FINAL BILL

    let finalAmount = total + gstAmount - discountAmount;


    // DISPLAY GST

    document.getElementById("gst").innerHTML =
        "GST (5%): ₹" + gstAmount.toFixed(2);


    // DISPLAY DISCOUNT

    document.getElementById("discount").innerHTML =
        "Discount (10%): ₹" + discountAmount.toFixed(2);


    // DISPLAY FINAL BILL

    document.getElementById("finalBill").innerHTML =
        "Final Bill: ₹" + finalAmount.toFixed(2);

}


// CART BUTTON EVENTS

document.getElementById("cartItems").addEventListener("click", function(event) {

    let index = Number(event.target.getAttribute("data-index"));

    // INCREASE QUANTITY

    if (event.target.classList.contains("increaseButton")) {

        cart[index].quantity++;

        displayCart();

    }


    // DECREASE QUANTITY

    if (event.target.classList.contains("decreaseButton")) {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {

            cart.splice(index, 1);

        }

        displayCart();

    }


    // REMOVE ITEM

    if (event.target.classList.contains("removeButton")) {

        cart.splice(index, 1);

        displayCart();

    }

});


// CLEAR CART

function clearCart() {

    cart = [];

    displayCart();

}

document.getElementById("clearCartButton").addEventListener("click", clearCart);


// PLACE ORDER

function placeOrder() {

    if (cart.length == 0) {

        alert("Your cart is empty!");

        return;

    }

    let result = confirm("Do you want to place your order?");

    if (result == true) {

        let customerName = prompt("Enter your name");

        if (customerName == null || customerName.trim() == "") {

            alert("Please enter your name!");

            return;

        }

        alert(
            "Thank you " + customerName +
            "! Your order has been placed successfully."
        );

        clearCart();

    } else {

        alert("Order Cancelled!");

    }

}

document.getElementById("placeOrderButton").addEventListener("click", placeOrder);


// FOOD SEARCH

document.getElementById("foodSearch").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let foodItems = document.getElementsByClassName("food");

    for (let i = 0; i < foodItems.length; i++) {

        let foodName =
            foodItems[i].getElementsByTagName("h3")[0].innerHTML;

        if (foodName.toLowerCase().includes(searchValue)) {

            foodItems[i].style.display = "block";

        } else {

            foodItems[i].style.display = "none";

        }

    }

});


// APPLICATION INITIALIZATION - IIFE

(function() {

    console.log("Campus Canteen Application Started!");

    displayCart();

})();