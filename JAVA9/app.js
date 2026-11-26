// Hapi 1: përzgjedhja e elementeve
const emri = document.getElementById("emri");
const titulli = document.getElementById("titulli");
const kartela = document.getElementById("kartela");
const mesazhi = document.getElementById("mesazhi");
const perditeso = document.getElementById("perditeso");
const transformo = document.getElementById("transformo");
const animo = document.getElementById("animo");
const rikthe = document.getElementById("rikthe");

const TITULLI_FILLESTAR = "Klubi i fotografisë";

// Hapi 2: përditëso titullin
perditeso.addEventListener("click", () => {
  const teksti = emri.value.trim();
  if (teksti === "") {
    mesazhi.textContent = "Shkruaj emrin e aktivitetit.";
    return;
  }
  titulli.textContent = teksti; // textContent: <em>Art</em> shfaqet si tekst literal
  mesazhi.textContent = "Titulli u përditësua.";
});

// Hapi 3: transformo / kthe
transformo.addEventListener("click", () => {
  const aktive = kartela.classList.toggle("aktive");
  transformo.setAttribute("aria-pressed", String(aktive));
  mesazhi.textContent = aktive ? "Klasa aktive u shtua." : "Klasa aktive u hoq.";
});

// Hapi 4: luaj animacionin
animo.addEventListener("click", () => {
  kartela.classList.add("animuar");
  animo.disabled = true;
  mesazhi.textContent = "Animacioni po luhet.";
});

kartela.addEventListener("animationend", () => {
  kartela.classList.remove("animuar");
  animo.disabled = false;
  mesazhi.textContent = "Animacioni përfundoi; mund ta provosh përsëri.";
});

// Hapi 5: rikthe fillimin
rikthe.addEventListener("click", () => {
  emri.value = TITULLI_FILLESTAR;
  titulli.textContent = TITULLI_FILLESTAR;
  kartela.classList.remove("aktive", "animuar");
  transformo.setAttribute("aria-pressed", "false");
  animo.disabled = false; // animationend nuk ndodh kur animacioni ndërpritet, ndaj riaktivizohet këtu
  mesazhi.textContent = "U rikthye gjendja fillestare.";
});
