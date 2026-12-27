(() => {
  const photo = document.getElementById("campaign-photo");
  const views = {
    sala: "Sala com a tela inicial do Lume TV Player na televisão e Avengers: Doomsday em destaque",
    "fire-tv": "Captura do Lume TV Player no Fire TV Stick. Prisma ao lado do nome e Avengers: Doomsday em destaque."
  };
  const picks = document.querySelectorAll("[data-screen]");
  for (const button of picks) button.addEventListener("click", () => {
    const name = button.dataset.screen;
    const path = "assets/n7/" + name;
    photo.srcset = `${path}-800.webp 800w, ${path}-1600.webp 1600w`;
    photo.src = path + "-1600.webp";
    photo.alt = views[name];
    picks.forEach(b => b.setAttribute("aria-pressed", String(button === b)));
  });

  const notes = {
    atraso: {values: [120.026,0.333], digits: 3, unit:"s", text:"Soma dos atrasos acima de 83 ms. Quanto menor, melhor."},
    inicio: {values: [605,676], digits: 0, unit:"ms", text:"Tempo até a primeira imagem, com os motores já ligados. Quanto menor, melhor."}
  };
  const metrics = document.querySelectorAll("[data-stat]");
  const bars = document.querySelectorAll(".n7-stat");
  for (const button of metrics) button.addEventListener("click", () => {
    const {values, digits, unit, text} = notes[button.dataset.stat];
    bars.forEach((bar, i) => {
      bar.querySelector("strong").textContent = values[i].toFixed(digits).replace(".", ",")+" "+unit;
      bar.querySelector("i").style.width = (100 * values[i] / Math.max(...values))+"%";
    });
    document.querySelector(".n7-explain").textContent = text;
    metrics.forEach(b=>b.setAttribute("aria-pressed",String(button === b)));
  });

  const guide = document.getElementById("n7-help");
  const trigger = document.querySelector(".n7-guide");
  trigger.addEventListener("click", () => {
    if (typeof guide.showModal !== "function") {
      location.assign(guide.querySelector("img").src);
      return;
    }
    guide.showModal();
  });
  guide.querySelector("button").addEventListener("click", () => guide.close());
  guide.addEventListener("click", e => { if (e.target === guide) guide.close(); });
  guide.addEventListener("close", () => trigger.focus({preventScroll:true}));
})();
