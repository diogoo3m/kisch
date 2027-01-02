let productsBought = [
    {
        product: "The Smiths",
        quantity: 0,
        price: 26.99,
        subtotal: function() {
            return this.quantity * this.price;
        }
    },
    {
        product: "Ultrakill: Infinite Hyperdeath",
        quantity: 0,
        price: 19.99,
        subtotal: function() {
            return this.quantity * this.price;
        }
    },
    {
        product: "Tokyo Utopia Tsushin",
        quantity: 0,
        price: 49.99,
        subtotal: function() {
            return this.quantity * this.price;
        }
    }
]


function productAdd(index, amount) {
    productsBought[index].quantity += amount;

    updateSmiths()
    updateUltrakill()
    updateTokyo()
    calculateTotal()
}
function productRemove(index) {
    productsBought[index].quantity = 0;

    updateSmiths()
    updateUltrakill()
    updateTokyo()

    calculateTotal()
}

const totalPrice = document.getElementById("totalPrice")

function calculateTotal() {
    let total = productsBought[0].subtotal() + productsBought[1].subtotal() + productsBought[2].subtotal()
    total = total.toFixed(2)

    total === 0 ? totalPrice.textContent = "0.00€" : totalPrice.textContent = `${total}€`
}

// Update Elements

let smithsQuantity = document.querySelectorAll(".smithsQuantity")
const smithsBtn = document.getElementById("smithsBtn")
const smithsAddBtn = document.getElementById("smithsAddBtn")
const smithsCart = document.getElementById("smithsCart")
const smithsTotal = document.getElementById("smithsTotal")

function updateSmiths(){
    if (productsBought[0].quantity === 0) {
        smithsBtn.style.display = "block";
        smithsAddBtn.style.display = "none";
        smithsCart.style.display = "none";
    } else {
        smithsBtn.style.display = "none";
        smithsAddBtn.style.display = "flex";
        smithsCart.style.display = "flex";

        for (let i = 0; i < smithsQuantity.length; i++) {
            smithsQuantity[i].textContent = productsBought[0].quantity;
        }
        smithsTotal.textContent = `${productsBought[0].subtotal().toFixed(2)}€`
    }
}
updateSmiths()

let ultrakillQuantity = document.querySelectorAll(".ultrakillQuantity")
const ultrakillBtn = document.getElementById("ultrakillBtn")
const ultrakillAddBtn = document.getElementById("ultrakillAddBtn")
const ultrakillCart = document.getElementById("ultrakillCart")
const ultrakillTotal = document.getElementById("ultrakillTotal")

function updateUltrakill(){
    if (productsBought[1].quantity === 0) {
        ultrakillBtn.style.display = "block";
        ultrakillAddBtn.style.display = "none";
        ultrakillCart.style.display = "none";
    } else {
        ultrakillBtn.style.display = "none";
        ultrakillAddBtn.style.display = "flex";
        ultrakillCart.style.display = "flex";

        for (let i = 0; i < ultrakillQuantity.length; i++) {
            ultrakillQuantity[i].textContent = productsBought[1].quantity;
        }
        ultrakillTotal.textContent = `${productsBought[1].subtotal().toFixed(2)}€`
    }
}
updateUltrakill()

let tokyoQuantity = document.querySelectorAll(".tokyoQuantity")
const tokyoBtn = document.getElementById("tokyoBtn")
const tokyoAddBtn = document.getElementById("tokyoAddBtn")
const tokyoCart = document.getElementById("tokyoCart")
const tokyoTotal = document.getElementById("tokyoTotal")

function updateTokyo(){
    if (productsBought[2].quantity === 0) {
        tokyoBtn.style.display = "block";
        tokyoAddBtn.style.display = "none";
        tokyoCart.style.display = "none";
    } else {
        tokyoBtn.style.display = "none";
        tokyoAddBtn.style.display = "flex";
        tokyoCart.style.display = "flex";

        for (let i = 0; i < tokyoQuantity.length; i++) {
            tokyoQuantity[i].textContent = productsBought[2].quantity;
        }
        tokyoTotal.textContent = `${productsBought[2].subtotal().toFixed(2)}€`
    }
}
updateTokyo()