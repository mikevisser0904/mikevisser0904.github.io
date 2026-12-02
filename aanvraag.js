(function () {
  var form = document.getElementById("aanvraag");
  if (!form) return;
  var fout = document.getElementById("fout");
  var keuzes = document.querySelectorAll(".keuzes [data-klus]");

  document.querySelectorAll("[data-klus]").forEach(function (knop) {
    knop.addEventListener("click", function () {
      var tekst = knop.getAttribute("data-klus");
      form.klus.value = tekst;
      keuzes.forEach(function (andere) {
        andere.setAttribute("aria-pressed", andere.getAttribute("data-klus") === tekst ? "true" : "false");
      });
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var naam = form.naam.value.trim();
    var tel = form.telefoon.value.trim();
    var plaats = form.plaats.value.trim();
    var klus = form.klus.value.trim();
    var vak = form.vak.value.trim();
    var cijfers = tel.replace(/\D/g, "");
    if (!naam || cijfers.length < 8 || !plaats || !klus) {
      fout.className = "fout";
      fout.textContent = "Vul je naam, telefoon, plaats en wat er aan de hand is.";
      return;
    }
    var regels = ["Hallo, ik heb een klus."];
    if (vak) regels.push("Vak: " + vak + ".");
    regels.push("Plaats: " + plaats + ".");
    regels.push(/[.!?]$/.test(klus) ? klus : klus + ".");
    regels.push("Ik ben " + naam + ", bel me op " + tel + ".");
    fout.textContent = "WhatsApp opent met je aanvraag. Gebeurt dat niet, bel 06 27362142.";
    fout.className = "fout klaar";
    location.href = "https://wa.me/31627362142?text=" + encodeURIComponent(regels.join(" "));
  });
})();
