console.log("Welcome to Bahar Flower Shop!");
let flower = "Rose";
console.log(flower);
flower = "Tulip";
console.log(flower);
flower = "Sunflower";
console.log(flower);
let price = 100;
price = 150;
console.log(price);
const shopName = "Bahar Flower Shop";
const owner = "Bahar";
let flowerCount = 10;
console.log(shopName);
console.log(owner);
console.log(flowerCount);
let rosePrice = 100;
let tulipPrice = 150;
let totalPrice = rosePrice + tulipPrice;
console.log(totalPrice);
let originalPrice = 200;
let discount = 50;
let finalPrice = originalPrice - discount;
console.log(finalPrice);
let flowerPrice = 100;
let quantity = 3;
let total = flowerPrice * quantity;
console.log(total);
let totalMoney = 300;
flowerCount = 3;
let pricePerFlower = totalMoney / flowerCount;
console.log(pricePerFlower);
let flowers = 10;
let boxes = 3;
let remainingFlowers = flowers % boxes;
console.log(remainingFlowers);
let isTulipMoreExpensive = tulipPrice > rosePrice;
console.log(isTulipMoreExpensive);
if (tulipPrice > 150) {
  console.log("Tulip is expensive!");
} else if (tulipPrice > 100) {
  console.log("Tulip has a medium price!");
} else {
  console.log("Tulip is affordable!");
}
if (tulipPrice === 150) {
  console.log("Tulip price is 150!");
}
if (tulipPrice !== 100) {
  console.log("Tulip price is not 100!");
}
if (tulipPrice >= 150) {
  console.log("Tulip price is at least 150!");
}
if (rosePrice <= 100) {
  console.log("Rose price is affordable!");
}
if (tulipPrice >= 150 && rosePrice <= 100) {
  console.log("Both flower prices are acceptable!");
}
function welcomeCustomer() {
  console.log("Welcome to Bahar Flower Shop!");
}
welcomeCustomer();
document.getElementById("welcome-message").textContent =
  "Welcome to Bahar Flower Shop!";
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
  const isOpen = navLinks.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
});
const flowerButtons = document.querySelectorAll(".flower-button");
const flowerModal = document.getElementById("flower-modal");
const modalImage = document.getElementById("modal-image");
const closeModal = document.getElementById("close-modal");

flowerButtons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    event.preventDefault();

    const imagePath = button.getAttribute("data-image");

    modalImage.src = imagePath;

    flowerModal.classList.add("active");
  });
});

closeModal.addEventListener("click", function () {
  flowerModal.classList.remove("active");
});
flowerModal.addEventListener("click", function (event) {
  if (event.target === flowerModal) {
    flowerModal.classList.remove("active");
  }
});
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("your message has been sent successfully!");
  contactForm.reset();
});
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "Light Mode";
  } else {
    themeToggle.textContent = "Dark Mode";
  }
});
const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});
