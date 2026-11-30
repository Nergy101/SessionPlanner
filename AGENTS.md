# Projectinstructie

Mijn eigen werkinstructie voor deze repository (gelezen als agent-guidance).

## Wat dit project is

SessionPlanner: een kleine privé-tool voor één organisator van interne
kennissessies. Twee entiteiten: **subjects** (onderwerpen met beschrijving,
links en sprekers) en **sessions** (datums waarop onderwerpen gepland staan).
Geen accounts of rollen; collega's verschijnen als namen op een onderwerp.
Na een sessie bewaart het subject slides, opname en notities.

## Stack

Deno + Fresh 2 (SSR met islands), Kysely over SQLite via de ingebouwde
`node:sqlite` (eigen dialect in `db/node-sqlite-dialect.ts`), Tailwind 4.
Styling zit in één file: tokens en componentvocabulaire in
`assets/styles.css`.

## Taken

- `deno task dev` - lokale dev-server op http://localhost:5173
- `deno task test` - alle tests
- `deno task check` - `deno fmt --check` + `deno lint` + `deno check` (draait in CI)
- `deno task build` / `deno task start` - productiebuild en serve
- `deno task dbup` / `dbdown` / `dbredo` / `dbstatus` - migraties
- `deno task demo` - demo op een wegwerp-database in een temp dir; raakt
  nooit `data/session-planner.db`

## Conventies

- Migraties: elk bestand in `db/migrations/` exporteert `up()` én `down()` en
  staat expliciet in `db/migrations/index.ts` (geen disk-discovery).
- De stage van een subject wordt per request afgeleid, nooit handmatig
  bijgehouden; alleen `stage_changed_at` wordt opgeslagen.
- SSR-first: elk `<form>` moet zonder JavaScript werken. Islands alleen waar
  de browser echt iets moet doen, en altijd rond een echt form.
- Auth: één gedeeld `APP_PASSWORD`, constant-time vergelijking; de cookie
  bevat een HMAC van het wachtwoord. De app weigert te starten zonder
  `APP_PASSWORD`.
- `/upcoming` is optioneel publiek (alleen toekomstige sessies, read-only) en
  antwoordt 404 tenzij `PUBLIC_PAGE` in `.env` staat.
- Kleurbetekenis: geel = actief/primair, cyaan = volgende stap, oranje =
  voorzichtig (idle, duplicaat, destructief); stage-kleuren markeren de
  lifecycle. Light is de default.
- Tests: integratietests tegen een echt gemigreerd SQLite-bestand; fixtures
  staan in `tests/fixtures.ts`.

## Taal

Ik spreek met de gebruiker Nederlands; code, commit messages en documentatie
blijven Engels (zoals de README).

## Werkwijze

- Werk op een branch `vibe/<slug>`; commits in conventional style (`feat:`,
  `fix:`, `test:`, `chore:`), met ticketreferentie zoals `NER-332` waar van
  toepassing.
- Draai vóór elke PR `deno task check` en `deno task test`.
- Nooit secrets committen (`.env`, `APP_PASSWORD`, cookies); `.env.example` is
  het enige voorbeeld.

## Veiligheid

- De app nooit publiek bereikbaar maken; alleen lokaal/loopback draaien.
- `/upcoming` en de publieke `.ics` mogen nooit organisernotities,
  recap-notities, checks, slides of opnamelinks lekken.
