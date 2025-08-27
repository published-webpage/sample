// Fade-in effect on page load
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

const flames = document.querySelectorAll(".flame, .flame2, .flame3");
const birthdayText = document.querySelector(".text");
let clickedCount = 0; // track clicked candles

flames.forEach(flame => {
  flame.addEventListener("click", () => {
    if (flame.style.opacity !== "0") { // only click if not already clicked
      flame.style.opacity = 0; // blow out this candle
      clickedCount++;

      // After all three candles clicked
      if (clickedCount === flames.length) {
        // Show birthday text
        birthdayText.style.opacity = 1;

        // Wait a bit then fade out page
        setTimeout(() => {
          document.body.classList.add("fade-out");

          // Redirect after fade-out transition (1s)
          setTimeout(() => {
            window.location.href = "env/envelope.html"; // next page
          }, 1000);
        }, 500); // small delay so text is visible before fade-out
      }
    }
  });
});
