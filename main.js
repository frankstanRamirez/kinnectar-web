// ============================================================
// LISTA DE ESPERA
// Pega aquí el endpoint de Formspree (https://formspree.io → New form)
// Ejemplo: "https://formspree.io/f/abcdwxyz"
// ============================================================
const FORM_ENDPOINT = "";

document.querySelectorAll("[data-wl]").forEach((form) => {
  const msg = form.nextElementSibling;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button");
    const email = form.email.value.trim();
    if (!email) return;

    if (!FORM_ENDPOINT) {
      msg.textContent = "(Modo prueba) El formulario todavía no está conectado.";
      msg.className = "fine err";
      return;
    }

    btn.disabled = true;
    const original = btn.textContent;
    btn.textContent = "Enviando…";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ email, origen: "web-kinnectar" }),
      });
      if (!res.ok) throw new Error(res.status);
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
