# allmenninger.no

Nettsiden til Allmenninger, Lene Røkke Mathisens rådgivning og prosjektledelse
for bærekraftig omstilling, med base på Vibrandsøy. Alt på siden, tekst, bilder
og utseende, ligger i denne mappen (et "repo"), og siden bygges på nytt fra den
hver gang noe endres.

## Slik blir en endring publisert

1. Du ber Claude om en endring, i appen på maskinen din eller på nett.
2. Claude gjør endringen, kjører testene som sjekker siden, språkene og
   bildene, og viser deg hva som er endret.
3. Når du sier «publiser», sendes endringen til `main`. GitHub bygger siden på
   nytt, og den nye versjonen ligger ute etter et par minutter. Feiler testene,
   får du en e-post, og siden blir stående på den forrige versjonen som
   fungerte.

Det er ingen forhåndsvisning utover det Claude viser deg før du sier
«publiser». Blir noe feil, be Claude angre endringen. Reglene Claude følger
står i [AGENTS.md](AGENTS.md).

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
