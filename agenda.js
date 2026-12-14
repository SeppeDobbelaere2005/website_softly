const INSCHRIJVEN_LINK =
  "https://www.cm.be/nl/toepassingen/cm-gezondheidsacademie#/?keywords=Babymassage";

const lijst = document.getElementById("agenda-lijst");
const leeg = document.getElementById("agenda-leeg");

const vandaag = new Date();
vandaag.setHours(0, 0, 0, 0);

const komend = workshops
  .map((w) => ({ ...w, datumObject: new Date(w.datum + "T00:00:00") }))
  .filter((w) => !isNaN(w.datumObject) && w.datumObject >= vandaag)
  .sort((a, b) => a.datumObject - b.datumObject);

if (komend.length > 0) {
  leeg.hidden = true;

  komend.forEach((w) => {
    const li = document.createElement("li");
    li.className = "agenda-item";

    const datum = document.createElement("div");
    datum.className = "agenda-datum";
    datum.textContent = w.datumObject.toLocaleDateString("nl-BE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const info = document.createElement("div");
    info.className = "agenda-info";

    const titel = document.createElement("strong");
    titel.textContent = w.titel;
    info.appendChild(titel);

    [w.plaats, w.adres, [w.uur, w.prijs].filter(Boolean).join(" · ")]
      .filter(Boolean)
      .forEach((regel) => {
        info.appendChild(document.createElement("br"));
        info.appendChild(document.createTextNode(regel));
      });

    const knop = document.createElement("a");
    knop.className = "knop";
    knop.href = w.link || INSCHRIJVEN_LINK;
    knop.target = "_blank";
    knop.rel = "noopener";
    knop.textContent = "Inschrijven via CM";

    li.appendChild(datum);
    li.appendChild(info);
    li.appendChild(knop);
    lijst.appendChild(li);
  });
}