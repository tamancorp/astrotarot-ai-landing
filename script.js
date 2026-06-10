// Generar estrellas de fondo de forma aleatoria
(function () {
  const container = document.getElementById('stars');
  if (!container) return;
  const count = 80;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    const size = Math.random() * 2.5 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    frag.appendChild(star);
  }
  container.appendChild(frag);
})();
