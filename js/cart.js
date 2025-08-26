// const products = [
//     {
//         id:1,
//         title:"Golden Watch",
//         p:"Price: $400",
//         category: "Category: Watches",
//         imageurl: "images/img10.jpg"
//     },
//     {
//         id:2,
//         title:"Golden Necklace",
//         p:"Price: $450",
//         category: "Category: Necklace",
//         imageurl: "images/img20.jpg"
//     },
//     {
//         id:3,
//         title:"Golden Ring",
//         p:"Price: $300",
//         category: "Category: Ring",
//         imageurl: "images/img62.jpg"
//     },
//     {
//         id:4,
//         title:"Silver ring",
//         p:"Price: $300",
//         category: "Category: Ring",
//         imageurl: "images/img58.jpg"
//     },
//     {
//         id:5,
//         title:"Golden Bracelet",
//         p:"Price: $500",
//         category: "Category: Bracelet",
//         imageurl: "images/img46.jpg"
//     },
//     {
//         id:6,
//         title:"Silver Necklace",
//         p:"Price: $450",
//         category: "Category: Necklace",
//         imageurl: "images/img108.jpg"
//     },
//     {
//         id:7,
//         title:"Earrings",
//         p:"Price: $250",
//         category: "Category: Earrings",
//         imageurl: "images/img118.jpg"
//     },
//     {
//         id:8,
//         title:"Widding rings",
//         p:"Price: $2450",
//         category: "Category: rings",
//         imageurl: "images/img141.jpg"
//     },
//     {
//         id:9,
//         title:"Golden Bangle",
//         p:"Price: $400",
//         category: "Category: Bangle",
//         imageurl: "images/img146.jpg"
//     },
//   ];
  
//   function renderCart() {
//     const cart = JSON.parse(localStorage.getItem("cart")) || [];
//     const container = document.getElementById("cart-items");
//     container.innerHTML = "";
  
//     const grouped = cart.reduce((acc, id) => {
//       acc[id] = (acc[id] || 0) + 1;
//       return acc;
//   }, {});
  
//     for (let id in grouped) {
//       const product = products.find(p => p.id == id);
//       const quantity = grouped[id];
  
//       const item = document.createElement("div");
//       item.className = "cart-item";
//       item.innerHTML = `
//         <img src="${product.imageurl}" alt="${product.title}" width="100" />
//         <h3>${product.title}</h3>
//         <p> ${product.p} </p>
//         <p>
//           <button onclick="decreaseQuantity(${product.id})">➖</button>
//           ${quantity}
//           <button onclick="increaseQuantity(${product.id})">➕</button>
//         </p>
//         <button onclick="removeItem(${product.id})">🗑️ Delete</button>
//         <hr />
//       `;
//       container.appendChild(item);
//   }
//   }
  
//   function renderFavorites() {
//     const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
//     const container = document.getElementById("favorite-items");
//     container.innerHTML = "";
  
//     favorites.forEach(id => {
//       const product = products.find(p => p.id == id);
//       const item = document.createElement("div");
//       item.className = "favorite-item";
//       item.innerHTML = `
//         <img src="${product.imageurl}" alt="${product.title}" width="100" />
//         <h3>${product.title}</h3>
//         <p> ${product.p} </p>
//         <p> ${product.category}</p>
//         <button onclick="removeFavorite(${product.id})">❌ Delete </button>
//         <hr />
//       `;
//       container.appendChild(item);
//   });
//   }
  
//   function increaseQuantity(id) {
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     cart.push(id);
//     localStorage.setItem("cart", JSON.stringify(cart));
//     renderCart();
//   }
  
//   function decreaseQuantity(id) {
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     const index = cart.indexOf(id);
//     if (index!== -1) {
//       cart.splice(index, 1);
//       localStorage.setItem("cart", JSON.stringify(cart));
//       renderCart();
//   }
//   }
  
//   function removeItem(id) {
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     cart = cart.filter(itemId => itemId!== id);
//     localStorage.setItem("cart", JSON.stringify(cart));
//     renderCart();
//   }
  
//   function clearCart() {
//     localStorage.removeItem("cart");
//     renderCart();
//   }
  
//   function removeFavorite(id) {
//     let favs = JSON.parse(localStorage.getItem("favorites")) || [];
//     favs = favs.filter(itemId => itemId!== id);
//     localStorage.setItem("favorites", JSON.stringify(favs));
//     renderFavorites();
//   }
  
//   function confirmOrder() {
//     const cart = JSON.parse(localStorage.getItem("cart")) || [];
//     if (cart.length === 0) {
//       alert("The basket is empty");
//       return;
//   }
//     window.location.href = "confirm.html";
//   }
  
//   renderCart();
//   renderFavorites();













//   // const cartItems = [
//   //   { name: "Silver necklace", price: 150, quantity: 1},
//   //   { name: "Black Watch", price: 350, quantity: 1},
//   //   { name: "Silver necklace", price: 150, quantity: 1},
//   //   { name: "Black bracelet", price: 100, quantity: 1}
//   // ];
  
//   // function toggleCart() {
//   //   const cartList = document.getElementById("product_item");
//   //   cartList.style.display = cartList.style.display === "none"? "block": "none";
//   //   renderCartItems();
//   // }
  
//   // function renderCartItems() {
//   //   const container = document.getElementById("cart-items");
//   //   container.innerHTML = "";
  
