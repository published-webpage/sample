// Add click functionality to make card stay on top permanently
const container = document.querySelector('.container');
const card = document.querySelector('.card');

// On click, add class to keep card on top
card.addEventListener('click', () => {
  container.classList.add('clicked');
  card.style.zIndex = 100; // ensure card stays on top
});
