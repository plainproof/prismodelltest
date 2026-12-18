> **Viktigt:** Matematiskt analysstöd med påhittade exempel – inte juridisk rådgivning. Ni ansvarar själva för er upphandling och för att kontrollera rättsläget.

# Exempelrapport, fälla 1: timpriser med fel vikter

Exempelrapport från [stresstestet för utvärderingsmodeller](https://plainproof.github.io/prismodelltest/). Så här ser en rapport ut; fullversionen gör samma sak på er egen prisbilaga. Alla tal är påhittade.

| | |
| --- | --- |
| Scenarier | 10 000 |
| Slumpfrö | 20261127 (samma frö ger samma resultat) |
| Version | 0.1, byggd 2026-11-27 |

## Sammanfattning

Det taktiska anbudet vinner i **100 %** av scenarierna. I **92,7 %** vinner det och blir dyrare än det bästa kostnadsbaserade anbudet, i snitt **408 091 kr per år** (16,9 %). Ett golvpris ändrar nästan ingenting och är dessutom underkänt i princip. Sätts vikterna lika med förväntad volym vinner det taktiska anbudet i 0 % av scenarierna.

## Modellen

Ramavtal för konsulttjänster, 2 000 avropade timmar per år. Utvärderingspris = summan av vikt × timpris. Lägst utvärderingspris vinner. Lägsta tillåtna timpris är 1 kr och takpriset är 2 gånger marknadskostnaden.

| Roll | Vikt i utvärderingen | Förväntad andel av timmarna | Marknadskostnad | Taktiskt timpris |
| --- | ---: | ---: | ---: | ---: |
| Juniorkonsult | 60 % | 20 % | 700 kr | **1 kr** |
| Seniorkonsult | 30 % | 40 % | 1 000 kr | **679 kr** |
| Expert | 10 % | 40 % | 1 400 kr | **2 800 kr** |

Det taktiska anbudet tar samma betalt som ett normalt anbud plus 10 %, men lägger pengarna på de roller som väger lätt i utvärderingen och används mycket. 4 övriga anbud prissätter efter kostnad med 5–20 % påslag. Den verkliga fördelningen av timmar varierar kring den förväntade.

## Tre varianter av samma upphandling

| Variant | Taktikern vinner | Vinner och blir dyrare | Merkostnad per år i snitt | Rättsläge |
| --- | ---: | ---: | ---: | --- |
| Som annonserad (lägsta timpris 1 kr) | 100 % | 92,7 % | 408 091 kr | Ett nollgolv är tillåtet: negativa delpriser får förbjudas ([HFD 2023 ref. 7](https://lagen.nu/dom/hfd/2023:7)) |
| Golvpris 80 % av marknadskostnaden | 100 % | 98,2 % | 410 102 kr | **Underkänt i princip** ([HFD 2018 ref. 50](https://lagen.nu/dom/hfd/2018:50)) |
| Vikterna lika med förväntad volym | 0 % | 0 % | – | Ingen rättslig invändning känd |

## Motexempel

Verklig fördelning av timmarna i scenariot: Juniorkonsult 24,5 %, Seniorkonsult 41,3 %, Expert 34,2 %.

| Anbud | Juniorkonsult | Seniorkonsult | Expert | Utvärderingspris | Verklig kostnad per år |
| --- | ---: | ---: | ---: | ---: | ---: |
| Kostnadsbaserat 1 | 765 kr | 1 150 kr | 1 631 kr | 967,1 | 2 440 380 kr |
| Kostnadsbaserat 2 | 784 kr | 1 034 kr | 1 487 kr | 929,3 | 2 255 345 kr |
| Kostnadsbaserat 3 (bäst) | 724 kr | 1 054 kr | 1 458 kr | 896,4 | 2 222 660 kr |
| Kostnadsbaserat 4 | 767 kr | 1 074 kr | 1 529 kr | 935,3 | 2 308 799 kr |
| **Taktiskt (vinner)** | 1 kr | 679 kr | 2 800 kr | **484,3** | **2 476 374 kr** |

Det taktiska anbudet ser billigast ut och kostar 253 714 kr mer per år än det bästa kostnadsbaserade.

## Vad ni kan göra

1. Sätt vikterna efter den volym ni faktiskt räknar med att avropa, och skriv ut volymantagandet i underlaget.
2. Förbjud negativa delpriser om ni vill ha ett nollgolv. Det är godkänt.
3. Använd inte ett golvpris. Det är underkänt i princip och hjälper inte.
4. Ett krav på prisrelation mellan mängdintervall har godkänts i ett annat sammanhang ([HFD 2020 ref. 24](https://lagen.nu/dom/hfd/2020:24)). Om något liknande går att använda mellan roller är en juridisk fråga som den här rapporten inte besvarar.

---

**Kör själv med egna tal:** [öppna stresstestet](https://plainproof.github.io/prismodelltest/). **Fullversionen:** [pris och innehåll](https://github.com/plainproof/prismodelltest/blob/main/pris.md).

*Plainproof · version 0.1 · byggd 2026-11-27 · rättsläget senast läst 2026-11-27. Matematiskt analysstöd – inte juridisk rådgivning. Sammanställt med AI-stöd.*
