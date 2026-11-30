const surprises = [
  { title: "Un recordatorio", type: "♡", message: "Hanny, mereces cosas bonitas, días tranquilos y muchísimas razones para sonreír. No olvides lo especial que eres." },
  { title: "Una razón para sonreír", type: "✧", message: "Hoy tu misión es regalarte un momento feliz: pon tu canción favorita y disfruta este ratito solo para ti." },
  { title: "Un pequeño premio", type: "🎁", message: "¡Vale por tu snack, postre o bebida favorita! Elige algo que se te antoje y disfrútalo." },
  { title: "Un cumplido", type: "♡", message: "Tu forma de ser hace que los momentos sencillos puedan convertirse en recuerdos muy bonitos." },
  { title: "Plan especial", type: "✦", message: "Actividad de hoy: elegir una película para ver juntos y preparar algo rico para compartir." },
  { title: "Una pausa para ti", type: "☕", message: "Regálate diez minutos sin prisas. Respira, descansa y recuerda que también mereces que te consientan." },
  { title: "Un deseo", type: "☆", message: "Deseo que esta semana te traiga buenas noticias, tranquilidad y pequeñas sorpresas que te alegren el corazón." },
  { title: "Vale por un abrazo", type: "♡", message: "Canjeable por un abrazo largo la próxima vez que estemos juntos. Sin fecha de caducidad." },
  { title: "Reto divertido", type: "✧", message: "Mándame una foto de algo que hoy te haya hecho sonreír. Quiero conocer esos pequeños detalles de tu día." },
  { title: "Un recuerdo", type: "❦", message: "Piensa en uno de tus recuerdos favoritos. Hoy quiero escucharlo y saber qué lo hace tan especial para ti." },
  { title: "Día de música", type: "♫", message: "Elige una canción que describa cómo te sientes hoy. Después intercambiamos canciones y contamos por qué las elegimos." },
  { title: "Un detalle dulce", type: "🍓", message: "¡Premio! Hoy toca algo dulce. Puede ser tu postre favorito o algo rico preparado en casa." },
  { title: "Una cita pendiente", type: "✦", message: "Tenemos una cita pendiente: caminar sin prisa, platicar de todo y disfrutar el tiempo juntos." },
  { title: "Una nota bonita", type: "♡", message: "No necesitas tener un día perfecto para ser increíble. También hay belleza en los días normales." },
  { title: "Noche acogedora", type: "☾", message: "Actividad: una noche de película, cobija y algo rico. Tú eliges la película." },
  { title: "Un deseo para ti", type: "☆", message: "Ojalá nunca te falten motivos para creer en ti, personas que te valoren y momentos que te hagan sentir en paz." },
  { title: "Vale por elegir", type: "🎀", message: "Hoy tú eliges el plan: paseo, película, juego o simplemente conversar. Lo importante es compartirlo." },
  { title: "Un mini desafío", type: "✧", message: "Escribe tres cosas pequeñas que te hayan hecho feliz últimamente. ¡A veces lo bonito está en los detalles!" },
  { title: "Un cumplido más", type: "♡", message: "Tu presencia importa. Gracias por compartir tu tiempo, tus ideas y tus ocurrencias con quienes te quieren." },
  { title: "Un paseo", type: "❦", message: "Actividad: salir a caminar y encontrar algo bonito que normalmente pasaría desapercibido. Si quieres, lo hacemos juntos." },
  { title: "Un regalo de tiempo", type: "🎁", message: "Vale por una tarde para hacer algo que te guste. Sin prisas y con toda la atención puesta en disfrutar." },
  { title: "Una pregunta especial", type: "✉", message: "¿Qué lugar te gustaría conocer algún día? Cuéntame por qué y podemos empezar a imaginar ese plan." },
  { title: "Casi al final", type: "♡", message: "Gracias por llegar hasta aquí. Espero que estas pequeñas sorpresas hayan hecho tus días un poquito más bonitos." },
  { title: "La sorpresa final", type: "💗", message: "Hanny: este calendario termina, pero los detalles bonitos no tienen por qué hacerlo. Gracias por ser parte de tantos momentos especiales. Me gustaría seguir creando recuerdos, aprendiendo y compartiendo nuevas aventuras contigo. ¡Te quiero!" }
];

const grid = document.getElementById("calendar-grid");
const modal = document.getElementById("surprise-modal");
const opened = new Set(JSON.parse(localStorage.getItem("hanny-opened-days") || "[]"));
let activeDay = null;

function updateProgress() {
  const count = opened.size;
  document.getElementById("progress-copy").textContent = `Has descubierto ${count} de 24 sorpresas`;
  document.getElementById("progress-fill").style.width = `${(count / 24) * 100}%`;
  document.getElementById("progress-track").setAttribute("aria-valuenow", String(count));
}

function getAvailableDay() {
  const today = new Date();
  // El calendario corresponde al 1–24 de diciembre de cada año.
  return today.getMonth() === 11 ? Math.min(today.getDate(), 24) : 0;
}

function openSurprise(day) {
  if (day > getAvailableDay()) return;
  activeDay = day;
  const surprise = surprises[day - 1];
  document.getElementById("modal-day").textContent = `DÍA ${day}`;
  document.getElementById("modal-title").textContent = surprise.title;
  document.getElementById("modal-message").textContent = surprise.message;
  modal.classList.add("visible");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("close-modal").focus();
}

function closeSurprise() {
  modal.classList.remove("visible");
  modal.setAttribute("aria-hidden", "true");
  activeDay = null;
}

surprises.forEach((surprise, index) => {
  const day = index + 1;
  const button = document.createElement("button");
  const isAvailable = day <= getAvailableDay();
  button.className = `door${opened.has(day) ? " opened" : ""}${isAvailable ? "" : " locked"}`;
  button.type = "button";
  button.disabled = !isAvailable;
  button.setAttribute("aria-label", isAvailable
    ? `Abrir sorpresa del día ${day}`
    : `Día ${day} bloqueado hasta el ${day} de diciembre`);
  button.title = isAvailable ? `Abrir día ${day}` : `Disponible el ${day} de diciembre`;
  button.innerHTML = isAvailable
    ? `<span class="door-icon">${surprise.type}</span><span class="door-number">${String(day).padStart(2, "0")}</span><span class="door-hint">Descubrir</span>`
    : `<span class="door-icon">🔒</span><span class="door-number">${String(day).padStart(2, "0")}</span><span class="door-hint">Día ${day} · bloqueado</span>`;
  button.addEventListener("click", () => openSurprise(day));
  grid.appendChild(button);
});

document.getElementById("done-button").addEventListener("click", () => {
  if (activeDay !== null) {
    opened.add(activeDay);
    localStorage.setItem("hanny-opened-days", JSON.stringify([...opened]));
    const button = grid.children[activeDay - 1];
    button.classList.add("opened");
    updateProgress();
  }
  closeSurprise();
});

document.getElementById("close-modal").addEventListener("click", closeSurprise);
modal.addEventListener("click", event => {
  if (event.target.dataset.close === "true") closeSurprise();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("visible")) closeSurprise();
});

updateProgress();
