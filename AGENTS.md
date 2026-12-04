# allmenninger.no

Nettsiden til Allmenninger (Lene Røkke Mathisen). Lene eier og vedlikeholder
den selv. Dette er reglene for et AI-verktøy som gjør endringer her, skrevet så
hun kan lese dem også.

## Teksten er Lenes

- Sidetekstene er Lenes egne ord. Endre bare det hun ber om, ord for ord, og
  la all annen tekst stå nøyaktig som den er. Ikke skriv om, forkort, "forbedre"
  eller rett språket i noe hun ikke har bedt om.
- Den norske teksten er nynorsk. Skriv den slik hun skriver den, og gjør den
  aldri om til bokmål. Ny tekst fra henne limes inn som den er.
- Den engelske siden er oversatt fra den nynorske. Endre den bare når hun ber
  om det. Endrer hun noe på nynorsk, si i svaret at den engelske siden kanskje
  bør følge etter.

## Hvor ting ligger

- `src/content/pages/nn/home.md`: hele forsiden på nynorsk. Øverst, mellom de to
  `---`-linjene, står menyen, toppen, tjenestekortene, prosjektene, galleriet,
  kontaktdelen og bunnteksten. Teksten under den andre `---`-linjen er
  brødteksten i Om-delen.
- `src/content/pages/en/home.md`: det samme på engelsk.
- `src/assets/`: bildene. Et bilde er nevnt med filnavnet sitt (`src:`) i
  `home.md`, med en bildetekst for blinde (`alt:`) ved siden av. Et nytt bilde
  legges i `src/assets/`, høyst 1600 piksler på den lengste siden, og filnavnet
  byttes i begge `home.md`-filene. Begge språk skal ha de samme bildene.
- `test/fixtures/original-2026-09-22.txt`: fasiten for den nynorske teksten,
  linje for linje. Når hun endrer teksten sin, endres den samme linjen her
  likt, ellers feiler testen.
- `src/components/`, `src/styles/` og resten: utseende og oppsett. Ikke rør dem
  med mindre hun ber om en endring i hvordan siden ser ut.

## Før en endring er ferdig

- Kjør `npm ci` og så `npm test`. Testen bygger siden og sjekker teksten, at
  begge språk har de samme delene og bildene, og mer. En endring er ikke ferdig
  før `npm test` er grønn.
- Siden har ingen JavaScript, og det skal den heller ikke få.

## Adressen: `site`, `base` og `noindex`

`site` og `base` i `astro.config.mjs` bestemmer hvor siden ligger. Når `site`
er `https://allmenninger.no`, ligger siden på roten av domenet, uten `base`, og
søkemotorer får lov å finne den. Er `site` noe annet, er det en forhåndsvisning:
den får `noindex` og ikke noe nettstedskart, så den ikke konkurrerer med den
ekte siden. Ikke endre `site`, `base` eller `noindex` med mindre hun ber om å
flytte siden til en annen adresse.
