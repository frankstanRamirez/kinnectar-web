// ============================================================
// LISTA DE ESPERA
// Igual que la web de HorizonCors: FormSubmit (gratis, sin backend).
// Los correos llegan a este Gmail. La PRIMERA vez que alguien se
// registre, FormSubmit manda un correo de "Activate form" a esa
// bandeja: hay que darle clic una sola vez para activarlo.
// ============================================================
const CONTACT_EMAIL = "horizontecors@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

document.querySelectorAll("[data-wl]").forEach((form) => {
  const msg = form.nextElementSibling;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button");
    const email = form.email.value.trim();
    if (!email) return;

    btn.disabled = true;
    const original = btn.textContent;
    btn.textContent = "Enviando…";
    msg.textContent = "Puede tardar unos segundos, no cierres la página.";
    msg.className = "fine";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          _subject: "Kinnectar: nueva familia en la lista de espera",
          _template: "table",
          _captcha: "false",
          Correo: email,
          Origen: "Web de Kinnectar",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === "false") throw new Error(data.message || res.status);
      form.reset();
      msg.textContent = "¡Listo! Te avisaremos cuando Kinnectar esté disponible.";
      msg.className = "fine ok";
    } catch (err) {
      msg.textContent = "No se pudo enviar. Inténtalo de nuevo en un momento.";
      msg.className = "fine err";
    } finally {
      btn.disabled = false;
      btn.textContent = original;
    }
  });
});

// Menú móvil
const burger = document.getElementById("burger");
const links = document.getElementById("links");
if (burger) {
  burger.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
}
