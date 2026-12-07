# Uppfinnarlabbet

**En sak:** teknikutvecklingens arbetsgång – behov, undersökning, förslag, konstruktion, utprövning – i femton små uppfinningar.

**Målgrupp:** åk 4–6 (9–12 år). Läser korta meningar; all text läses också upp med förinspelad röst (omni).

**Kärnmekanik (touch först):** Kotten har stött på ett problem ("Kotten vickar på stolen"). Hans arbetssteg ligger blandade som kort under en rad tomma platser. Barnet trycker på korten i rätt ordning; varje rätt kort flyttar in i nästa plats och sägs högt. Fel kort skakar, en ledtråd sägs, och efter två fel pulserar rätt kort. Ingen timer, inget game over.

**Nivåer:** 1 = tre faser (behov, bygg, prova), 2 = fyra (undersökning tillkommer), 3 = fem (förslag före bygge). Fem uppfinningar per nivå, 15 totalt. Fasraden högst upp visar öga (behov), förstoringsglas (undersökning), penna (förslag), hammare (bygg), bock (prova) och fylls i takt med att barnet lyckas.

**5-minuterssession:** en nivå = fem rundor à 3–5 tryck, med en stjärna per felfri runda.

**Belöning barnet kan berätta om:** "Jag lade Kottens steg i rätt ordning – först märkte han behovet, sen undersökte han, ritade förslag, byggde och provade."

**Vad barnet lär:** att en uppfinning har en ordnad arbetsgång, att undersökning och förslagsritning kommer före bygget, och att en lösning ska prövas innan man tror på den.

**Lgr22 (teknik åk 4–6):**
- TK.4-6.3.1 Teknikutvecklingsarbetets olika faser: identifiering av behov, undersökning, förslag till lösningar, konstruktion och utprövning.
- TK.4-6.3.4 Dokumentation av tekniska lösningar: skisser med vyer och måttangivelser, ord samt fysiska och digitala modeller.
- TK.4-6.2.5 Hur hållfasta och stabila konstruktioner är uppbyggda, till exempel skal, armering och fackverk.

**Varför iPad:** hela spelytan ryms utan scroll (mätt 0 px overflow på 1024×768, 768×1024, 390×844, 1440×900), alla tryckytor ≥ 44 px, en hand räcker, ljudet kan stängas av och all text finns även skriven.

**Testplan (mätbar):**
1. Spelbar med bara fingrar: en hel runda ska gå att spela med `Input.dispatchTouchEvent` (touchStart/touchEnd), stegräknaren ska öka 0→1→2→3 och rundan avslutas.
2. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` på 1024×768, 768×1024, 390×844, 1440×900, både nivå 1 (3 kort) och nivå 3 (5 kort).
3. Svensk text i barnets nivå: högst en kort mening per steg, "du" i instruktionen, å/ä/ö.
4. Återkoppling och nytt försök: fel kort ger ledtråd, andra felet pulsar rätt kort, ingen låst runda.
5. Inloggning/reklam/länkar ut: inga.
6. Korrekt fakta: stegen följer Lgr22:s fasordning; inga påhittade uppfinningar eller årtal.
7. Röst: varje mening appen säger har en mp3 (105/105), `grep -c speechSynthesis` = 0.
8. Kottens hörn: inget inom 80×80 px uppe till vänster (HUD har 92 px vänstermarginal).

**Validering:** se avsnittet nedan.

## Validering av en andra agent

*(ifyllt efter granskning — se VALIDERING nedan)*
