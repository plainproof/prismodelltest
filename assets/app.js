/* Gränssnitt för stresstestet. Läser formulären, kör Sim och ritar resultatet.
 * Ingen data lämnar webbläsaren: inga nätverksanrop, inga kakor, ingen lagring. */
(function () {
  "use strict";
  var REPO = "https://github.com/plainproof/prismodelltest";
  var D = Sim.defaults;

  function $(id) { return document.getElementById(id); }
  function num(id, fallback) { var v = parseFloat($(id).value); return isFinite(v) ? v : fallback; }
  function kr(x) { return Math.round(x).toLocaleString("sv-SE") + " kr"; }
  function n0(x) { return Math.round(x).toLocaleString("sv-SE"); }
  function n1(x) { return x.toLocaleString("sv-SE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  function pct(x) { return (x * 100).toLocaleString("sv-SE", { maximumFractionDigits: 1 }) + " %"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; }); }
  function kpi(value, label, share, cls) {
    var bar = share == null ? "" : '<span class="bar"><i style="width:' + Math.max(0, Math.min(100, share * 100)).toFixed(1) + '%"></i></span>';
    return '<div class="kpi ' + (cls || "") + '"><span class="kpi-value">' + value + '</span><span class="kpi-label">' + label + "</span>" + bar + "</div>";
  }
  function seed() { var s = Math.floor(num("seed", D.seed)); return s > 0 ? s : D.seed; }
  function nextSteps(n) {
    return '<div class="next"><p><strong>Vill du se hela rapporten?</strong> Exempelrapporten för den här fällan visar modellen, alla tre varianterna, motexemplet och rättsläget – i den form fullversionen levererar för din egen prisbilaga.</p>' +
      '<p class="actions"><a class="btn" href="' + REPO + "/blob/main/rapporter/falla-" + n + '.md" rel="noopener noreferrer">Öppna exempelrapporten</a> ' +
      '<a class="btn ghost" href="pris.html">Fullversionen: pris och innehåll</a></p></div>';
  }

  /* ---------------------------------------------------------- Fälla 1 */
  function run1() {
    var P = JSON.parse(JSON.stringify(D.trap1)), i;
    for (i = 0; i < 3; i++) {
      P.roles[i].weight = Math.max(0, num("t1w" + i, P.roles[i].weight));
      P.roles[i].share = Math.max(0, num("t1u" + i, P.roles[i].share));
      P.roles[i].cost = Math.max(1, num("t1c" + i, P.roles[i].cost));
    }
    P.hours = Math.max(1, num("t1hours", P.hours));
    P.extra = Math.max(0, num("t1extra", P.extra));
    P.capMult = Math.max(1, num("t1cap", P.capMult));
    var sumW = P.roles[0].weight + P.roles[1].weight + P.roles[2].weight;
    var sumU = P.roles[0].share + P.roles[1].share + P.roles[2].share;
    if (sumW <= 0 || sumU <= 0) { $("t1out").innerHTML = '<p class="note warn">Vikterna och volymandelarna måste vara större än noll.</p>'; return; }
    var s = seed();
    var res = { none: Sim.trap1(P, "none", s, D.n), floor: Sim.trap1(P, "floor", s, D.n), align: Sim.trap1(P, "align", s, D.n) };
    var r = res.none, h = "";
    h += "<h3>Resultat: " + n0(D.n) + " scenarier</h3>";
    h += '<div class="kpis">' +
      kpi(pct(r.winShare), "av scenarierna vinner det taktiska anbudet", r.winShare, r.winShare > 0.05 ? "bad" : "ok") +
      kpi(pct(r.dearerShare), "av scenarierna vinner det <em>och</em> blir dyrare än bästa kostnadsbaserade anbud", r.dearerShare, r.dearerShare > 0.05 ? "bad" : "ok") +
      kpi(r.winShare ? kr(r.meanOverpay) : "–", "merkostnad per år i snitt när det vinner" + (r.winShare ? " (" + pct(r.meanOverpayPct) + ")" : ""), null, r.meanOverpay > 0 ? "bad" : "ok") +
      "</div>";
    h += "<p>Det taktiska anbudet tar samma betalt som ett normalt anbud plus " + n0(P.extra) + " % – men lägger pengarna på de roller som väger lätt i utvärderingen och används mycket i verkligheten.</p>";
    h += '<div class="tablewrap"><table><thead><tr><th>Roll</th><th class="num">Vikt i utvärderingen</th><th class="num">Förväntad andel av timmarna</th><th class="num">Marknadskostnad</th><th class="num">Taktiskt timpris</th></tr></thead><tbody>';
    for (i = 0; i < 3; i++) {
      h += "<tr><td>" + esc(P.roles[i].name) + '</td><td class="num">' + pct(r.weights[i]) + '</td><td class="num">' + pct(r.shares[i]) + '</td><td class="num">' + kr(P.roles[i].cost) + '</td><td class="num"><strong>' + kr(r.tactical.prices[i]) + "</strong></td></tr>";
    }
    h += "</tbody></table></div>";
    if (!r.tactical.reached) h += '<p class="small">Takpriset hindrar taktikern från att nå hela sitt intäktsmål; anbudet ovan är det bästa som går inom taket.</p>';

    h += "<h3>Tre varianter av samma upphandling</h3>";
    h += '<div class="tablewrap"><table><thead><tr><th>Variant</th><th class="num">Taktikern vinner</th><th class="num">Vinner och blir dyrare</th><th class="num">Merkostnad per år i snitt</th><th>Rättsläge</th></tr></thead><tbody>';
    var rows = [
      ["none", "Som annonserad (lägsta tillåtna timpris 1 kr)", "Ett nollgolv är tillåtet: negativa delpriser får förbjudas (HFD 2023 ref. 7)."],
      ["floor", "Golvpris: " + n0(P.floorPct) + " % av marknadskostnaden", "<strong>Underkänt i princip</strong> (HFD 2018 ref. 50). Visas för att golvet dessutom inte löser problemet."],
      ["align", "Vikterna sätts lika med förväntad volym", "Ingen rättslig invändning känd: modellen speglar det som faktiskt ska avropas."]
    ];
    rows.forEach(function (row) {
      var x = res[row[0]];
      h += '<tr class="' + (x.dearerShare > 0.05 ? "hit" : "fair") + '"><td>' + row[1] + '</td><td class="num">' + pct(x.winShare) + '</td><td class="num">' + pct(x.dearerShare) + '</td><td class="num">' + (x.winShare ? kr(x.meanOverpay) : "–") + "</td><td>" + row[2] + "</td></tr>";
    });
    h += "</tbody></table></div>";

    if (r.example) {
      var e = r.example;
      h += "<h3>Motexempel (ett av scenarierna)</h3>";
      h += "<p>Verklig fördelning av timmarna i scenariot: " + P.roles.map(function (x, j) { return esc(x.name) + " " + pct(e.actual[j]); }).join(", ") + ".</p>";
      h += '<div class="tablewrap"><table><thead><tr><th>Anbud</th>' + P.roles.map(function (x) { return '<th class="num">' + esc(x.name) + "</th>"; }).join("") + '<th class="num">Utvärderingspris</th><th class="num">Verklig kostnad per år</th></tr></thead><tbody>';
      e.honest.forEach(function (b, j) {
        h += "<tr" + (j === e.bestHonest ? ' class="fair"' : "") + "><td>Kostnadsbaserat " + (j + 1) + (j === e.bestHonest ? " (bäst)" : "") + "</td>" + b.prices.map(function (p) { return '<td class="num">' + kr(p) + "</td>"; }).join("") + '<td class="num">' + n1(b.J) + '</td><td class="num">' + kr(b.real) + "</td></tr>";
      });
      h += '<tr class="hit"><td><strong>Taktiskt (vinner)</strong></td>' + e.tactical.prices.map(function (p) { return '<td class="num">' + kr(p) + "</td>"; }).join("") + '<td class="num"><strong>' + n1(e.tactical.J) + '</strong></td><td class="num"><strong>' + kr(e.tactical.real) + "</strong></td></tr>";
      h += "</tbody></table></div>";
      h += "<p>Lägst utvärderingspris vinner. Det taktiska anbudet ser billigast ut och kostar " + kr(e.tactical.real - e.honest[e.bestHonest].real) + " mer per år än det bästa kostnadsbaserade.</p>";
    }
    h += nextSteps(1);
    $("t1out").innerHTML = h;
    $("t1out").hidden = false;
  }

  /* ---------------------------------------------------------- Fälla 2 */
  function run2() {
    var P = JSON.parse(JSON.stringify(D.trap2));
    P.limit = Math.max(1000, num("t2limit", P.limit));
    P.bidders = Math.max(2, Math.min(12, Math.floor(num("t2bidders", P.bidders))));
    P.margin = Math.max(0, num("t2margin", P.margin));
    var r = Sim.trap2(P, seed(), D.n), h = "";
    h += "<h3>Resultat: " + n0(D.n) + " scenarier</h3>";
    h += '<div class="kpis">' +
      kpi(pct(r.differShare), "av scenarierna vinner ett annat anbud än utan platå", r.differShare, r.differShare > 0.05 ? "bad" : "ok") +
      kpi(kr(r.meanExtra), "högre vinnande pris i snitt (" + pct(r.meanExtraPct) + " av platågränsen)", null, r.meanExtra > 0 ? "bad" : "ok") +
      kpi(pct(r.atLimitShare), "av scenarierna vinner ett anbud på exakt platågränsen – kvaliteten avgör ensam", r.atLimitShare, r.atLimitShare > 0.05 ? "bad" : "ok") +
      "</div>";
    h += "<p>I snitt lägger " + n1(r.meanBunched) + " av " + P.bidders + " anbudsgivare sitt pris exakt på " + kr(P.limit) + ", fast de hade kunnat gå lägre. Under gränsen ger ett lägre pris inga fler poäng, så ingen har skäl att bjuda det.</p>";
    if (r.example) {
      var e = r.example;
      h += "<h3>Motexempel (ett av scenarierna)</h3>";
      h += '<div class="tablewrap"><table><thead><tr><th>Anbud</th><th class="num">Kvalitetspoäng</th><th class="num">Pris utan platå</th><th class="num">Totalpoäng utan platå</th><th class="num">Pris med platå</th><th class="num">Totalpoäng med platå</th></tr></thead><tbody>';
      e.bids.forEach(function (b, j) {
        var cls = j === e.winnerPlateau ? "hit" : (j === e.winnerLinear ? "fair" : "");
        var tag = j === e.winnerPlateau ? " (vinner med platå)" : (j === e.winnerLinear ? " (vinner utan platå)" : "");
        h += '<tr class="' + cls + '"><td>Anbud ' + (j + 1) + tag + '</td><td class="num">' + n1(b.q) + '</td><td class="num">' + kr(b.honestPrice) + '</td><td class="num">' + n1(b.sL) + '</td><td class="num">' + kr(b.platPrice) + '</td><td class="num">' + n1(b.sP) + "</td></tr>";
      });
      h += "</tbody></table></div>";
      h += "<p>Med platån betalar beställaren " + kr(e.extra) + " mer i det här scenariot.</p>";
    }
    h += '<p><strong>Rättsläge:</strong> en utvärderingsmodell där alla anbud på eller under en viss nivå får samma prispoäng är inte förenlig med regelverket (HFD 2022 ref. 41). Priset får inte sluta påverka utvärderingen under en viss nivå.</p>';
    h += nextSteps(2);
    $("t2out").innerHTML = h;
    $("t2out").hidden = false;
  }

  /* ---------------------------------------------------------- Fälla 3 */
  function run3() {
    var P = JSON.parse(JSON.stringify(D.trap3));
    P.serious = Math.max(2, Math.min(8, Math.floor(num("t3serious", P.serious))));
    P.decoyMin = Math.max(10, Math.min(99, num("t3min", P.decoyMin)));
    P.decoyQual = Math.max(0, Math.min(P.qualMax, num("t3qual", P.decoyQual)));
    var r = Sim.trap3(P, seed(), D.n), h = "";
    h += "<h3>Resultat: " + n0(D.n) + " scenarier</h3>";
    h += '<div class="kpis">' +
      kpi(pct(r.flipShare), "av scenarierna kan ett lockbete byta vinnare i den relativa modellen", r.flipShare, r.flipShare > 0.05 ? "bad" : "ok") +
      kpi(r.flipShare ? kr(r.meanRise) : "–", "dyrare vinnande anbud i snitt när vinnaren byts", null, r.meanRise > 0 ? "bad" : "ok") +
      kpi(pct(r.flipShareAbs), "i en absolut modell (poängen beror inte på andras priser)", r.flipShareAbs, "ok") +
      "</div>";
    h += "<p>Lockbetet vinner aldrig själv. Det räcker att det finns med i utvärderingen: ett lägre lägstapris krymper prisskillnaden mellan de seriösa anbuden, och då väger kvalitetspoängen tyngre.</p>";
    if (r.example) {
      var e = r.example;
      h += "<h3>Motexempel (ett av scenarierna)</h3>";
      h += '<div class="tablewrap"><table><thead><tr><th>Anbud</th><th class="num">Pris</th><th class="num">Kvalitetspoäng</th><th class="num">Totalpoäng utan lockbete</th><th class="num">Totalpoäng med lockbete</th></tr></thead><tbody>';
      e.bids.forEach(function (b, j) {
        var cls = j === e.winnerAfter ? "hit" : (j === e.winnerBefore ? "fair" : "");
        var tag = j === e.winnerAfter ? " (vinner med lockbete)" : (j === e.winnerBefore ? " (vinner utan lockbete)" : "");
        h += '<tr class="' + cls + '"><td>Anbud ' + (j + 1) + tag + '</td><td class="num">' + kr(b.price) + '</td><td class="num">' + n1(b.q) + '</td><td class="num">' + n1(e.before[j]) + '</td><td class="num">' + n1(e.after[j]) + "</td></tr>";
      });
      h += '<tr><td>Lockbete</td><td class="num">' + kr(e.decoyPrice) + '</td><td class="num">' + n1(P.decoyQual) + '</td><td class="num">–</td><td class="num">' + n1(e.decoyScore) + "</td></tr>";
      h += "</tbody></table></div>";
      h += "<p>Beställaren betalar " + kr(e.bids[e.winnerAfter].price - e.bids[e.winnerBefore].price) + " mer, utan att något av de seriösa anbuden har ändrats.</p>";
    }
    h += '<p><strong>Rättsläge:</strong> det här är en matematisk egenskap hos relativa modeller, inte en fråga som de fyra avgörandena på sidan <a href="om.html">Rättsläge och metod</a> tar ställning till. Vi påstår inte att modellen är otillåten.</p>';
    h += nextSteps(3);
    $("t3out").innerHTML = h;
    $("t3out").hidden = false;
  }

  /* ---------------------------------------------------------- Flikar */
  function show(n) {
    for (var i = 1; i <= 3; i++) {
      $("panel" + i).hidden = i !== n;
      $("tab" + i).setAttribute("aria-selected", i === n ? "true" : "false");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("seed").value = D.seed;
    [1, 2, 3].forEach(function (n) { $("tab" + n).addEventListener("click", function () { show(n); }); });
    $("run1").addEventListener("click", run1);
    $("run2").addEventListener("click", run2);
    $("run3").addEventListener("click", run3);
    show(1);
  });
})();
