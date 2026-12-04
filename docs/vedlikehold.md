# Slik vedlikeholder du allmenninger.no

Nettsiden ligger i et repo på GitHub, på din egen konto. Alt du trenger for å
endre den gjør du i nettleseren. Denne veiledningen går gjennom det steg for
steg.

## 1. Første innlogging

Kontoen er laget med din e-postadresse og et midlertidig passord. Gjør dette
første gang:

1. Gå til github.com/login og velg "Forgot password?". Skriv inn
   `lene@allmenninger.no`, åpne e-posten fra GitHub og lag et nytt passord som
   bare du kjenner.
2. Slå på totrinnsbekreftelse: profilbildet oppe til høyre, "Settings",
   "Password and authentication", "Enable two-factor authentication". Skann
   koden med en autentiseringsapp på telefonen (for eksempel GitHub Mobile,
   Microsoft Authenticator eller Google Authenticator).
3. Ta vare på gjenopprettingskodene ("recovery codes") som vises til slutt.
   Last dem ned og skriv dem gjerne ut. Mister du telefonen, er de den eneste
   veien inn igjen.

## 2. Endre tekst i nettleseren

All norsk tekst ligger i `src/content/pages/nn/home.md`, den engelske i
`src/content/pages/en/home.md`.

Siden har en test som passer på at teksten ikke endres ved et uhell. Den
sammenligner forsiden med fasiten i `test/fixtures/original-2026-09-22.txt`.
Når du endrer en setning, må du derfor endre den samme setningen i fasiten,
og helst i samme lagring. Det gjør du slik:

1. Åpne repoet og trykk på punktum-tasten (`.`). Da åpnes en redigerer i
   nettleseren med alle filene til venstre.
2. Åpne `src/content/pages/nn/home.md` og endre teksten. Tekst som står i
   anførselstegn (`"..."`), skal fortsatt stå i dem. Bruk « » eller ’ inni
   teksten, ikke ".
3. Åpne `test/fixtures/original-2026-09-22.txt`, finn den samme setningen og
   endre den likt.
4. Velg ikonet for "Source Control" til venstre, skriv en kort beskrivelse av
   endringen og trykk "Commit & Push".

En liten endring kan du også gjøre rett i en fil: åpne den på GitHub, trykk på
blyanten ("Edit this file"), endre og trykk "Commit changes". Da kommer en
feil-e-post (se punkt 5) til fasiten også er endret, og siden står på den
forrige versjonen så lenge.

Det enkleste er ofte å be et AI-verktøy om endringen, se punkt 4. Det endrer
begge filene for deg.

## 3. Bytte et bilde

Bildene ligger i `src/assets/`. Det enkleste er å erstatte et bilde med et nytt
med nøyaktig samme filnavn:

1. Åpne mappen `src/assets/` og se hva bildet du vil bytte heter.
2. Gi det nye bildet det samme navnet på din egen maskin. Det bør være JPG og
   høyst 1600 piksler på den lengste siden.
3. Velg "Add file", "Upload files", dra bildet inn og trykk "Commit changes".

Viser det nye bildet noe annet enn det gamle, bør bildeteksten for blinde
også endres. Den står som `alt:` rett under bildets filnavn i begge
`home.md`-filene.

## 4. Be et AI-verktøy om en endring

To verktøy kan endre siden fra nettleseren:

- **GitHub Copilot** (Copilot Pro, et abonnement på GitHub). Åpne repoet, gå
  til "Agents" eller lag en "Issue" og tildel den til Copilot.
- **Claude Code på nettet** (fra Anthropic). Koble den til GitHub-kontoen din
  og velg dette repoet.

Begge leser reglene i `AGENTS.md` og lager en "pull request": et forslag til
endring som ikke er publisert ennå. Åpne den, se på "Files changed" at bare det
du ba om er endret, og trykk "Merge pull request". Først da blir endringen
publisert.

En ferdig bestilling du kan kopiere og fylle ut:

> Les AGENTS.md først. På forsida vil eg endre denne setninga:
> «gammal tekst»
> til:
> «ny tekst»
> Endre berre denne setninga og ikkje noko anna. Endre same linje i
> test/fixtures/original-2026-09-22.txt, og sjå til at npm test går gjennom.
> Sei frå om den engelske sida bør endrast òg.

## 5. Når en publisering feiler

Hver endring bygger siden på nytt og kjører testen. Feiler den:

- får du en e-post fra GitHub om at kjøringen "Deploy to GitHub Pages" feilet
- har kjøringen et rødt kryss under fanen "Actions" i repoet
- står nettsiden uendret på den siste versjonen som fungerte

Ingenting går altså i stykker for de besøkende. Åpne kjøringen under "Actions"
for å se hva som feilet, rett det, eller angre endringen (punkt 6). Du kan også
be AI-verktøyet: "Den siste publiseringa feila. Finn ut kvifor og rett det."

Det finnes ingen forhåndsvisning før en endring er lagret eller flettet inn.
Det du lagrer, går ut med en gang testen er grønn.

## 6. Angre en endring

- **Endring fra en pull request:** åpne pull requesten (fanen "Pull requests",
  "Closed"), trykk "Revert" og deretter "Merge pull request" på den nye som
  lages. Da er siden tilbake slik den var.
- **Endring lagret rett i en fil:** åpne filen og trykk "History" for å se
  hvordan den så ut før, og lim den gamle teksten inn igjen. Eller be
  AI-verktøyet: "Angre den siste endringa eg gjorde."

## 7. Domenet og e-posten hos one.com

Domenet `allmenninger.no` og e-posten `lene@allmenninger.no` ligger hos
one.com, ikke hos GitHub. Domenet ble registrert 6. juli 2026, så fornyelsen
kommer rundt juli hvert år. Betal den fakturaen: uten fornyelse slutter både
nettsiden og e-posten å virke.

I DNS-innstillingene hos one.com peker A-postene og `www` til GitHub. Ikke rør
dem, og aldri MX- eller TXT-postene, som e-posten din er avhengig av.

GitHub-kontoen og publiseringen koster ingenting. Copilot Pro er et eget
abonnement du bare trenger hvis du vil bruke det.
