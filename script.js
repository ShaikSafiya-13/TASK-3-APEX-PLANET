// ===== To-Do App with LocalStorage =====
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${task} <button onclick="deleteTask(${index})">Delete</button>`;
    taskList.appendChild(li);
  });
}

function addTask() {
  const task = taskInput.value.trim();
  if (task === "") return;
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  loadTasks();
}

function deleteTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

loadTasks();

// ===== Product Listing with Filtering & Sorting =====
const products = [
  { name: "Laptop", category: "electronics", price: 800 },
  { name: "T-Shirt", category: "clothing", price: 20 },
  { name: "Book: JavaScript", category: "books", price: 15 },
  { name: "Headphones", category: "electronics", price: 50 },
  { name: "Jeans", category: "clothing", price: 40 }
];

function displayProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `<h3>${p.name}</h3><p>Category: ${p.category}</p><p>Price: $${p.price}</p>`;
    container.appendChild(div);
  });
}

function filterProducts() {
  const category = document.getElementById("filterCategory").value;
  let filtered = products;
  if (category !== "all") {
    filtered = products.filter(p => p.category === category);
  }
  displayProducts(filtered);
}

function sortProducts() {
  const sortOrder = document.getElementById("sortPrice").value;
  let sorted = [...products];
  sorted.sort((a, b) => sortOrder === "asc" ? a.price - b.price : b.price - a.price);
  displayProducts(sorted);
}

displayProducts(products);

// ===== Contact Form =====
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Message Sent!");
});
