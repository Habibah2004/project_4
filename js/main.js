const products = [
    {
        id:1,
        title:"Golden Watch",
        p:"Price: $400",
        category: "Category: Watches",
        imageurl: "images/img10.jpg"
    },
    {
        id:2,
        title:"Golden Necklace",
        p:"Price: $450",
        category: "Category: Necklace",
        imageurl: "images/img20.jpg"
    },
    {
        id:3,
        title:"Golden Ring",
        p:"Price: $300",
        category: "Category: Ring",
        imageurl: "images/img62.jpg"
    },
    {
        id:4,
        title:"Silver ring",
        p:"Price: $300",
        category: "Category: Ring",
        imageurl: "images/img58.jpg"
    },
    {
        id:5,
        title:"Golden Bracelet",
        p:"Price: $500",
        category: "Category: Bracelet",
        imageurl: "images/img46.jpg"
    },
    {
        id:6,
        title:"Silver Necklace",
        p:"Price: $450",
        category: "Category: Necklace",
        imageurl: "images/img108.jpg"
    },
    {
        id:7,
        title:"Earrings",
        p:"Price: $250",
        category: "Category: Earrings",
        imageurl: "images/img118.jpg"
    },
    {
        id:8,
        title:"Widding rings",
        p:"Price: $2450",
        category: "Category: rings",
        imageurl: "images/img141.jpg"
    },
    {
        id:9,
        title:"Golden Bangle",
        p:"Price: $400",
        category: "Category: Bangle",
        imageurl: "images/img146.jpg"
    },
  ];
  
  const productList = document.getElementById("product-list");
  
  function renderProducts() {
    productList.innerHTML = "";
    products.forEach(product => {
      const card = document.createElement("div");
      card.className = "product_item card";
      card.setAttribute("data-name", product.title.toLowerCase());
      card.setAttribute("data-category", product.category.replace("Category: ", "").toLowerCase());
  
      card.innerHTML = `
        <img src="${product.imageurl}" alt="${product.title}" />
        <h3>${product.title}</h3>
        <p>${product.p}</p>
        <p>${product.category}</p>
        <button onclick="addToCart(${product.id})">🛒 Add To Cart</button>
        <button onclick="addToFavorite(${product.id})">❤️</button>
      `;
      productList.appendChild(card);
   });
  }
  
  function isLoggedIn() {
    return localStorage.getItem("user");
  }
  
  function addToCart(id) {
    if (!isLoggedIn()) {
      alert("Please login first");
      window.location.href = "register.html";
      return;
  }
  
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }
  
  function addToFavorite(id) {
    if (!isLoggedIn()) {
      alert("Please login first");
      window.location.href = "register.html";
      return;
  }
  
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    favs.push(id);
    localStorage.setItem("favorites", JSON.stringify(favs));
  }
  
  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cart-count").textContent = cart.length;
  }
  
  renderProducts();
  updateCartCount();

  function updateAuthLinks() {
  const authLinks = document.getElementById("auth-links");
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    authLinks.innerHTML = `
      <span>Hi, ${ user.name   }</span>
      <button onclick="logout()"> Logout </button>
    `;
} else {
    authLinks.innerHTML = `
      <a href="login.html">Login </a>
      <a href="register.html"> Create an account</a>
    `;
}
}

function logout() {
  localStorage.removeItem("user");
  alert("Logout Successful");
  window.location.href = "index.html";
}

updateAuthLinks();



function performSearch() {
  const type = document.getElementById("searchType").value;
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const products = document.querySelectorAll(".product_item");

  products.forEach(product => {
    const name = product.getAttribute("data-name").toLowerCase();
    const category = product.getAttribute("data-category").toLowerCase();

   
    let match = false;
    if (type === "product" && name.includes(query)) {
      match = true;
} else if (type === "category" && category.includes(query)) {
      match = true;
}

    product.style.display = match? "block": "none";
});
}

