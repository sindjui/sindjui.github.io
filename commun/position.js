// Position partagée (SafeCopilote, v1) : #lat,lon dans le fragment, jamais envoyé au serveur.
(function () {
  "use strict";

  var PAQUET = "cm.routealerte.mobile";
  var texte = (location.hash || "").slice(1);
  try { texte = decodeURIComponent(texte); } catch (e) { /* % abîmé : le format est vérifié plus bas */ }
  texte = texte.trim();

  if (location.hash) {
    history.replaceState(null, "", location.pathname);
  }

  // Même format que l'application (LienPosition.LienPage) : nombres à point, séparés par une virgule.
  var m = /^(-?\d{1,3}(?:\.\d{1,12})?),(-?\d{1,3}(?:\.\d{1,12})?)$/.exec(texte);
  var lat = m ? Number(m[1]) : NaN;
  var lon = m ? Number(m[2]) : NaN;

  if (!m || !(lat >= -90 && lat <= 90) || !(lon >= -180 && lon <= 180)) {
    document.getElementById("invalide").hidden = false;
    return;
  }

  var pos = m[1] + "," + m[2];
  var osm = "https://www.openstreetmap.org/?mlat=" + m[1] + "&mlon=" + m[2] + "#map=17/" + m[1] + "/" + m[2];

  // Sans SafeCopilote, Chrome ouvre la carte OpenStreetMap à la place.
  document.getElementById("ouvrir").href =
    "intent://position/" + pos +
    "#Intent;scheme=safecopilote;package=" + PAQUET +
    ";S.browser_fallback_url=" + encodeURIComponent(osm) + ";end";
  document.getElementById("osm").href = osm;
  document.getElementById("geo").href = "geo:" + pos + "?q=" + pos;
  document.getElementById("coord").textContent = pos;
  document.getElementById("valide").hidden = false;
})();
