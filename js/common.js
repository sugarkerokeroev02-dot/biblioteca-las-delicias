
function iconFor(type) {
  const icons = {folder:"📁",video:"🎬",sun:"☀️",map:"🧭",camera:"📷",leaf:"🌿",flame:"🔥",images:"🖼️",lightbulb:"💡",audio:"🎧",palette:"🎨"};
  return icons[type] || "📁";
}
function footer() {
  return `<footer><div class="wrap footer-inner"><div><div class="footer-brand">Institución Educativa Las Delicias</div><div>El Contadero, Nariño · Identidad · Ecología · Liderazgo</div></div><div>Biblioteca digital institucional</div></div></footer>`;
}
function header() {
 return `<div class="topline"></div><header><div class="wrap nav"><a class="brand" href="../index.html"><img src="../assets/escudo-las-delicias.webp" alt="Escudo institucional"><span><strong>Institución Educativa<br>Las Delicias</strong><small>Biblioteca digital</small></span></a><nav class="navlinks"><a href="../index.html">Inicio</a><a href="../index.html#colecciones">Colecciones</a></nav></div></header>`;
}
