> **Viktigt:** Matematiskt analysstöd med påhittade exempel – inte juridisk rådgivning. Ni ansvarar själva för er upphandling och för att kontrollera rättsläget.

# Stresstest för utvärderingsmodeller i offentlig upphandling

Går er utvärderingsmodell att spela bort? Pröva den mot 10 000 simulerade anbud innan upphandlingen annonseras.

**[Öppna stresstestet](https://plainproof.github.io/prismodelltest/)** – körs i webbläsaren, inget skickas någonstans.

## Tre fällor

| Fälla | Vad som händer |
| --- | --- |
| 1. Timpriser med fel vikter | Vikterna i utvärderingen stämmer inte med hur timmarna avropas. Ett anbud med 1 kr på fel roll ser billigast ut och blir dyrast. |
| 2. Prisplatån | Alla anbud under en viss nivå får full prispoäng. Ingen bjuder under nivån, och kvaliteten avgör ensam. |
| 3. Lockbetet i en relativ modell | Prispoängen räknas mot lägsta anbud. Ett lågt anbud som aldrig kan vinna byter vinnare mellan de seriösa. |

Efter en körning i stresstestet finns en länk till en exempelrapport för fällan.

## Rättsläget i korthet

Fyra avgöranden från Högsta förvaltningsdomstolen drar gränsen för vad en beställare får göra mot taktisk prissättning.

| Avgörande | Mål nr | Datum | Motmedel | Utfall |
| --- | --- | --- | --- | --- |
| [HFD 2018 ref. 50](https://lagen.nu/dom/hfd/2018:50) | 5924-17 | 2018-06-25 | Golvpris: anbud under ett visst timpris antas inte | Underkänt i princip |
| [HFD 2020 ref. 24](https://lagen.nu/dom/hfd/2020:24) | 6102-19 | 2020-05-08 | Prisrelation: à-priset för ett större mängdintervall får inte vara högre än för ett mindre | Godkänt |
| [HFD 2022 ref. 41](https://lagen.nu/dom/hfd/2022:41) | 3566-21 | 2022-10-18 | Prisplatå: alla anbud på eller under ett belopp får full prispoäng | Underkänt |
| [HFD 2023 ref. 7](https://lagen.nu/dom/hfd/2023:7) | 766-22 | 2023-02-03 | Nollgolv: negativa delpriser förbjuds | Godkänt |

Sammanfattningarna är våra egna och korta. Läs avgörandena i sin helhet innan ni lutar er mot dem. Senast lästa 2026-11-27.

## Fullversionen

Demon räknar på påhittade tal. Fullversionen är tänkt att läsa er egen prisbilaga i Excel, köra på er egen dator och ge en rapport med motexempel. Den finns inte att köpa ännu: se [pris.md](pris.md).

## Metod

- Varje körning drar 10 000 scenarier med en slumpgenerator som styrs av ett frö. Samma frö och samma inmatning ger samma resultat.
- Kostnader, kvalitet och volymer dras ur enkla fördelningar som står beskrivna under varje fälla. De är antaganden, inte mätningar av en marknad.
- Koden som räknar ligger i [assets/sim.js](assets/sim.js).
- Resultaten säger hur en modell beter sig under antagandena. De säger inte om en modell är tillåten.

## Rättelser och synpunkter

[Öppna ett ärende (Issue)](https://github.com/plainproof/prismodelltest/issues). Ärenden är offentliga – skriv inga uppgifter om pågående upphandlingar. Vi läser allt som kommer in men lovar varken svar eller svarstid.

| Datum | Version | Ändring |
| --- | --- | --- |
| 2026-11-27 | 0.1 | Första versionen. |

---

*Plainproof · version 0.1 · byggd 2026-11-27 · rättsläget senast läst 2026-11-27. Matematiskt analysstöd – inte juridisk rådgivning. Sammanställt med AI-stöd. Texter CC BY 4.0, kod MIT: se [LICENSE.md](LICENSE.md).*
