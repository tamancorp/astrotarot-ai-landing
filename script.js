// Envío del formulario de contacto vía Formspree (AJAX, sin recargar la página)
(function () {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        form.reset();
        form.hidden = true;
        status.hidden = false;
        status.className = 'form-status form-status-ok';
        status.textContent = '¡Gracias! Recibimos tu mensaje, te contactaremos pronto a tu correo.';
      } else {
        throw new Error('Formspree error');
      }
    } catch {
      status.hidden = false;
      status.className = 'form-status form-status-error';
      status.textContent = 'No se pudo enviar el formulario. Por favor intenta de nuevo en unos minutos.';
      submitBtn.disabled = false;
      submitBtn.textContent = '✉️ Quiero AstroTarot AI';
    }
  });
})();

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
