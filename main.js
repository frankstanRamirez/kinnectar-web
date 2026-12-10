// ============================================================
// LISTA DE ESPERA — Web3Forms (gratis, rápido, sin backend)
// Los registros llegan al correo con el que se creó la clave
// (horizontecors@gmail.com). Clave: https://web3forms.com
// ============================================================
const WEB3FORMS_KEY = "ea94dd9a-6307-4a17-bfe6-59e7d8d681b1";
const FORM_ENDPOINT = "https://api.web3forms.com/submit";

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
    msg.textContent = "";
    msg.className = "fine";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Kinnectar: nueva familia en la lista de espera",
          from_name: "Web de Kinnectar",
          email,
          Correo: email,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || res.status);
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
