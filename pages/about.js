"use strict";

/* ================= REVEAL ANIMATION ================= */
window.addEventListener("load", () => {
  const reveals = document.querySelectorAll(".reveal");
  
  reveals.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("active");
    }, 300 + index * 200);
  });
  
  createDots();
});

/* ================= NAVBAR SCROLL ================= */
const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* ================= ABOUT SLIDER ================= */
let currentSlide = 0;
const slides = document.querySelectorAll(".about-slide");
const totalSlides = slides.length;

function createDots() {
  const dotsContainer = document.getElementById("sliderDots");
  if (!dotsContainer) return;
  
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("span");
    dot.className = "slider-dot" + (i === 0 ? " active" : "");
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
  
  updateButtons();
}

function updateSlides() {
  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === currentSlide);
  });
  
  const dots = document.querySelectorAll(".slider-dot");
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
  
  updateButtons();
}

function updateButtons() {
  const prevBtn = document.querySelector(".slider-btn.prev");
  const nextBtn = document.querySelector(".slider-btn.next");
  
  if (prevBtn) prevBtn.disabled = currentSlide === 0;
  if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;
}

function nextSlide() {
  if (currentSlide < totalSlides - 1) {
    currentSlide++;
    updateSlides();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlides();
  }
}

function goToSlide(index) {
  currentSlide = index;
  updateSlides();
}

/* ================= TEAM SLIDER ================= */
let currentTeamSlide = 0;
const teamCards = document.querySelectorAll(".team-card");
const totalTeamCards = teamCards.length;

function getCardsPerView() {
  return window.innerWidth > 991 ? 3 : 1;
}

function updateTeamSlider() {
  const cardsPerView = getCardsPerView();
  const maxSlide = totalTeamCards - cardsPerView;
  
  if (currentTeamSlide > maxSlide) {
    currentTeamSlide = maxSlide;
  }
  
  const offset = currentTeamSlide * 330;
  teamCards.forEach((card) => {
    card.style.transform = `translateX(-${offset}px)`;
  });
  
  const prevBtn = document.querySelector(".team-nav-btn.prev");
  const nextBtn = document.querySelector(".team-nav-btn.next");
  
  if (prevBtn) prevBtn.style.opacity = currentTeamSlide === 0 ? "0.3" : "1";
  if (nextBtn) nextBtn.style.opacity = currentTeamSlide >= maxSlide ? "0.3" : "1";
}

function nextTeamSlide() {
  const cardsPerView = getCardsPerView();
  const maxSlide = totalTeamCards - cardsPerView;
  
  if (currentTeamSlide < maxSlide) {
    currentTeamSlide++;
    updateTeamSlider();
  }
}

function prevTeamSlide() {
  if (currentTeamSlide > 0) {
    currentTeamSlide--;
    updateTeamSlider();
  }
}

window.addEventListener("resize", () => {
  currentTeamSlide = 0;
  updateTeamSlider();
});

/* ================= USER AREA ================= */
document.addEventListener("DOMContentLoaded", () => {
  const userArea = document.getElementById("userArea");
  const isLogin = localStorage.getItem("isLogin");
  const username = localStorage.getItem("username") || "Guest";

  if (isLogin === "true") {
    userArea.innerHTML = `
      <div class="dropdown">
        <div class="d-flex align-items-center gap-2 user-profile" data-bs-toggle="dropdown" style="cursor:pointer;">
          <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" />
          <span>${username}</span>
        </div>
        <ul class="dropdown-menu dropdown-menu-end" style="background: rgba(0,0,0,0.9); backdrop-filter: blur(10px);">
          <li><a class="dropdown-item" href="#" style="color: white;">Dashboard</a></li>
          <li><button class="dropdown-item" id="logoutBtn" style="color: white;">Logout</button></li>
        </ul>
      </div>
    `;
    
    document.getElementById("logoutBtn").addEventListener("click", logout);
  } else {
    userArea.innerHTML = `<a href="../login.html" class="btn btn-outline-light btn-sm">Login</a>`;
  }
  
  updateButtons();
  updateTeamSlider();
});

/* ================= LOGOUT ================= */
function logout() {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("username");
  window.location.href = "../index.html";
}