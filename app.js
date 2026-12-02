const TCC_PAGES = [
  { title: "01 // TCC SCALING CODE", path: "scaling/scaling.md" },
  { title: "02 // COSMOLOGY ATLAS", path: "cosmology/cosmology.md" },
  { title: "03 // CHRONICLE: PROLOGUE", path: "lore/chronicle.md" },
  { title: "04 // DOSSIER: ZZIFMANND", path: "lore/zzifmannd.md" },
  { title: "05 // DOSSIER: PERJARI & REDCORE", path: "lore/perjari.md" }
];

const params = new URLSearchParams(window.location.search);
const currentFile = params.get("file") || "scaling/scaling.md";

const menuEl = document.getElementById("file-menu");
TCC_PAGES.forEach(page => {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = `reader.html?file=${page.path}`;
  a.textContent = page.title;
  if (page.path === currentFile) a.classList.add("active");
  li.appendChild(a);
  menuEl.appendChild(li);
});

document.getElementById("current-path").textContent = `FILE // ${currentFile}`;

fetch(currentFile)
  .then(res => {
    if (!res.ok) throw new Error("File not found in repository.");
    return res.text();
  })
  .then(md => {
    document.getElementById("markdown-output").innerHTML = marked.parse(md);
  })
  .catch(() => {
    document.getElementById("markdown-output").innerHTML = `
      <h2>SECTOR UNDER CONSTRUCTION</h2>
      <p>File <code>${currentFile}</code> has not been uploaded to the repository yet.</p>
    `;
  });

