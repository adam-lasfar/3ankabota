
/* ==========================================
   KHADIJA L3ANKABOTA - FASHION E-COMMERCE
   HTML + CSS + VANILLA JAVASCRIPT
========================================== */

// WHATSAPP SETTINGS
const WHATSAPP_NUMBER = "212771975925";

// PRODUCT DATABASE
const products = [
  // 8 T-SHIRTS
  {id:1,name:"Pink gilet tendance",category:"Clothes",price:120,tag:"BEST SELLER",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNc2nCfLuILdxvMDIXhYpm5dt_N8fHW_9qrHITSlL-UXyRwRNPTK1966si&s=10"},
  {id:2,name:"sokuna hoodi",category:"Clothes",price:110,tag:"NEW",image:"https://i.pinimg.com/736x/fe/5f/1e/fe5f1eaea6b6183643f4346ab85d8fe2.jpg"},
  {id:3,name:"cabbage coat",category:"Clothes",price:130,tag:"POPULAR",image:"https://dolap.dsmcdn.com/dlp-261012-2/product/org/giyim/kaban/s-36-zara_3c3144b2-82e0-45e4-90ed-371190a76388.jpg"},
  {id:4,name:"sexy pero",category:"Clothes",price:150,tag:"TRENDING",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUcgk_JFy8cXt6HSkve0n6dfbJSBywP7rjdvSIUIqQ_qXc1nqN1WCIKQY&s=10"},
  {id:5,name:"spider t-shirt",category:"Clothes",price:140,tag:"NEW DROP",image:"https://m.media-amazon.com/images/I/514VTldkKSL._AC_UY1000_.jpg"},
  {id:6,name:"Classic jacket",category:"Clothes",price:100,tag:"CLASSIC",image:"https://img4.dhresource.com/webp/m/0x0/f3/albu/bw/o/10/e6d25a41-54d2-4f3f-8e29-3d233611dac0.jpg"},
  {id:7,name:"black sakura t-shirt",category:"Clothes",price:145,tag:"HOT",image:"https://img.kwcdn.com/product/open/464e3fba8ec747a4988c64edcd5014b4-goods.jpeg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp"},
  {id:8,name:"yami t-shirt",category:"Clothes",price:115,tag:"CLASSIC",image:"https://realitees.in/cdn/shop/files/YamiSukehiro_SurpassYourLimitsTeeb.jpg?v=1766336515&width=1946"},
  
  // 5 SHOES
  {id:11,name:"black heel",category:"shoes",price:290,tag:"BEST SELLER",image:"https://i.pinimg.com/736x/35/9f/82/359f826148806a6b57914d1c39e877cc.jpg"},
  {id:12,name:"boots brown",category:"shoes",price:270,tag:"CLASSIC",image:"https://img.ltwebstatic.com/v4/j/spmp/2026/09/16/10/17895463982587e72a61c26c36ec8cf6cf1ed15b59_thumbnail_750x999.webp"},
  {id:14,name:"black spider shoes",category:"shoes",price:280,tag:"ELEGANT",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtBVNRqVmqQ0yBfgZ3zhkQi6HOhIV9oKYB-G9TgyGbyQ&s=10"},
  {id:15,name:" pink spider Shoes",category:"shoes",price:250,tag:"TRENDING",image:"https://i.pinimg.com/736x/74/60/13/746013eddc88ee10d8e755acb179ee8b.jpg"},

  // 5 DRESSES
  {id:16,name:"black Dress",category:"dresses",price:250,tag:"BEST SELLER",image:"https://img101.mfrcdn.com/goods-pic/b830707df1f747c9be56d1a9f93d2190_w1440_q90.webp"},
  {id:17,name:"pink Dress",category:"dresses",price:290,tag:"ELEGANT",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRajC1S4MAJZZjHV7zkixvlWtK_WSPVRTvW6z1OdRDVkA&s=10"},
  {id:18,name:"yellow sumer Dress",category:"dresses",price:220,tag:"SUMMER",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1P0_L8r2HP8AdwTT9cQe54sWM41WcL6FZZuyhu1gjQgPa2Q381QkT2-vR&s=10"},
  {id:19,name:"red flame dress",category:"dresses",price:270,tag:"NEW DROP",image:"https://shopluu.com/cdn/shop/files/423_dc9575c7-fca2-48af-a06c-36285b017fce.jpg?v=1693538528"},
  {id:20,name:"skyblue Dress",category:"dresses",price:300,tag:"LIMITED",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2uaL0Jp9c5E7HtdJX85udhNxIXHm0osQxAZ3J7FGlgA&s=10"},

  // 5 PANTS
  {id:21,name:"japanese black pants",category:"pants",price:220,tag:"BEST SELLER",image:"https://m.media-amazon.com/images/I/41gGFODphQL._AC_UY1000_.jpg"},
  {id:22,name:"black sweat pants",category:"pants",price:250,tag:"TRENDING",image:"https://img.kwcdn.com/product/fancy/afd86ffd-f5ee-42af-a792-1bcec55a9a2e.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp"},
  {id:23,name:"Black spider Pants",category:"pants",price:230,tag:"CLASSIC",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm3s_lcFNDOO_0IP0qEg24TRxd8Nt1vRc-lQ4BcUM0_A&s=10"},
  {id:24,name:"classc pants",category:"pants",price:210,tag:"NEW",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzgIj6GXaUaKd3_eSkKXDJawE_qUz75sIda0tFu3pZ4g&s=10"},
  {id:25,name:"hello kitty pants",category:"pants",price:260,tag:"EXCLUSIVE",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_OjizDZaowBeJpDmNSi2K4Nh4MHrxwEzHisbF57h2sg3rCccikEqECmmn&s=10"}
];

// CATEGORY SETTINGS
const categories = {
  tshirts: {grid:"tshirtsGrid",sizes:["XS","S","M","L","XL","XXL"]},
  shoes: {grid:"shoesGrid",sizes:["36","37","38","39","40","41","42"]},
  dresses: {grid:"dressesGrid",sizes:["XS","S","M","L","XL"]},
  pants: {grid:"pantsGrid",sizes:["XS","S","M","L","XL","XXL"]}
};

// CART
let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("khadijaCart") || "[]");
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

let searchTerm = "";
let activeFilter = "all";

// HELPERS
function money(price) {
  return price + " DH";
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function saveCart() {
  localStorage.setItem("khadijaCart", JSON.stringify(cart));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// PRODUCT CARD
function createProductCard(product) {
  const sizes = categories[product.category].sizes;

  return `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80'">

        <span class="product-tag">${product.tag}</span>

        <button class="quick-view" onclick="openProduct(${product.id})">
          QUICK VIEW +
        </button>
      </div>

      <div class="product-info">
        <span class="product-category">
          ${product.category.toUpperCase()}
        </span>

        <h3>${product.name}</h3>

        <div class="product-price">${money(product.price)}</div>

        <select class="product-sizes" id="size-${product.id}"
          aria-label="Choose size for ${product.name}">
          <option value="">SELECT SIZE</option>
          ${sizes.map(size => `
            <option value="${size}">${size}</option>
          `).join("")}
        </select>

        <button class="add-cart" onclick="addToCart(${product.id})">
          ADD TO BAG +
        </button>
      </div>
    </article>
  `;
}

// RENDER PRODUCTS
function renderProducts() {
  Object.keys(categories).forEach(category => {
    const grid = document.getElementById(categories[category].grid);

    const filtered = products.filter(product => {
      const matchesCategory = product.category === category;
      const matchesSearch = (
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      );

      return matchesCategory && matchesSearch;
    });

    grid.innerHTML = filtered.length
      ? filtered.map(createProductCard).join("")
      : `<p class="no-results">No products found.</p>`;

    const section = document.getElementById(category);

    section.style.display =
      (activeFilter === "all" || activeFilter === category) &&
      filtered.length ? "" : "none";
  });

  const total = products.filter(product =>
    (activeFilter === "all" || product.category === activeFilter) &&
    (
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
    )
  ).length;

  document.querySelector(".product-total").textContent =
    total + " PRODUCTS";
}

// FILTER BUTTONS
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});

// SORT PRODUCTS
document.getElementById("sortSelect").addEventListener("change", event => {
  const value = event.target.value;

  if (value === "low") {
    products.sort((a,b) => a.price - b.price);
  } else if (value === "high") {
    products.sort((a,b) => b.price - a.price);
  } else {
    products.sort((a,b) => a.id - b.id);
  }

  renderProducts();
});

// SEARCH
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.toggle("show");
  document.getElementById("searchInput").focus();
});

document.getElementById("searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.toLowerCase().trim();
  activeFilter = "all";

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === "all");
  });

  renderProducts();
});

// ADD TO CART
function addToCart(id) {
  const product = getProduct(id);
  const size = document.getElementById(`size-${id}`).value;

  if (!size) {
    showToast("PLEASE SELECT A SIZE FIRST!");
    document.getElementById(`size-${id}`).focus();
    return;
  }

  const existing = cart.find(item =>
    item.id === id && item.size === size
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      quantity: 1
    });
  }

  saveCart();
  updateCart();
  showToast("♡ PRODUCT ADDED TO YOUR BAG!");
}

