document.addEventListener("DOMContentLoaded", () => {
  // Carousel Logic
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const items = document.querySelectorAll(".carousel-item");
  let current = 0;

  function show(index) {
    items.forEach((item, i) => {
      item.classList.toggle("hidden", i !== index);
    });
  }

  prevBtn.addEventListener("click", () => {
    current = (current - 1 + items.length) % items.length;
    show(current);
  });

  nextBtn.addEventListener("click", () => {
    current = (current + 1) % items.length;
    show(current);
  });

  show(current); // Initialize

  const cart = [];
  const productList = document.getElementById("product-list");

  async function fetchData() {
    try {
      const response = await fetch("https://maruf39237.github.io/API/Product.json");
      const products = await response.json();
      renderProducts(products);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  }

  function renderProducts(products) {
    productList.innerHTML = "";
    products.forEach(p => {
      const div = document.createElement("div");
      div.className = "bg-white p-6 rounded-lg shadow-md";
      div.innerHTML = `
        <img src="${p.image}" class="w-[500px] h-[500px] object-cover rounded-lg mb-4 mx-auto" />
        <h3 class="text-xl font-semibold">${p.name}</h3>
        <p class="text-indigo-600">Tk ${p.price}</p>
        <button onclick="addToCart(${p.id})" class="bg-indigo-600 text-white mt-4 px-4 py-2 rounded hover:bg-indigo-700">Add to Cart</button>
      `;
      productList.appendChild(div);
    });

    window.addToCart = function (id) {
      const product = products.find(p => p.id === id);
      cart.push(product);
      updateCart();
    };
  }

  window.removeFromCart = function (index) {
    cart.splice(index, 1);
    updateCart();
  };

  function updateCart() {
    const list = document.getElementById("cart-items");
    list.innerHTML = "";
    let subtotal = 0;

    cart.forEach((item, i) => {
      subtotal += item.price;
      const li = document.createElement("li");
      li.className = "flex justify-between border-b pb-2";
      li.innerHTML = `
        <span>${item.name} - Tk ${item.price}</span>
        <button onclick="removeFromCart(${i})" class="text-red-500 hover:underline">Remove</button>
      `;
      list.appendChild(li);
    });

    const delivery = 500;
    const discount = subtotal * 0.1;
    const total = subtotal + delivery - discount;

    document.getElementById("subtotal").textContent = subtotal;
    document.getElementById("delivery").textContent = delivery;
    document.getElementById("discount").textContent = discount.toFixed(0);
    document.getElementById("total").textContent = total.toFixed(0);
  }

  // Review slider logic with dynamic input
  const reviewTrack = document.getElementById("review-track");
  const reviews = [
    { name: "Sarah", text: "Great furniture and quick delivery!", rating: "⭐️⭐️⭐️⭐️" },
    { name: "Ali", text: "Love the modern designs. Affordable too!", rating: "⭐️⭐️⭐️⭐️⭐️" },
    { name: "Junaid", text: "Highly recommend this shop!", rating: "⭐️⭐️⭐️⭐️" }
  ];

  let reviewIndex = 0;

  function renderReviews() {
    reviewTrack.innerHTML = "";
    reviews.forEach(r => {
      const div = document.createElement("div");
      div.className = "min-w-full text-center";
      div.innerHTML = `"${r.text}" – ${r.name} <br/> <span class="text-yellow-500">${r.rating}</span>`;
      reviewTrack.appendChild(div);
    });
  }
  renderReviews();

  setInterval(() => {
    reviewIndex = (reviewIndex + 1) % reviews.length;
    reviewTrack.style.transform = `translateX(-${reviewIndex * 100}%)`;
  }, 4000);

  document.getElementById("submit-review").addEventListener("click", () => {
    const name = document.getElementById("reviewer-name").value.trim();
    const text = document.getElementById("review-text").value.trim();
    const rating = document.getElementById("review-rating").value;

    if (!name || !text || !rating) {
      alert("Please fill out all fields!");
      return;
    }

    reviews.push({ name, text, rating });
    renderReviews();

    document.getElementById("reviewer-name").value = "";
    document.getElementById("review-text").value = "";
    document.getElementById("review-rating").value = "";
  });

  fetchData();
});
