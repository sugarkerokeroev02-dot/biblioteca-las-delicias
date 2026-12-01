
document.addEventListener("DOMContentLoaded", () => {
 const grid = document.getElementById("folderGrid");
 const input = document.getElementById("searchInput");
 const empty = document.getElementById("emptyState");
 function render(query="") {
   const q = query.toLocaleLowerCase("es");
   const items = window.BIBLIOTECA.folders.filter(f => (f.name+" "+f.description).toLocaleLowerCase("es").includes(q));
   grid.innerHTML = items.map(f => `<a class="folder-card" href="secciones/${f.slug}.html">
     <div class="folder-icon">${iconFor(f.icon)}</div><h3>${f.name}</h3><p>${f.description}</p>
     <div class="card-bottom"><span>Explorar sección</span><span>→</span></div></a>`).join("");
   empty.style.display = items.length ? "none" : "block";
 }
 render();
 input.addEventListener("input", e => render(e.target.value));
});
