
// ========== PRODUCT DATABASE ==========

const products = [

    {
        id: 1,
        name: "Cuban Shirts",
        category: "Fashion",
        price: 2500,
        oldPrice: 3800,
        rating: "4.5",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 70,
        oldPrice: 6500,
        rating: "4.7",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 3,
        name: "Running Sneakers",
        category: "Shoes",
        price: 5200,
        oldPrice: 7800,
        rating: "4.6",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 4,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 3200,
        oldPrice: 5100,
        rating: "4.4",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 5,
        name: "Ladies Handbag",
        category: "Accessories",
        price: 2800,
        oldPrice: 4200,
        rating: "4.5",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 6,
        name: "Classic T-Shirt",
        category: "Fashion",
        price: 1500,
        oldPrice: 2200,
        rating: "4.3",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 7,
        name: "Casual Sneakers",
        category: "Shoes",
        price: 4500,
        oldPrice: 6000,
        rating: "4.6",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"
    },
    
    {
        
        id: 9,
        name: "Casual crokes",
        category: "Shoes",
        price: 5500,
        oldPrice: 6000,
        rating: "5.6",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWn64qZWUUA0InDHf6GCuX2CcAb9qO2rvxTMkBuXyg3Q&s=10q=85"
    },

    {
        id: 8,
        name: "Sunglasses",
        category: "Accessories",
        price: 1800,
        oldPrice: 2500,
        rating: "4.2",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85"
    }

];


// ========== HTML ELEMENTS ==========

const productGrid = document.getElementById("productGrid");

const emptyMessage = document.getElementById("emptyMessage");

const productSearch = document.getElementById("productSearch");

const cartCount = document.getElementById("cartCount");

const cartDrawer = document.getElementById("cartDrawer");

const cartOverlay = document.getElementById("cartOverlay");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");


let selectedCategory = "All";

let cart = JSON.parse(localStorage.getItem("gavinCart") || "[]");


// ========== CURRENCY FORMAT ==========

function money(amount) {

    return "KSh " + amount.toLocaleString("en-KE");

}


// ========== DISPLAY PRODUCTS ==========

function renderProducts() {

    const searchTerm = productSearch.value.trim().toLowerCase();

    const visibleProducts = products.filter(product => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;

    });


    productGrid.innerHTML = visibleProducts.map(product => `

        <article class="product-card">

            <span class="sale-label">SALE</span>

            <div class="product-image-wrap">

                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.src='https://placehold.co/500x350?text=Product+Image'"
                >

            </div>

            <h3>${product.name}</h3>

            <div class="rating">

                ★★★★★

                <span class="rating-number">
                    (${product.rating})
                </span>

            </div>

            <div class="price-row">

                <span class="current-price">
                    ${money(product.price)}
                </span>

                <span class="old-price">
                    ${money(product.oldPrice)}
                </span>

            </div>

            <button class="add-cart" data-add="${product.id}">
                Add to Cart
            </button>

        </article>

    `).join("");


    emptyMessage.hidden = visibleProducts.length !== 0;

}


// ========== CATEGORY FILTER ==========

document.querySelectorAll(".category-item").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".category-item.selected")
            ?.classList.remove("selected");

        button.classList.add("selected");

        selectedCategory = button.dataset.category;

        renderProducts();

    });

});


// ========== PRODUCT SEARCH ==========

productSearch.addEventListener("input", renderProducts);


// ========== SAVE CART ==========

function saveCart() {

    localStorage.setItem("gavinCart", JSON.stringify(cart));

    renderCart();

}


// ========== ADD TO CART ==========

function addToCart(productId) {

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    saveCart();

}


// ========== CHANGE PRODUCT QUANTITY ==========

function changeQuantity(productId, amount) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(item => item.id !== productId);

    }

    saveCart();

}


// ========== DISPLAY SHOPPING CART ==========

