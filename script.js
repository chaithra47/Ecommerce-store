// Get cart from Local Storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update Cart Count
function updateCartCount() {
    let count = document.getElementById("cart-count");
    if (count) {
        count.textContent = cart.length;
    }
}

// Add Product to Cart
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart!");
}

// Search Products
function searchProducts() {

    let input = document.getElementById("search");

    if (!input) return;

    let filter = input.value.toLowerCase();

    let cards = document.querySelectorAll(".product-card");

    cards.forEach(function(card){

        let title = card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(filter)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });

}

// Display Cart
function loadCart(){

    let table=document.getElementById("cart-items");

    if(!table) return;

    table.innerHTML="";

    let total=0;

    if(cart.length===0){

        table.innerHTML="<tr><td colspan='4'>Your cart is empty.</td></tr>";

        document.getElementById("grand-total").innerHTML="Grand Total : ₹0";

        return;
    }

    cart.forEach(function(item,index){

        total+=item.price;

        table.innerHTML+=`
        <tr>

        <td>${item.name}</td>

        <td>₹${item.price}</td>

        <td>1</td>

        <td>

        ₹${item.price}

        <br><br>

        <button onclick="removeItem(${index})">

        Remove

        </button>

        </td>

        </tr>
        `;

    });

    document.getElementById("grand-total").innerHTML="Grand Total : ₹"+total;

    let checkout=document.getElementById("checkout-total");

    if(checkout){

        checkout.innerHTML="Total Amount : ₹"+total;

    }

}

// Remove Product
function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    loadCart();

    updateCartCount();

}

// Run when page loads
window.onload=function(){

    updateCartCount();

    loadCart();

};