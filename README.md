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

- **Oryginał:** `craft-and-code/FlacCompagnon`. **Fork:** `Szpieg0/FlacCompagnon`, ~~gałąź robocza `Improvements`~~ praca idzie na `main`, a PR-y z osobnych gałęzi `up/*`.
- ~~**Autor prosił**, żeby z większymi zmianami w interfejsie poczekać na dwa wydania. Oba już wyszły (0.11.1 i 0.12.1, 17.12.2026), więc najpierw testujemy je na Macu i opisujemy autorowi, co nadal przeszkadza.~~ **Nieaktualne:** oba wydania wyszły, a duże zmiany z obu serii są już u autora.
- **Zasady kodu** są w `AGENTS.md`: kod, komentarze i commity po angielsku, rozmowa z autorem po francusku, test do każdej poprawki.
- ~~**Stan na 16.12.2026:** `main` w forku = `main` u autora (`c652287`), ostatni tag `v0.11.0`.~~ Nieaktualne.
- ~~**Stan na 20.12.2026:** `main` autora to `406ce6f` (po 0.12.1). Zmergowane: seria 1 (Verdict, ekran analizy, Fast, Help, tagi i in.) oraz PR-y #18 i #19. Czekają #21–#23 (Est. source, Tools, Settings). Szczegóły w [08-plan-seria-2.md](08-plan-seria-2.md).~~ **Nieaktualne**, zob. niżej.
- ~~**Stan na 25.12.2026:** `main` forka to `3a1972d`. U autora są już #9, #12, #14–#16, #18, #19, #22–#34, #37, #38, #41 i #42 (część przejął własnymi commitami). Czekają: **#43** (pady oznaczane jako fałszywki) i **#44** (Bitrate i Est. bitrate obok siebie; zastępuje #21). Do otwarcia: poprawka opisu przy WavPack i APE (`up/wavpack-not-available`).~~ **Nieaktualne**, zob. niżej.
- **Stan na 27.12.2026:** wszystkie PR-y u autora są rozstrzygnięte (#44 i #47 zmergowane; #43, #45 i #46 zamknięte, bo autor zrobił to po swojemu). `main` forka (`a127c90`) = `main` autora + numer wersji 1.0.0 i sprawdzanie aktualizacji z forka (wydanie `fork-v1.0.0`). Usunięte 25 zbędnych gałęzi; zostały `main`, `notes`, `gh-pages`, `assets/pdf-report` (linki w opisie #41) i `Improvements` (archiwum).

## Co naprawdę zostało (przegląd 25.12.2026)

Wszystkie pliki sprawdzone z kodem `main` forka. Zrobione rzeczy są skreślone na miejscu, a „Częściowo” znaczy, że brakuje tylko tego, co dopisano obok.

**Zaczęte, do dokończenia**

- Compare: tryb całych albumów i spektrogramy obok siebie.
- Logi ripperów: whipper i CUERipper oraz pokazanie wyników logu w aplikacji i CLI (EAC i XLD są na razie tylko w bibliotece `core`).
- Fałszywy bitrate w plikach stratnych, gdy odcięcie nic nie mówi (np. MP3 256 → 320): potrzebna metoda badawcza.
- Filtry: zapisane widoki i progi liczbowe, np. „DR ≤ 7”.
- Menu View i Window oraz skróty ⌘O, ⌘F, ⌘E.
- ~~Błąd: WavPack pokazuje „Authenticity analysis was not requested” zamiast „Not tested”.~~ **Naprawione 25.12 (`4279c12`, gałąź `up/wavpack-not-available`, PR do otwarcia u autora):** podawany jest prawdziwy powód. **27.12:** PR #45 zamknięty; autor włączył analizę dla całkowitoliczbowych WavPack i APE (`5051517`).
- Kalibracja wykrywania transkodów na prawdziwej muzyce.

**Jeszcze nieruszone, najbliżej realizacji**

- Pamięć wyników między sesjami (F6) i czas do końca od pierwszej sekundy (F5).
- Eksport CSV i M3U tylko zaznaczonych lub przefiltrowanych utworów (PDF już tak działa).
- Przy „Generate PDF…” bez zaznaczonych plików komunikat, że trzeba zaznaczyć choć jeden utwór (dziś nic się nie dzieje; mapa drogowa, poz. 51).
- CLI `--fail-on`, nagłówek LAME/Xing, PSR/PLR, automatyczny test „ten sam dźwięk = ten sam wynik”.
- Zestawy kolumn, szablony nazw, wykluczenia folderów, liczba wątków, skróty, język.

Większe pomysły badawcze są w [mapie drogowej](<reports/Konkurencja FlacCompagnon i pomysły.md>).
