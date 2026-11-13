// Invitation « personne de confiance » (SafeCopilote, v1). Le code est dans le fragment (#SCCONF1:…) :
// le navigateur ne l'envoie jamais au serveur. Il est effacé de l'adresse (et de l'historique) dès sa lecture.
(function () {
  "use strict";

  var PAQUET = "cm.routealerte.mobile";
  var code = (location.hash || "").slice(1);
  try { code = decodeURIComponent(code); } catch (e) { /* % abîmé : le format est vérifié plus bas */ }
  code = code.trim();

  // Plus de code dans l'adresse affichée ni dans l'historique du navigateur.
  if (location.hash) {
    history.replaceState(null, "", location.pathname);
  }

  // Même format que l'application (AppairageTrajet) : clé de 32 octets + prénom, en base64url.
  if (!/^SCCONF1:[A-Za-z0-9_-]{43,200}$/.test(code)) {
    document.getElementById("invalide").hidden = false;
    return;
  }

  var prenom = "";
  try {
    var b64 = code.slice(8).replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) { b64 += "="; }
    var octets = Uri8(atob(b64));
    prenom = new TextDecoder("utf-8", { fatal: true }).decode(octets.slice(32)).trim().slice(0, 30);
  } catch (e) {
    document.getElementById("invalide").hidden = false;
    return;
  }

  if (prenom) {
    // textContent : le prénom n'est jamais interprété comme du HTML.
    document.getElementById("titre").textContent = prenom + " vous a choisi comme personne de confiance";
  }

  var aide = location.origin + "/aide/";
  document.getElementById("ouvrir").href =
    "intent://invitation/" + code +
    "#Intent;scheme=safecopilote;package=" + PAQUET +
    ";S.browser_fallback_url=" + encodeURIComponent(aide) + ";end";
  document.getElementById("ouvrir2").href = "safecopilote://invitation/" + code;

  document.getElementById("copier").addEventListener("click", function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(function () {
        document.getElementById("copie").hidden = false;
      });
    }
  });

  document.getElementById("valide").hidden = false;

  function Uri8(binaire) {
    var t = new Uint8Array(binaire.length);
    for (var i = 0; i < binaire.length; i++) { t[i] = binaire.charCodeAt(i); }
    return t;
  }
})();
