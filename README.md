# allmenninger.no

Nettsiden til Allmenninger, Lene Røkke Mathisens rådgivning og prosjektledelse
for bærekraftig omstilling, med base på Vibrandsøy. Alt på siden, tekst, bilder
og utseende, ligger i denne mappen (et "repo"), og siden bygges på nytt fra den
hver gang noe endres.

## Slik blir en endring publisert

1. Du endrer en fil her på GitHub, i nettleseren, selv eller med et AI-verktøy.
2. Når endringen lagres ("Commit changes"), bygger GitHub siden og kjører en
   test som sjekker teksten, språkene og bildene.
3. Er testen grønn, ligger den nye versjonen ute etter et par minutter. Feiler
   den, får du en e-post, og siden blir stående på den forrige versjonen som
   fungerte.

Det er ingen forhåndsvisning før endringen lagres. Blir noe feil, angres det
med "Revert", som er forklart i veiledningen.

## Veiledning

[docs/vedlikehold.md](docs/vedlikehold.md) forklarer alt steg for steg: første
innlogging, hvordan du endrer tekst og bytter bilder, hvordan du ber et
AI-verktøy om en endring, hva en feilet publisering er, hvordan du angrer, og
domenet og e-posten hos one.com.

## Hvor ting ligger

- `src/content/pages/nn/home.md`: all tekst på nynorsk
- `src/content/pages/en/home.md`: den engelske versjonen
- `src/assets/`: bildene
- `AGENTS.md`: reglene et AI-verktøy følger når det endrer siden

Siden er bygd med [Astro](https://astro.build) som ren HTML og CSS, uten
JavaScript. Skrifter og bilder ligger på siden selv, så et besøk henter ingenting
fra andre nettsteder.

## Lisens

Koden er MIT-lisensiert. Tekstene og bildene tilhører Lene Røkke Mathisen og
er ikke omfattet av lisensen.
