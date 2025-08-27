document.addEventListener('DOMContentLoaded', () => {
  const splash1 = document.getElementById('splash1');
  const splash2 = document.getElementById('splash2');

  // Splash 1 (3s) → fade out → show splash 2
  setTimeout(() => {
    splash1.classList.add('hide');
    setTimeout(() => {
      splash1.classList.add('hidden');
      splash2.classList.remove('hidden');
    }, 1000);
  }, 3000);

  // Splash 2 (3s) → fade out → redirect to cake.html
  setTimeout(() => {
    splash2.classList.add('hide');
    setTimeout(() => {
      window.location.href = "cake/cake.html"; // 👈 Redirect here
    }, 1000);
  }, 6000);
});
