
document.addEventListener("DOMContentLoaded", () => {
 document.querySelector(".notice")?.remove();
 const slug = document.body.dataset.slug;
 const folder = window.BIBLIOTECA.folders.find(f => f.slug === slug);
 if (!folder) return;
 document.title = folder.name + " | Biblioteca Las Delicias";
 document.getElementById("folderIcon").textContent = iconFor(folder.icon);
 document.getElementById("folderName").textContent = folder.name;
 document.getElementById("folderDescription").textContent = folder.description;
 const link = folder.teraboxUrl;
 const action = document.getElementById("teraboxAction");
 if (link) {
   action.href = link; action.classList.remove("disabled"); action.removeAttribute("aria-disabled");
   action.target = "_blank"; action.rel = "noopener noreferrer";
   action.textContent = link.includes("youtu.be") || link.includes("youtube.com")
     ? "Ver video en YouTube ↗" : "Abrir carpeta en TeraBox ↗";
 } else {
   action.href = "#"; action.classList.add("disabled"); action.setAttribute("aria-disabled","true");
   action.textContent = "Enlace de esta carpeta pendiente";
   action.addEventListener("click", e => e.preventDefault());
 }
});
