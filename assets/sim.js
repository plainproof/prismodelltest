/* Plainproof – stresstest för utvärderingsmodeller.
 * Deterministisk simulering: samma slumpfrö ger samma resultat.
 * Körs helt i webbläsaren (eller i Node för rapportbygget). Inga nätverksanrop. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Sim = factory();
})(this, function () {
  "use strict";

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function uni(r, lo, hi) { return lo + (hi - lo) * r(); }
  function normal(r) {
    var u = 0; while (u === 0) u = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
  }
  function clamp(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }
  function dot(a, b) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }

  var defaults = {
    seed: 20261127,
    n: 10000,
    trap1: {
      roles: [
        { name: "Juniorkonsult", weight: 60, share: 20, cost: 700 },
        { name: "Seniorkonsult", weight: 30, share: 40, cost: 1000 },
        { name: "Expert", weight: 10, share: 40, cost: 1400 }
      ],
      hours: 2000,       // avropade timmar per år
      honestN: 4,        // antal anbud som prissätter efter kostnad
      extra: 10,         // taktikerns påslag i procent utöver ett normalt anbud
      capMult: 2,        // takpris per roll = faktor x marknadskostnad
      floorPct: 80,      // golvpris i varianten "golvpris", procent av marknadskostnad
      volNoise: 0.25     // osäkerhet i verklig fördelning av timmar
    },
    trap2: {
      limit: 500000,     // platågräns: anbud på eller under får full prispoäng
      bidders: 5,
      priceMax: 60,
      qualMax: 40,
      margin: 10         // påslag i procent på kostnad vid prissättning utan platå
    },
    trap3: {
      serious: 3,        // antal seriösa anbud
      priceMax: 60,
      qualMax: 40,
      decoyMin: 50,      // lockbetets lägsta pris i procent av lägsta seriösa pris
      decoyQual: 0,      // lockbetets kvalitetspoäng
      refPrice: 1000000  // referenspris i den absoluta jämförelsemodellen
    }
  };

  /* ------------------------------------------------------------ Fälla 1 */
  // Taktikerns anbud: lägsta möjliga utvärderingspris givet en önskad verklig intäkt.
  function tacticalBid(w, u, c, P, floorMode) {
    var k = c.length, i;
    var target = dot(u, c) * 1.15 * (1 + P.extra / 100);
    var p = [], cap = [];
    for (i = 0; i < k; i++) {
      p.push(floorMode === "floor" ? Math.round(c[i] * P.floorPct / 100) : 1);
      cap.push(Math.round(c[i] * P.capMult));
    }
    var order = [];
    for (i = 0; i < k; i++) if (u[i] > 0) order.push(i);
    order.sort(function (a, b) { return w[a] / u[a] - w[b] / u[b]; });
    var rev = dot(u, p);
    for (var j = 0; j < order.length && rev < target; j++) {
      i = order[j];
      var add = Math.min(cap[i] - p[i], (target - rev) / u[i]);
      if (add > 0) { add = Math.ceil(add); if (p[i] + add > cap[i]) add = cap[i] - p[i]; p[i] += add; rev += add * u[i]; }
    }
    return { prices: p, target: target, revenue: rev, reached: rev >= target - 0.5 };
  }

  // variant: "none" | "floor" (golvpris) | "align" (vikter = förväntad volym)
  function trap1(P, variant, seed, n) {
    var r = rng(seed), roles = P.roles, k = roles.length, i, s;
    var sumW = 0, sumU = 0;
    for (i = 0; i < k; i++) { sumW += roles[i].weight; sumU += roles[i].share; }
    var u = roles.map(function (x) { return x.share / sumU; });
    var w = variant === "align" ? u.slice() : roles.map(function (x) { return x.weight / sumW; });
    var c = roles.map(function (x) { return x.cost; });
    var tb = tacticalBid(w, u, c, P, variant);
    var jT = dot(w, tb.prices);
    var wins = 0, dearer = 0, sumOver = 0, sumOverPct = 0, example = null;
    for (s = 0; s < n; s++) {
      var honest = [], bestJ = Infinity, best = -1;
      for (var h = 0; h < P.honestN; h++) {
        var m = uni(r, 0.05, 0.20), pr = [];
        for (i = 0; i < k; i++) pr.push(Math.round(c[i] * (1 + m) * (1 + uni(r, -0.05, 0.05))));
        var J = dot(w, pr);
        honest.push({ prices: pr, J: J });
        if (J < bestJ) { bestJ = J; best = h; }
      }
      var a = [], sumA = 0;
      for (i = 0; i < k; i++) { var v = Math.max(0.01, u[i] * (1 + P.volNoise * normal(r))); a.push(v); sumA += v; }
      for (i = 0; i < k; i++) a[i] /= sumA;
      if (jT < bestJ) {
        wins++;
        var realT = P.hours * dot(a, tb.prices);
        var realH = P.hours * dot(a, honest[best].prices);
        sumOver += realT - realH;
        sumOverPct += (realT - realH) / realH;
        if (realT > realH) {
          dearer++;
          if (!example) {
            example = {
              actual: a.slice(),
              honest: honest.map(function (x) { return { prices: x.prices, J: x.J, real: P.hours * dot(a, x.prices) }; }),
              bestHonest: best,
              tactical: { prices: tb.prices, J: jT, real: realT }
            };
          }
        }
      }
    }
    return {
      variant: variant, weights: w, shares: u, tactical: tb, tacticalJ: jT,
      winShare: wins / n, dearerShare: dearer / n,
      meanOverpay: wins ? sumOver / wins : 0, meanOverpayPct: wins ? sumOverPct / wins : 0,
      example: example
    };
  }

  /* ------------------------------------------------------------ Fälla 2 */
  function trap2(P, seed, n) {
    var r = rng(seed), T = P.limit, s, b;
    var differ = 0, sumExtra = 0, atLimit = 0, sumBunched = 0, example = null;
    function ptsPlateau(p) { return p <= T ? P.priceMax : P.priceMax * clamp(2 - p / T, 0, 1); }
    function ptsLinear(p) { return P.priceMax * Math.max(0, 2 - p / T); }
    for (s = 0; s < n; s++) {
      var bids = [], wP = -1, wL = -1, bestP = -Infinity, bestL = -Infinity, bunched = 0;
      for (b = 0; b < P.bidders; b++) {
        var rel = uni(r, 0.55, 1.25);
        var cost = T * rel;
        var q = P.qualMax * clamp(0.15 + 0.5 * (rel - 0.55) / 0.7 + uni(r, 0, 0.5), 0, 1);
        var honestPrice = Math.round(cost * (1 + P.margin / 100));
        // Med platå finns ingen anledning att bjuda under gränsen: priset höjs dit.
        var platPrice = honestPrice < T ? T : honestPrice;
        if (honestPrice < T) bunched++;
        var sP = ptsPlateau(platPrice) + q, sL = ptsLinear(honestPrice) + q;
        bids.push({ q: q, honestPrice: honestPrice, platPrice: platPrice, sP: sP, sL: sL });
        if (sP > bestP) { bestP = sP; wP = b; }
        if (sL > bestL) { bestL = sL; wL = b; }
      }
      sumBunched += bunched;
      var extra = bids[wP].platPrice - bids[wL].honestPrice;
      sumExtra += extra;
      if (bids[wP].platPrice === T) atLimit++;
      if (wP !== wL) {
        differ++;
        if (!example && extra > 0) example = { bids: bids, winnerPlateau: wP, winnerLinear: wL, extra: extra };
      }
    }
    return {
      differShare: differ / n, meanExtra: sumExtra / n, meanExtraPct: sumExtra / n / T,
      atLimitShare: atLimit / n, meanBunched: sumBunched / n, example: example
    };
  }

  /* ------------------------------------------------------------ Fälla 3 */
  function trap3(P, seed, n) {
    var r = rng(seed), s, b, g, GRID = 20;
    var flipsRel = 0, flipsAbs = 0, sumRise = 0, example = null;
    function winner(scores) { var w = 0; for (var i = 1; i < scores.length; i++) if (scores[i] > scores[w]) w = i; return w; }
    for (s = 0; s < n; s++) {
      var bids = [], L = Infinity;
      for (b = 0; b < P.serious; b++) {
        var price = Math.round(uni(r, 800000, 1300000) / 1000) * 1000;
        var q = clamp(10 + 20 * (price - 800000) / 500000 + uni(r, 0, 12), 0, P.qualMax);
        bids.push({ price: price, q: q });
        if (price < L) L = price;
      }
      var rel0 = bids.map(function (x) { return P.priceMax * L / x.price + x.q; });
      var abs0 = bids.map(function (x) { return P.priceMax * Math.max(0, 2 - x.price / P.refPrice) + x.q; });
      var w0 = winner(rel0), a0 = winner(abs0);
      var flipped = false;
      for (g = 0; g < GRID && !(flipped); g++) {
        var d = Math.round(L * (P.decoyMin / 100 + (1 - P.decoyMin / 100) * g / GRID));
        var relD = bids.map(function (x) { return P.priceMax * d / x.price + x.q; });
        var decoyScore = P.priceMax + P.decoyQual;
        var w1 = winner(relD);
        if (relD[w1] > decoyScore && w1 !== w0) {
          flipped = true;
          sumRise += bids[w1].price - bids[w0].price;
          if (!example) example = { bids: bids, before: rel0, after: relD, decoyPrice: d, decoyScore: decoyScore, winnerBefore: w0, winnerAfter: w1 };
        }
      }
      if (flipped) flipsRel++;
      // Absolut modell: räkna om poängen med lockbetet på plats och se om ordningen ändras.
      var absD = bids.map(function (x) { return P.priceMax * Math.max(0, 2 - x.price / P.refPrice) + x.q; });
      if (winner(absD) !== a0) flipsAbs++;
    }
    return {
      flipShare: flipsRel / n, flipShareAbs: flipsAbs / n,
      meanRise: flipsRel ? sumRise / flipsRel : 0, example: example
    };
  }

  return { defaults: defaults, trap1: trap1, trap2: trap2, trap3: trap3, rng: rng };
});