// UPDATE CART
function updateCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);

  const total = cart.reduce(
    (sum,item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);

  const cartItems = document.getElementById("cartItems");

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <div style="font-size:45px">🕷</div>
        <h3>YOUR BAG IS EMPTY</h3>
        <p>Discover something beautiful!</p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map((item,index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">

      <div>
        <h4>${item.name}</h4>
        <p>${money(item.price)} · Size ${item.size}</p>

        <div class="quantity-controls">
          <button onclick="changeQuantity(${index},-1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${index},1)">+</button>
        </div>
      </div>

      <button class="remove-item"
        onclick="removeItem(${index})">✕</button>
    </div>
  `).join("");
}

// CHANGE QUANTITY
function changeQuantity(index,amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index,1);
  }

  saveCart();
  updateCart();
}

// REMOVE ITEM
function removeItem(index) {
  cart.splice(index,1);
  saveCart();
  updateCart();
  showToast("PRODUCT REMOVED");
}

// CART PANEL
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
  document.body.classList.add("panel-open");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
  document.body.classList.remove("panel-open");
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// QUICK VIEW
function openProduct(id) {
  const product = getProduct(id);
  const sizes = categories[product.category].sizes;

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-product">
      <img src="${product.image}" alt="${product.name}">

      <div>
        <span class="eyebrow">${product.category.toUpperCase()}</span>
        <h2>${product.name}</h2>
        <div class="modal-price">${money(product.price)}</div>
        <p>
          Discover this beautiful piece from the KHADIJA L3ANKABOTA
          collection. Choose your size and add it to your bag.
        </p>

        <select class="product-sizes" id="modalSize">
          <option value="">SELECT SIZE</option>
          ${sizes.map(size =>
            `<option value="${size}">${size}</option>`
          ).join("")}
        </select>

        <button class="btn btn-primary" style="width:100%"
          onclick="addModalProduct(${product.id})">
          ADD TO BAG +
        </button>
      </div>
    </div>
  `;

  document.getElementById("productModal").classList.add("show");
}

function addModalProduct(id) {
  const size = document.getElementById("modalSize").value;

  if (!size) {
    showToast("PLEASE SELECT A SIZE!");
    return;
  }

  const product = getProduct(id);

  const existing = cart.find(item =>
    item.id === id && item.size === size
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      quantity: 1
    });
  }

  saveCart();
  updateCart();

  document.getElementById("productModal").classList.remove("show");
  showToast("PRODUCT ADDED SUCCESSFULLY!");
}

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("productModal").classList.remove("show");
});