//   //   cartItems.forEach((item, index) => {
//   //     const total = item.price * item.quantity;
//   //     container.innerHTML += `
//   //       <div class="cart-item">
//   //         <span>${item.name} - $${total}</span>
//   //         <div class="quantity-controls">
//   //           <button onclick="updateQuantity(${index}, -1)">-</button>
//   //           <span>${item.quantity}</span>
//   //           <button onclick="updateQuantity(${index}, 1)">+</button>
//   //         </div>
//   //       </div>
//   //     `;
//   // });
//   // }
  
//   // function updateQuantity(index, change) {
//   //   const item = cartItems[index];
//   //   item.quantity = Math.max(1, item.quantity + change); 
//   //   renderCartItems();
//   // }
  
//   // function viewAllProducts() {
//   //   alert("Redirecting to all products...");
//   // }


//   const cartItems = [
//   { name: "Silver necklace", category: "Necklace", price: 450, quantity: 3},
//   { name: "Black bracelet", category: "Bracelet", price: 200, quantity: 2},
//   { name: "Black watch", category: "Watches", price: 700, quantity: 2}
// ];

// function renderCart() {
//   const container = document.getElementById("cart-container");
//   container.innerHTML = "";

//   cartItems.forEach((item, index) => {
//     const itemTotal = item.p * item.quantity;

//     container.innerHTML += `
//       <div class="cart-item">
//         <div class="item-details">
//           <h3>${item.name}</h3>
//           <p>Category: ${item.category}</p>
//           <p>Price: $${item.price}</p>
//           <p>Total: $${itemTotal}</p>
//         </div>
//         <div class="quantity-controls">
//           <button onclick="updateQuantity(${index}, -1)">-</button>
//           <span>${item.quantity}</span>
//           <button onclick="updateQuantity(${index}, 1)">+</button>
//           <button onclick="removeItem(${index})">Remove</button>
//         </div>
//       </div>
//     `;
// });

//   updateTotalPrice();
// }

// function updateQuantity(index, change) {
//   cartItems[index].quantity = Math.max(1, cartItems[index].quantity + change);
//   renderCart();
// }

// function removeItem(index) {
//   cartItems.splice(index, 1);
//   renderCart();
// }

// function updateTotalPrice() {
//   const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
//   document.getElementById("total-price").textContent = total.toFixed(2);
// }

// renderCart();




// المنتجات المتاحة في الموقع
const products = [
  { id: 1, title: "Golden Watch", price: 400, category: "Watches", imageurl: "images/img10.jpg"},
  { id: 2, title: "Golden Necklace", price: 450, category: "Necklace", imageurl: "images/img20.jpg"},
  { id: 3, title: "Golden Ring", price: 300, category: "Ring", imageurl: "images/img62.jpg"},
  { id: 4, title: "Silver Ring", price: 300, category: "Ring", imageurl: "images/img58.jpg"},
  { id: 5, title: "Golden Bracelet", price: 500, category: "Bracelet", imageurl: "images/img46.jpg"},
  { id: 6, title: "Silver Necklace", price: 450, category: "Necklace", imageurl: "images/img108.jpg"},
  { id: 7, title: "Earrings", price: 250, category: "Earrings", imageurl: "images/img118.jpg"},
  { id: 8, title: "Wedding Rings", price: 2450, category: "Rings", imageurl: "images/img141.jpg"},
  { id: 9, title: "Golden Bangle", price: 400, category: "Bangle", imageurl: "images/img146.jpg"}
];

// عرض السلة
function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-container");
  container.innerHTML = "";

  const grouped = cart.reduce((acc, id) => {
    acc[id] = (acc[id] || 0) + 1;
    return acc;
}, {});

  let total = 0;

  for (let id in grouped) {
    const product = products.find(p => p.id == id);
    const quantity = grouped[id];
    const itemTotal = product.price * quantity;
    total += itemTotal;

    const item = document.createElement("div");
    item.className = "cart-item";
    item.innerHTML = `
      <img src="${product.imageurl}" alt="${product.title}" width="100" />
      <div class="item-details">
        <h3>${product.title}</h3>
        <p>Category: ${product.category}</p>
        <p>Price: $${product.price}</p>
        <p>
          Quantity:
          <button onclick="decreaseQuantity(${product.id})">➖</button>
          ${quantity}
          <button onclick="increaseQuantity(${product.id})">➕</button>
        </p>
        <p>Total: $${itemTotal}</p>
        <button onclick="removeItem(${product.id})">🗑 Delete</button>
      </div>
      <hr />
    `;
    container.appendChild(item);
}

  document.getElementById("total-price").textContent = total.toFixed(2);
}

// زيادة الكمية
function increaseQuantity(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// تقليل الكمية
function decreaseQuantity(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const index = cart.indexOf(id);
  if (index!== -1) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}
}

// حذف المنتج بالكامل
function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter(itemId => itemId!== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// تأكيد الطلب
function confirmOrder() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    alert("The basket is empty");
    return;
}
  window.location.href = "confirm.html";
}

// تحميل السلة عند فتح الصفحة
document.addEventListener("DOMContentLoaded", renderCart);



function renderFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  const container = document.getElementById("favorite-grid");
  container.innerHTML = "";

  favorites.forEach(id => {
    const product = products.find(p => p.id == id);
    if (!product) return;

    const item = document.createElement("div");
    item.className = "favorite-item";
    item.innerHTML = `
      <img src="${product.imageurl}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <p>Category: ${product.category}</p>
      <button onclick="removeFavorite(${product.id})">❤️</button>
    `;
    container.appendChild(item);
});
}

function removeFavorite(id) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];
  favs = favs.filter(itemId => itemId!== id);
  localStorage.setItem("favorites", JSON.stringify(favs));
  renderFavorites();
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  renderFavorites();
});