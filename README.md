# Notatki: praca nad forkiem FlacCompagnon

Prywatne notatki z rozmów o forku `Szpieg0/FlacCompagnon`. Nie są częścią aplikacji i nie trafiają do pull requestów.

| Plik | Zawartość |
| --- | --- |
| [01-porownanie-fakin-the-funk.md](01-porownanie-fakin-the-funk.md) | FlacCompagnon a Fakin' The Funk: podejście, mocne i słabe strony |
| [02-mac-setup-i-uruchamianie.md](02-mac-setup-i-uruchamianie.md) | Przygotowanie Maca, tryb `dev`, własny build, skrót na pulpicie |
| [03-tauri.md](03-tauri.md) | Czym jest Tauri i jak jest użyte w projekcie |
| [04-workflow.md](04-workflow.md) | Sposób pracy ustalony na podstawie odpowiedzi autora w issue #3 |
| [06-plan-seria-1.md](06-plan-seria-1.md) | **Plan pierwszej serii zmian** (punkty 1–20, commity, makiety, pytania) |
| [08-plan-seria-2.md](08-plan-seria-2.md) | **Plan drugiej serii** (szacowany bitrate, MD5, ETA z historii, pamięć wyników, korpus testowy) oraz stan PR-ów w upstream na 20.12 |
| [09-mapa-zmian-i-galezi.md](09-mapa-zmian-i-galezi.md) | **Mapa moich zmian**: commit po commicie, gałęzie `up/*`, PR-y i co jest już u autora |
| [07-spek-studium.md](07-spek-studium.md) | Jak Spek liczy spektrogram szybko i pomysł na tryb Fast |
| [05-pomysly.md](05-pomysly.md) | Pierwsza lista pomysłów (zastąpiona przez raport poniżej) |
| [reports/Konkurencja FlacCompagnon i pomysły.md](<reports/Konkurencja FlacCompagnon i pomysły.md>) | **Duże badanie konkurencji** i mapa drogowa 50 ulepszeń (funkcje + design) |
| [research_notes/](research_notes/) | Surowe notatki z badania (7 plików, po angielsku) |

## Najważniejsze w skrócie

- **Oryginał:** `craft-and-code/FlacCompagnon`. **Fork:** `Szpieg0/FlacCompagnon`, gałąź robocza `Improvements`.
- **Autor prosił**, żeby z większymi zmianami w interfejsie poczekać na dwa wydania. Oba już wyszły (0.11.1 i 0.12.1, 17.12.2026), więc najpierw testujemy je na Macu i opisujemy autorowi, co nadal przeszkadza.
- **Zasady kodu** są w `AGENTS.md`: kod, komentarze i commity po angielsku, rozmowa z autorem po francusku, test do każdej poprawki.
- ~~**Stan na 16.12.2026:** `main` w forku = `main` u autora (`c652287`), ostatni tag `v0.11.0`.~~ Nieaktualne.
- **Stan na 20.12.2026:** `main` autora to `406ce6f` (po 0.12.1). Zmergowane: seria 1 (Verdict, ekran analizy, Fast, Help, tagi i in.) oraz PR-y #18 i #19. Czekają #21–#23 (Est. source, Tools, Settings). Szczegóły w [08-plan-seria-2.md](08-plan-seria-2.md).
