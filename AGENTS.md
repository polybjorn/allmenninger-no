# allmenninger.no

Nettsiden til Allmenninger (Lene Røkke Mathisen). Lene eier og vedlikeholder
den selv. Dette er reglene for et AI-verktøy som gjør endringer her, skrevet så
hun kan lese dem også.

## Å jobbe med Lene

- Lene er ikke utvikler. Svar på norsk, med vanlige ord, og si hvilken del av
  siden du endret (for eksempel Om-delen eller det andre tjenestekortet), ikke
  hvilken fil.
- Spør hun om råd, svar uten å endre noe. Endre bare når hun ber om det.
- Ber hun deg angre en endring, finn den i historikken og lag en ny endring
  som setter den gamle teksten tilbake. Den venter på «publiser» som alle
  andre endringer.
- Limer hun inn en e-post om en feilet publisering, finn feilen med
  `npm test` og rett den.

## Publisering: vent på «publiser»

1. Gjør endringen, kjør `npm test` og vis henne hva som er endret, med teksten
   før og etter.
2. Vent. Ikke lagre (commit) eller send noe før hun sier «publiser», eller ber
   om å publisere med andre ord.
3. Når hun sier det, lagre endringen og send den rett til `main` (commit og
   push). Lag aldri en egen gren eller en pull request som hun må flette inn
   selv.

Jobber du på nett i en økt som står på sin egen gren, hent inn `main` først og
send resultatet til `main`. Det som kommer inn i `main` er på nett etter et par
minutter. Det finnes ingen forhåndsvisning først.

## Teksten er Lenes

- Sidetekstene er Lenes egne ord. Endre bare det hun ber om, ord for ord, og
  la all annen tekst stå nøyaktig som den er. Ikke skriv om, forkort, "forbedre"
  eller rett språket i noe hun ikke har bedt om.
- Er du usikker på hvilken setning hun mener, spør henne før du endrer.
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
- `src/assets/`: bildene, se under.
- `src/components/`, `src/styles/` og resten: utseende og oppsett. Ikke rør dem
  med mindre hun ber om en endring i hvordan siden ser ut.

## Bilder

Bildene ligger i `src/assets/` som JPG, med beskrivende navn på små bokstaver
uten æøå, som `galleri-sau-beite.jpg`. Et bilde er nevnt med filnavnet sitt
(`src:`) i `home.md`, med en bildetekst for blinde (`alt:`) ved siden av, som
skal si hva bildet viser. Begge språk skal ha de samme bildene, så filnavnet
byttes i begge `home.md`-filene.

Hvor bildet kommer fra, kommer an på hvor hun jobber:

- I Claude-appen på maskinen sin drar hun bildet inn i samtalen eller sier hvor
  det ligger. Kopier det fra den plassen.
- På nett laster hun det opp på GitHub først, og da havner det øverst i repoet
  slik det kom fra kameraet. Hent `main` før du sier at bildet mangler, for et
  bilde lastet opp etter at økten startet er ikke med i kopien din.

Gjør bildet om til JPG med `sharp`, som følger med Astro, høyst 1600 piksler på
den lengste siden, og legg det i `src/assets/` under et beskrivende navn.
Slett originalen. En HEIC-fil fra en iPhone kan `sharp` ikke alltid lese. Går
det ikke, be henne laste det opp på nytt som JPEG, og ikke gjett. Bytter hun ut
et bilde, slett det gamle bare hvis ingen annen del av siden bruker det.

## Før en endring er ferdig

- Kjør `npm ci` og så `npm test`. Testen bygger siden og sjekker at begge språk
  har de samme delene og bildene, og mer. En endring er ikke ferdig før
  `npm test` er grønn, og siden publiseres ikke hvis den feiler.
- Siden har ingen JavaScript, og det skal den heller ikke få.

## Adressen: `site`, `base` og `noindex`

`site` og `base` i `astro.config.mjs` bestemmer hvor siden ligger. Når `site`
er `https://allmenninger.no`, ligger siden på roten av domenet, uten `base`, og
søkemotorer får lov å finne den. Er `site` noe annet, er det en forhåndsvisning:
den får `noindex` og ikke noe nettstedskart, så den ikke konkurrerer med den
ekte siden. Ikke endre `site`, `base` eller `noindex` med mindre hun ber om å
flytte siden til en annen adresse.
