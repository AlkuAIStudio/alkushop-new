const products = [

    {
        id: 1,
        name: "Men Premium Oversized T-Shirt",
        category: "tshirt",
        price: 399,
        oldPrice: 799,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },

    {
        id: 2,
        name: "Men Casual Black T-Shirt",
        category: "tshirt",
        price: 299,
        oldPrice: 599,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
    },

    {
        id: 3,
        name: "Men Classic Casual Shirt",
        category: "shirt",
        price: 599,
        oldPrice: 999,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600"
    },

    {
        id: 4,
        name: "Men Denim Blue Jeans",
        category: "jeans",
        price: 799,
        oldPrice: 1499,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
    },

    {
        id: 5,
        name: "Men Premium Analog Watch",
        category: "watch",
        price: 999,
        oldPrice: 1999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600"
    },

    {
        id: 6,
        name: "Men Sports Running Shoes",
        category: "shoes",
        price: 899,
        oldPrice: 1799,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },

    {
        id: 7,
        name: "Men Winter Hoodie",
        category: "hoodie",
        price: 699,
        oldPrice: 1299,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
    },

    {
        id: 8,
        name: "Men Stylish Cap",
        category: "accessories",
        price: 199,
        oldPrice: 399,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600"
    },

    {
        id: 9,
        name: "Men Leather Wallet",
        category: "accessories",
        price: 249,
        oldPrice: 499,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600"
    },

    {
        id: 10,
        name: "Men Casual Printed Shirt",
        category: "shirt",
        price: 549,
        oldPrice: 999,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
    },

    {
        id: 11,
        name: "Men Black Hoodie",
        category: "hoodie",
        price: 749,
        oldPrice: 1499,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600"
    },

    {
        id: 12,
        name: "Men Casual Sneakers",
        category: "shoes",
        price: 999,
        oldPrice: 1999,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"
    },


    /* =========================
       📱 PHONES
    ========================= */

    {
        id: 13,
        name: "iPhone 17 Pro Max",
        category: "phone",
        price: 149999,
        oldPrice: 159999,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600"
    },

    {
        id: 14,
        name: "Samsung Galaxy S25 Ultra",
        category: "phone",
        price: 129999,
        oldPrice: 139999,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600"
    },

    {
        id: 15,
        name: "Google Pixel Pro",
        category: "phone",
        price: 99999,
        oldPrice: 109999,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600"
    },

    {
        id: 16,
        name: "OnePlus 13 5G",
        category: "phone",
        price: 69999,
        oldPrice: 74999,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600"
    },

    {
        id: 17,
        name: "Xiaomi Ultra Smartphone",
        category: "phone",
        price: 79999,
        oldPrice: 84999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    }

];

let cart = [];

let currentProducts = [...products];


// =========================
// DISPLAY PRODUCTS
// =========================

function displayProducts(list) {

    const grid = document.getElementById("productGrid");

    grid.innerHTML = "";

    if (list.length === 0) {

        grid.innerHTML =
            "<h2>No products found 😕</h2>";

        return;
    }

    list.forEach(product => {

        grid.innerHTML += `

            <div class="product-card">

                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="product-info">

                    <div class="product-title">
                        ${product.name}
                    </div>

                    <div class="rating">
                        ⭐ ${product.rating}
                    </div>

                    <div class="price">
                        ₹${product.price}

                        <span class="old-price">
                            ₹${product.oldPrice}
                        </span>
                    </div>

                    <button
                        class="add-cart"
                        onclick="addToCart(${product.id})"
                    >
                        🛒 Add to Cart
                    </button>

                </div>

            </div>

        `;

    });
}


// =========================
// FILTER
// =========================

function filterProducts(category) {

    if (category === "all") {

        currentProducts = [...products];

    } else {

        currentProducts =
            products.filter(
                product =>
                    product.category === category
            );

    }

    displayProducts(currentProducts);
}


// =========================
// SEARCH
// =========================

function searchProducts() {

    const search =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    currentProducts =
        products.filter(product =>
            product.name
            .toLowerCase()
            .includes(search)
        );

    displayProducts(currentProducts);
}


// =========================
// SORT
// =========================

function sortProducts() {

    const type =
        document
        .getElementById("sortProducts")
        .value;

    if (type === "low") {

        currentProducts.sort(
            (a, b) => a.price - b.price
        );

    }

    if (type === "high") {

        currentProducts.sort(
            (a, b) => b.price - a.price
        );

    }

    displayProducts(currentProducts);
}


// =========================
// ADD CART
// =========================

function addToCart(id) {

    const product =
        products.find(p => p.id === id);

    cart.push(product);

    updateCart();

    alert("Product added to cart 🛒");
}