document.getElementById("productModal").addEventListener("click", event => {
  if (event.target.id === "productModal") {
    event.currentTarget.classList.remove("show");
  }
});

// WHATSAPP CHECKOUT
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("YOUR BAG IS EMPTY!");
    return;
  }

  const name = prompt("Your full name:");
  if (!name || !name.trim()) return;

  const phone = prompt("Your phone number:");
  if (!phone || !phone.trim()) return;

  const city = prompt("Your city:");
  if (!city || !city.trim()) return;

  const address = prompt("Your delivery address:");
  if (!address || !address.trim()) return;

  const total = cart.reduce(
    (sum,item) => sum + item.price * item.quantity, 0
  );

  let message = `🕷 *NEW ORDER - KHADIJA L3ANKABOTA* 🕷\n\n`;

  message += `👤 *Customer:* ${name.trim()}\n`;
  message += `📱 *Phone:* ${phone.trim()}\n`;
  message += `📍 *City:* ${city.trim()}\n`;
  message += `🏠 *Address:* ${address.trim()}\n\n`;

  message += `🛍 *ORDER DETAILS:*\n`;
  message += `━━━━━━━━━━━━━━━━━━\n`;

  cart.forEach((item,index) => {
    message += `${index+1}. ${item.name}\n`;
    message += `   Size: ${item.size}\n`;
    message += `   Quantity: ${item.quantity}\n`;
    message += `   Price: ${item.price * item.quantity} DH\n\n`;
  });

  message += `━━━━━━━━━━━━━━━━━━\n`;
  message += `💰 *TOTAL: ${total} DH*\n\n`;
  message += `Thank you for choosing KHADIJA L3ANKABOTA! ♡`;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL,"_blank");

  cart = [];
  saveCart();
  updateCart();
  closeCart();
  showToast("YOUR ORDER MESSAGE IS READY!");
});

// MOBILE MENU
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

// ANIMATED CURSOR LIGHT
document.addEventListener("mousemove", event => {
  const glow = document.querySelector(".cursor-glow");
  glow.style.left = (event.clientX - 125) + "px";
  glow.style.top = (event.clientY - 125) + "px";
});

// INTRO ANIMATION
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("intro").classList.add("hide");
  },1800);
});

// INITIALIZE
renderProducts();
updateCart();
