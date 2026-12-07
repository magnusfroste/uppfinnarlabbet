# Uppfinnarlabbet

Statisk skolapp: teknikutvecklingens faser för åk 4–6 (Lgr22 TK.4-6.3.1).

```
public/            appen som serveras (index.html, styles.css, app.js, data.js, ljud/)
public/kort.png    kortbild 1200×900, tagen i spelet
mp3.py             genererar röstfiler från data.js (röst: omni via Shipholm)
gor_ikon.py        ikoner (glödlampa på roströd botten)
verify.cjs         data-, ordnings- och röstkontroll: node verify.cjs
deploy/nginx.conf  serverkonfiguration
```

## Bygg om rösten

```
SHIPHOLM_API_KEY=... python3 mp3.py
node verify.cjs
```

`mp3.py` läser `public/data.js` med node och plockar ut exakt de strängar appen
säger, inklusive de ihopsatta ("Inte det första. " + nivåns ledtråd). Nyckeln
ligger i miljön, aldrig i repot.

## Publicering

Push till `main` → Shipholm bygger → `https://uppfinnarlabbet.shipholm.dev/`.
Ingen byggkedja utöver Dockerfile (nginx + `public/`).