// =========================
// UPDATE CART
// =========================

function updateCart() {

    document.getElementById("cartCount")
        .innerText = cart.length;

    const cartItems =
        document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img
                    src="${product.image}"
                >

                <div class="cart-item-info">

                    <strong>
                        ${product.name}
                    </strong>

                    <p>
                        ₹${product.price}
                    </p>

                </div>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${index})"
                >
                    ✕
                </button>

            </div>

        `;

    });

    document.getElementById("cartTotal")
        .innerText = total;
}


// =========================
// REMOVE
// =========================

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


// =========================
// OPEN CART
// =========================

function openCart() {

    updateCart();

    document
        .getElementById("cartOverlay")
        .classList.add("active");
}


// =========================
// CLOSE CART
// =========================

function closeCart() {

    document
        .getElementById("cartOverlay")
        .classList.remove("active");
}


// =========================
// LOGIN
// =========================

function openLogin() {

    document
        .getElementById("loginOverlay")
        .classList.add("active");
}


function closeLogin() {

    document
        .getElementById("loginOverlay")
        .classList.remove("active");
}


function loginUser() {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    const message =
        document.getElementById("loginMessage");


    if (
        username.length < 3 ||
        password.length < 4
    ) {

        message.innerText =
            "Username aur password sahi enter karo.";

        message.style.color = "red";

        return;
    }


    message.innerText =
        "Login successful ✅";

    message.style.color = "green";


    setTimeout(() => {

        closeLogin();

    }, 800);
}


// =========================
// CHECKOUT
// =========================

function checkout() {

    if (cart.length === 0) {

        alert("Cart empty hai!");

        return;
    }

    closeCart();

    document
        .getElementById("checkoutOverlay")
        .classList.add("active");
}


function closeCheckout() {

    document
        .getElementById("checkoutOverlay")
        .classList.remove("active");
}


// =========================
// PLACE ORDER
// =========================

function placeOrder() {

    const name =
        document.getElementById("customerName").value;

    const phone =
        document.getElementById("customerPhone").value;

    const address =
        document.getElementById("customerAddress").value;


    if (!name || !phone || !address) {

        alert(
            "Please delivery details complete karo."
        );

        return;
    }


    alert(
        "🎉 Order placed successfully!\n\n" +
        "Thank you " + name + "!"
    );


    cart = [];

    updateCart();

    closeCheckout();
}


// =========================
// INITIAL LOAD
// =========================

displayProducts(products);
/* =========================
   ALKUSHOP BANNER SLIDER
========================= */

let currentBanner = 0;

const bannerTrack =
    document.getElementById("bannerTrack");

const bannerDots =
    document.querySelectorAll(".banner-dot");


function showBanner(index) {

    if (index < 0) {
        index = 1;
    }

    if (index > 1) {
        index = 0;
    }

    currentBanner = index;

    bannerTrack.style.transform =
        "translateX(-" + (index * 100) + "%)";


    bannerDots.forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === index
        );

    });
}


function nextBanner() {

    showBanner(currentBanner + 1);

}


function previousBanner() {

    showBanner(currentBanner - 1);

}


function goToBanner(index) {

    showBanner(index);

}


/* AUTO SLIDE - 5 SECONDS */

setInterval(function () {

    nextBanner();

}, 5000);
// =========================
// PRODUCT DETAILS
// =========================

function openProduct(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("productModal").innerHTML = `

        <div class="product-modal-box">

            <button
                class="product-close"
                onclick="closeProduct()">
                ✕
            </button>

            <div class="product-modal-content">

                <div class="product-modal-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >
                </div>

                <div class="product-modal-info">

                    <div class="product-category">
                        ${product.category.toUpperCase()}
                    </div>

                    <h2>
                        ${product.name}
                    </h2>

                    <div class="modal-rating">
                        ⭐ ${product.rating} / 5
                    </div>

                    <div class="modal-price">
                        ₹${product.price}

                        <span>
                            ₹${product.oldPrice}
                        </span>
                    </div>

                    <p class="product-description">
                        Premium quality product with stylish
                        design and comfortable finish.
                        Perfect choice for your collection.
                    </p>

                    <button
                        class="modal-cart-btn"
                        onclick="addToCart(${product.id})">
                        🛒 Add to Cart
                    </button>

                    <button
                        class="buy-now-btn"
                        onclick="buyProduct(${product.id})">
                        ⚡ Buy Now
                    </button>

                </div>

            </div>

        </div>
    `;

    document
        .getElementById("productModal")
        .classList.add("active");
}


function closeProduct() {

    document
        .getElementById("productModal")
        .classList.remove("active");
}


function buyProduct(id) {

    addToCart(id);

    closeProduct();

    openCart();
}
