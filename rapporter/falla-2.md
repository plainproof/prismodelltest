> **Viktigt:** Matematiskt analysstöd med påhittade exempel – inte juridisk rådgivning. Ni ansvarar själva för er upphandling och för att kontrollera rättsläget.

# Exempelrapport, fälla 2: prisplatån

Exempelrapport från [stresstestet för utvärderingsmodeller](https://plainproof.github.io/prismodelltest/). Så här ser en rapport ut; fullversionen gör samma sak på er egen prisbilaga. Alla tal är påhittade.

| | |
| --- | --- |
| Scenarier | 10 000 |
| Slumpfrö | 20261127 (samma frö ger samma resultat) |
| Version | 0.1, byggd 2026-11-27 |

## Sammanfattning

Med platån vinner ett annat anbud än utan i **59,1 %** av scenarierna, och det vinnande priset blir i snitt **131 294 kr** högre (26,3 % av platågränsen). I **57,8 %** av scenarierna vinner ett anbud som ligger exakt på gränsen, och då har kvaliteten avgjort ensam.

## Modellen

Pris ger högst 60 poäng, kvalitet högst 40. Alla anbud på eller under 500 000 kr får full prispoäng. Över gränsen sjunker prispoängen rakt till noll vid dubbla beloppet. 5 anbud per scenario.

Jämförelsen är samma modell utan platå: prispoängen fortsätter att öka när priset sjunker under gränsen, och anbudsgivarna prissätter efter kostnad med 10 % påslag.

Antagande: en anbudsgivare som kunde ha gått under gränsen lägger sitt pris på gränsen, eftersom ett lägre pris inte ger fler poäng. I snitt gör 2,6 av 5 det.

## Motexempel

| Anbud | Kvalitetspoäng | Pris utan platå | Totalpoäng utan platå | Pris med platå | Totalpoäng med platå |
| --- | ---: | ---: | ---: | ---: | ---: |
| Anbud 1 | 20,1 | 507 038 kr | 79,2 | 507 038 kr | 79,2 |
| Anbud 2 **(vinner med platå)** | 35,8 | 564 056 kr | 88,2 | 564 056 kr | 88,2 |
| Anbud 3 (vinner utan platå) | 27,5 | 370 018 kr | 103,1 | 500 000 kr | 87,5 |
| Anbud 4 | 15,5 | 344 794 kr | 94,1 | 500 000 kr | 75,5 |
| Anbud 5 | 12,5 | 331 567 kr | 92,7 | 500 000 kr | 72,5 |

Med platån betalar beställaren 194 038 kr mer i det här scenariot.

## Rättsläge

En utvärderingsmodell där alla anbud på eller under en viss nivå får samma prispoäng är inte förenlig med regelverket ([HFD 2022 ref. 41](https://lagen.nu/dom/hfd/2022:41)). Priset får inte sluta påverka utvärderingen under en viss nivå.

## Vad ni kan göra

1. Låt priset räknas hela vägen ned. Orimligt låga anbud prövas ett och ett enligt reglerna om onormalt låga anbud.
2. Vill ni att kvalitet ska väga tyngre: höj kvalitetens vikt öppet i stället för att stänga av priset under en nivå.

---

**Kör själv med egna tal:** [öppna stresstestet](https://plainproof.github.io/prismodelltest/). **Fullversionen:** [pris och innehåll](https://github.com/plainproof/prismodelltest/blob/main/pris.md).

*Plainproof · version 0.1 · byggd 2026-11-27 · rättsläget senast läst 2026-11-27. Matematiskt analysstöd – inte juridisk rådgivning. Sammanställt med AI-stöd.*
