//Preloader Loop
let preloader = document.querySelector('#preloader');
window.addEventListener('load', () => {
  preloader.classList.add('fade-out');
  setTimeout(() => preloader.remove(), 2000);
});

//Typed.JS 
<script src="https://unpkg.com/typed.js@2.1.0/dist/typed.umd.js"></script>
const typed = new Typed('#id', {
  strings : ["Student", "Developer", "Designer"],
  typeSpeed: 100,
  backSpeed: 100, 
  loop: true
});

//Particles.JS
<script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
particlesJS("id", {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: "#333333" }, // single visible color
    shape: { type: "circle", stroke: { width: 0, color: "#000" } },
    opacity: { value: 0.8, random: true },
    size: { value: 4, random: true },
    line_linked: {
      enable: true,
      distance: 160,
      color: "#333333", 
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out"
    }
  },
  interactivity: {
    events: {
      onhover: { enable: false, mode: "grab" },
      onclick: { enable: false, mode: "push" }
    },
  },
  retina_detect: true
});

