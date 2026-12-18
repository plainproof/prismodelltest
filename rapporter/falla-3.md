> **Viktigt:** Matematiskt analysstöd med påhittade exempel – inte juridisk rådgivning. Ni ansvarar själva för er upphandling och för att kontrollera rättsläget.

# Exempelrapport, fälla 3: lockbetet i en relativ modell

Exempelrapport från [stresstestet för utvärderingsmodeller](https://plainproof.github.io/prismodelltest/). Så här ser en rapport ut; fullversionen gör samma sak på er egen prisbilaga. Alla tal är påhittade.

| | |
| --- | --- |
| Scenarier | 10 000 |
| Slumpfrö | 20261127 (samma frö ger samma resultat) |
| Version | 0.1, byggd 2026-11-27 |

## Sammanfattning

I **33,3 %** av scenarierna finns ett lockbete som byter vinnare mellan de seriösa anbuden utan att vinna själv. När vinnaren byts är det nya vinnande anbudet i snitt **248 044 kr** dyrare. I en absolut modell är andelen **0 %**.

## Modellen

Prispoäng = 60 × lägsta pris ÷ eget pris. Kvalitet ger högst 40 poäng. 3 seriösa anbud mellan 800 000 kr och 1 300 000 kr; dyrare anbud har i snitt högre kvalitet.

Lockbetet har 0 kvalitetspoäng och ett pris mellan 50 % och 100 % av det lägsta seriösa priset. Ett lägre lockbete antas bli förkastat som onormalt lågt. Tjugo lockbetespriser prövas per scenario.

Jämförelsen är en absolut modell: prispoängen räknas mot ett fast referenspris (1 000 000 kr) och beror inte på vad andra har bjudit.

## Motexempel

| Anbud | Pris | Kvalitetspoäng | Totalpoäng utan lockbete | Totalpoäng med lockbete |
| --- | ---: | ---: | ---: | ---: |
| Anbud 1 | 1 066 000 kr | 22,7 | 72,7 | 51,4 |
| Anbud 2 **(vinner med lockbete)** | 1 140 000 kr | 33,4 | 80,1 | 60,2 |
| Anbud 3 (vinner utan lockbete) | 888 000 kr | 24,3 | 84,3 | 58,8 |
| Lockbete | 510 600 kr | 0,0 | – | 60,0 |

Beställaren betalar 252 000 kr mer, utan att något av de seriösa anbuden har ändrats. Lockbetet krymper prisskillnaden mellan dem, och då väger kvalitetspoängen tyngre.

## Rättsläge

Det här är en matematisk egenskap hos relativa modeller. Inget av de fyra avgörandena i [README](https://github.com/plainproof/prismodelltest#rättsläget-i-korthet) tar ställning till den, och vi påstår inte att modellen är otillåten.

## Vad ni kan göra

1. Räkna prispoängen mot något som står fast i underlaget – ett referenspris eller ett prisavdrag per kvalitetssteg – i stället för mot det lägsta anbudet.
2. Behåller ni en relativ modell: pröva hur känslig rangordningen är för ett lågt tredje anbud innan ni annonserar.

---

**Kör själv med egna tal:** [öppna stresstestet](https://plainproof.github.io/prismodelltest/). **Fullversionen:** [pris och innehåll](https://github.com/plainproof/prismodelltest/blob/main/pris.md).

*Plainproof · version 0.1 · byggd 2026-11-27 · rättsläget senast läst 2026-11-27. Matematiskt analysstöd – inte juridisk rådgivning. Sammanställt med AI-stöd.*
