const PRODUCTS = [
  {
    id: 1, name: "Cuban Shirt", category: "Clothes", price: 1200, oldPrice: 1800,
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    variants: [
      { name: "Cuban Shirt - White", price: 1200, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600" },
      { name: "Cuban Shirt - Black", price: 1200, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
      { name: "Cuban Shirt - Blue Floral", price: 1350, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600" },
      { name: "Cuban Shirt - Brown", price: 1300, img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600" }
    ]
  },
  {
    id: 2, name: "Men Sneakers", category: "Shoes", price: 2500, oldPrice: 3200,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    variants: [
      { name: "Sneakers - Red", price: 2500, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
      { name: "Sneakers - White", price: 2500, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600" },
      { name: "Sneakers - Black", price: 2600, img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600" }
    ]
  },
  {
    id: 3, name: "Hoodie", category: "Clothes", price: 1800, oldPrice: 2400,
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
    variants: [
      { name: "Hoodie - Grey", price: 1800, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600" },
      { name: "Hoodie - Black", price: 1800, img: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600" },
      { name: "Hoodie - Green", price: 1900, img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600" }
    ]
  },
  {
    id: 4, name: "Ladies Handbag", category: "Bags", price: 1500, oldPrice: 2000,
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    variants: [
      { name: "Handbag - Brown", price: 1500, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
      { name: "Handbag - Black", price: 1500, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600" },
      { name: "Handbag - White", price: 1600, img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600" }
    ]
  },
  {
    id: 5, name: "Wrist Watch", category: "Watches", price: 2200, oldPrice: 3000,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6b3a05?w=600",
    variants: [
      { name: "Watch - Silver", price: 2200, img: "https://images.unsplash.com/photo-1523275335684-37898b6b3a05?w=600" },
      { name: "Watch - Black", price: 2300, img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600" },
      { name: "Watch - Gold", price: 2800, img: "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600" }
    ]
  },
  {
    id: 6, name: "Jeans Trouser", category: "Clothes", price: 1400, oldPrice: 1900,
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
    variants: [
      { name: "Jeans - Blue", price: 1400, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600" },
      { name: "Jeans - Black", price: 1400, img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600" },
      { name: "Jeans - Light Blue", price: 1450, img: "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600" }
    ]
  }
];

// RENDER GRID
let cart = [];
let selectedProduct = null;
let selectedVariant = null;

function renderProducts(list = PRODUCTS) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = list.map(p => `
    <div class="gs-card" onclick="openProduct(${p.id})">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="gs-cat">${p.category} • ${p.variants.length} varieties</p>
      <p class="gs-price">KSh ${p.price} <s>KSh ${p.oldPrice}</s></p>
      <button onclick="event.stopPropagation(); openProduct(${p.id})">View Varieties</button>
    </div>
  `).join("");
}

function openProduct(id) {
  selectedProduct = PRODUCTS.find(p => p.id === id);
  selectedVariant = selectedProduct.variants[0];
  document.getElementById("modalImg").src = selectedVariant.img;
  document.getElementById("modalName").innerText = selectedVariant.name;
  document.getElementById("modalPrice").innerText = "KSh " + selectedVariant.price;
  document.getElementById("variantList").innerHTML = selectedProduct.variants.map((v, i) => `
    <div class="gs-variant ${i===0?'active':''}" onclick="selectVariant(${i}, this)">
      <img src="${v.img}"><span>${v.name.replace(selectedProduct.name+' - ','')}</span><b>KSh ${v.price}</b>
    </div>
  `).join("");
  document.getElementById("productModal").style.display = "flex";
}

function selectVariant(i, el) {
  selectedVariant = selectedProduct.variants[i];
  document.getElementById("modalImg").src = selectedVariant.img;
  document.getElementById("modalName").innerText = selectedVariant.name;
  document.getElementById("modalPrice").innerText = "KSh " + selectedVariant.price;
  document.querySelectorAll(".gs-variant").forEach(v => v.classList.remove("active"));
  el.classList.add("active");
}

function closeModal() { document.getElementById("productModal").style.display = "none"; }

function addSelectedToCart() {
  cart.push(selectedVariant);
  const count = document.getElementById("cartCount");
  if (count) count.innerText = cart.length;
  alert(selectedVariant.name + " added to cart!");
  closeModal();
}

function filterCategory(cat) {
  if (cat === "All") renderProducts();
  else renderProducts(PRODUCTS.filter(p => p.category === cat));
  document.querySelectorAll(".gs-filter button").forEach(b => b.classList.remove("active"));
  event.target.classList.add("active");
}

// Search connects to your header search
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  const search = document.getElementById("searchInput");
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.toLowerCase();
      renderProducts(PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)));
    });
  }
});
