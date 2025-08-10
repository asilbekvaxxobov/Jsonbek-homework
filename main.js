const listEl = document.querySelector(".cards-list");
const categorySelect = document.querySelector("#category");

const BASE_URL = "https://jsonbek.uz/api/products?style=";

async function getData(category = "comedy") {
  try {
    listEl.innerHTML = ''; 
    let response = await fetch(BASE_URL + category);
    if (!response.ok) {
      throw new Error("Xatolik bor: " + response.status);
    }
    let data = await response.json();
    updateUI(data);
    return data;
  } catch (error) {
    console.error(error);
    return error.message;
  }
}

function updateUI(products) {
  products.forEach((product) => {
    const li = document.createElement("li");
    li.classList.add("cards-item", "bg-white", "p-4", "rounded-lg", "shadow-md", "flex", "flex-col", "items-center", "gap-2");

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;
    img.classList.add("w-full", "h-48", "object-cover", "rounded-md");

    const title = document.createElement("h2");
    title.textContent = product.title;
    title.classList.add("text-xl", "font-semibold", "text-gray-800");

    const price = document.createElement("span");
    price.style.fontWeight = "bold";
    price.textContent = product.price + " so'm";
    price.classList.add("text-lg", "text-green-600");

    const desc = document.createElement("p");
    desc.textContent = product.description;
    desc.classList.add("text-gray-600", "text-sm", "text-center");

    const available = document.createElement("h4");
    available.textContent = product.available ? "Omborda bor" : "Mavjud emas";
    available.classList.add("text-sm", "font-medium", product.available ? "text-blue-500" : "text-red-500");

    li.append(img, title, desc, available, price);
    listEl.append(li);
  });
}


categorySelect.addEventListener("change", (e) => {
  getData(e.target.value);
});

getData();