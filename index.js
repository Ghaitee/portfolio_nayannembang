let name = document.querySelector('.name');
let email = document.querySelector('.email');
let message = document.querySelector('.message');
let submitBtn = document.querySelector('.submit-btn');



submitBtn.addEventListener('click', function(event) {
    event.preventDefault();

    if (!name.value || !email.value || !message.value) {
        alert("Please fill in all fields.");
        return;
    }
    
    localStorage.setItem('name', name.value);
    localStorage.setItem('email', email.value);
    localStorage.setItem('message', message.value);
    
    
    window.location.href = 'formpage.html';



});





function project_one(){
   window.location.href = "https://www.google.com";

}

function project_two(){
   window.location.href = "https://www.google.com"; 
}

function project_three(){
   window.location.href = "https://www.google.com"; 
}
function project_four(){
   window.location.href = "https://www.google.com"; 
}
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}


// script.js

let vantaEffect = null;
const toggleBtn = document.getElementById("theme-toggle");

// Function to start Vanta
function startVanta() {
    vantaEffect = VANTA.CLOUDS({
        el: "#vanta",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        skyColor: 0x171a1a
    });
}

// Function to stop Vanta
function stopVanta() {
    if (vantaEffect) {
        vantaEffect.destroy();
        vantaEffect = null;
    }
}

// Default mode (Light = Vanta OFF)
document.body.classList.add("light-mode");

// Toggle button logic
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "☀️ Light";
        startVanta();   // TURN VANTA ON
    } else {
        toggleBtn.textContent = "🌙 Dark";
        stopVanta();    // TURN VANTA OFF
        document.getElementById("vanta").style.background = "white"; // light mode background
    }
});



const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// Create particles