function renderCart() {

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    cartCount.textContent = totalItems;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p>Your cart is empty.
            Add a product to get started.</p>
        `;

    } else {

        cartItems.innerHTML = cart.map(item => {

            const product = products.find(p => p.id === item.id);

            if (!product) return "";

            return `

                <div class="cart-line">

                    <div>

                        <h4>${product.name}</h4>

                        <p>${money(product.price)} each</p>

                        <div class="quantity-controls">

                            <button data-minus="${product.id}">
                                −
                            </button>

                            <span>${item.quantity}</span>

                            <button data-plus="${product.id}">
                                +
                            </button>

                        </div>

                    </div>

                    <button class="remove-item"
                        data-remove="${product.id}">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            `;

        }).join("");

    }


    const total = cart.reduce((sum, item) => {

        const product = products.find(p => p.id === item.id);

        return sum + (product ? product.price * item.quantity : 0);

    }, 0);


    cartTotal.textContent = money(total);

}


// ========== OPEN AND CLOSE CART ==========

function openCart() {

    cartDrawer.classList.add("open");

    cartDrawer.setAttribute("aria-hidden", "false");

    cartOverlay.hidden = false;

}


function closeCart() {

    cartDrawer.classList.remove("open");

    cartDrawer.setAttribute("aria-hidden", "true");

    cartOverlay.hidden = true;

}


// ========== ADD PRODUCT BUTTON ==========

productGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    addToCart(Number(button.dataset.add));

    button.textContent = "Added!";

    setTimeout(() => {

        button.textContent = "Add to Cart";

    }, 900);

});


// ========== CART QUANTITY AND DELETE BUTTONS ==========

cartItems.addEventListener("click", event => {

    const plus = event.target.closest("[data-plus]");

    const minus = event.target.closest("[data-minus]");

    const remove = event.target.closest("[data-remove]");


    if (plus) {

        changeQuantity(Number(plus.dataset.plus), 1);

    }


    if (minus) {

        changeQuantity(Number(minus.dataset.minus), -1);

    }


    if (remove) {

        cart = cart.filter(item =>
            item.id !== Number(remove.dataset.remove)
        );

        saveCart();

    }

});


// ========== CART OPEN/CLOSE EVENTS ==========

document.getElementById("cartButton")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


// ========== WHATSAPP CHECKOUT ==========

// Replace with your real Kenyan WhatsApp number.
// Example: 254712345678

const STORE_WHATSAPP_NUMBER = "254768936278";


document.getElementById("checkoutButton")
    .addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty.");

            return;

        }

        let message =
            "Hello Gavin Stores! I would like to order:\n";

        let total = 0;


        cart.forEach(item => {

            const product = products.find(p => p.id === item.id);

            if (!product) return;

            message += `\n- ${product.name} x ${item.quantity} = ${money(product.price * item.quantity)}`;

            total += product.price * item.quantity;

        });


        message += `\n\nTotal: ${money(total)}`;


        window.open(
            `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
            "_blank"
        );

    });


// ========== MOBILE NAVIGATION ==========

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// ========== INITIAL PAGE SETUP ==========

document.getElementById("year").textContent =
    new Date().getFullYear();

renderProducts();

renderCart();
//GAVIN fixed, cursor middle,STORES typewriter
const storesTitle =document.getElementById('storesTitle');
const storesWord = 'STORES';
let storesIndex = storesWord.length;
let storesDeleting = true;


function typeStores() {
    if (!storesTitle) return;
    
    if (storesDeleting) {
        storesIndex--; 
    }else{
        storesIndex++; 
    }
    storesTitle.textContent =storesWord.substring(0, storesIndex);

    let speed =storesDeleting ? 90 :180;

    if (!storesDeleting && storesIndex === storesWord.length) {
        speed = 1800;
        storesDeleting = true;
    } else if (storesDeleting && storesIndex === 0) {
        speed = 500;
        storesDeleting = false;
    }
    setTimeout(typeStores, speed)
}
setTimeout(typeStores, 1800);
// FINAL: lock amount to total + fix name
(function(){
  function sync(){
    document.querySelectorAll('*').forEach(e=>{
      if(e.children.length===0 && e.textContent.includes('Domnic Onyango'))
        e.innerHTML='You will get PIN prompt on your phone. Name: <b>TUMA ONLINE</b>, Account <b>153831</b> (Gavin Stores)';
    });
    const m=document.body.innerText.match(/Total\s*KSh\s*([\d,]+)/);
    const total=m?parseInt(m[1].replace(/,/g,'')):0;
    const inputs=[...document.querySelectorAll('input')];
    const amt=inputs.find(i=>i.closest('div')?.parentElement?.innerText?.includes('Amount'))||inputs.find(i=>i.value==='0');
    const pay=[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Pay Now'));
    if(amt){amt.value=total;amt.readOnly=true;amt.style.background='#f1f1f1';}
    if(pay){pay.disabled=total<=0;pay.style.opacity=total<=0?0.5:1;}
  }
  setInterval(sync,500); sync();
})();
// CART FIX 2: clean duplicate text + lock amount
(function(){
  const clean = "You will get PIN prompt on your phone. Name: TUMA ONLINE, Account 153831 (Gavin Stores)";
  function sync(){
    document.querySelectorAll('p,div,span,small').forEach(e=>{
      if(e.children.length<=2 && e.textContent.includes('TUMA ONLINE') && e.textContent.includes('PIN prompt')){
        if(e.textContent.trim() !== clean) e.textContent = clean;
      }
      if(e.children.length===0 && e.textContent.includes('Domnic Onyango')) e.textContent = clean;
    });
    const m = document.body.innerText.match(/Total\s*KSh\s*([\d,]+)/);
    const total = m ? parseInt(m[1].replace(/,/g,'')) : 0;
    const amt = [...document.querySelectorAll('input')].find(i=>i.readOnly) ||
                [...document.querySelectorAll('input')].find(i=>i.value==='0'||i.value==='70');
    const pay = [...document.querySelectorAll('button')].find(b=>b.textContent.includes('Pay Now'));
    if(amt){ amt.value = total; amt.readOnly = true; amt.style.background = '#f1f1f1'; }
    if(pay){ pay.disabled = total<=0; pay.style.opacity = total<=0 ? 0.5 : 1; }
  }
  setInterval(sync, 500); sync();
})();
