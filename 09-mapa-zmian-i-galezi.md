# Mapa moich zmian: commity, gałęzie `up/*` i PR-y

Stan na 20.12.2026, wieczorem. Zbadane z gita: `origin/Improvements` (`e211e64`) względem `origin/main` forka (`a3f1b2c`, upstream 0.12.1), wszystkie gałęzie `origin/up/*` oraz refy PR-ów upstream (`refs/pull/*/head`). **Nie uruchamiałem testów**; informacje o testach pochodzą z opisów commitów i PR-ów. Statusu PR-ów (otwarty/zamknięty, recenzje) nie znam, bo nie mam API GitHuba (zob. [08-plan-seria-2.md](08-plan-seria-2.md)).

**Aktualizacja 25.12.2026:** wszystkie zmiany z tej mapy są w `main` forka, a gałęzi `Improvements` już nie używamy. U autora brakuje tylko #43 i #44 (zob. [README.md](README.md)).

## Jak to jest zbudowane

- `Improvements` = `main` forka + 39 commitów bez scaleń: **31 moich**, **8 od autora** (przyszły z upstream przez merge) i 2 od Claude (merge upstream 0.12.1 oraz reguła w `AGENTS.md`). Do tego dwa commity scalające (`b746e60`, `ca37216`).
- Każda gałąź `up/*` to jedna zmiana przygotowana pod PR do upstream. Gałęzie są **łańcuchem**: późniejsza zawiera wcześniejsze, więc diff względem `main` rośnie (stąd „+22 commity” przy `up/settings`).
- Sprawdziłem, że commity w `up/*` mają **tę samą treść** co w `Improvements` (te same pliki i liczby linii; część ma inny hash, bo przebudowano je na nowszą bazę). Wyjątków merytorycznych nie znalazłem.

```
main (0.12.1)
├─ up/partial-analysis      #9   ─┐
│   └─ up/results-table     #12   │  (Folder/Path, przekładanie kolumn, Verdict)
│       ├─ up/live-analysis #14   │
│       ├─ up/tag-panel     #13   │  (zawiera też pasek, odtwarzacz i falę z #11)
│       └─ up/spectrogram-inspector #15 → up/help-menu #16
│              └─ up/source-estimate #21, up/tools-menu #22 → up/settings #23
├─ up/footer-player #11, up/start-screen #10   (samodzielne)
├─ up/readme-formats #18, up/test-corpus #19 → up/aiff-aac #20
```

Numery PR to numery z upstream (`refs/pull/N/head`). Numery #15, #16 i #17 w rzeczywistości to PR-y autora, które przejęły część mojej pracy (zob. niżej); na gałęziach `up/spectrogram-inspector` i `up/help-menu` stoją moje commity pod tymi samymi numerami.

## Moje zmiany, po kolei

Kolumna „Gałąź”: gdzie jest zmiana jako osobna jednostka. Hasze z `Improvements`.

| Commit | Zmiana | Gałąź / PR | Co robi i jak |
| --- | --- | --- | --- |
| `8353950` | Wyjaśnienie „Partial analysis” | `up/partial-analysis`, #9 | Werdykt „niepełna analiza” wymienia brakujące testy i powód (zwykle Hi-Res/DSD bez tabel transkodowania). Przewodnik użytkownika opisuje stan |
| `e57b9a6` | Klik w ekran startowy | `up/start-screen`, #10 | Klik, Enter lub spacja na pustym ekranie otwiera wybór folderu; przeciąganie zostaje |
| `a4f7ef1` | Widoczne paski odtwarzacza | w #11 / `up/tag-panel` | Jaśniejszy tor i uchwyt na ciemnym tle (token `--track`) |
| `812ff49` | Większy odtwarzacz w stopce | `up/footer-player`, #11 | Okładka, tytuł, wykonawca, format; większy Play |
| `52b6432` | Fala poziomu na żywo | `up/footer-player`, #11 | Pasek po lewej od przycisków, 3 s historii `playback://level`, słupek spada najwyżej do 80% poprzedniego, płaski przy Reduce Motion; wspólny hook `usePlaybackLevel` |
| `971108a` | Kolumny Folder i Path | `up/results-table`, #12 | Sortowanie, ucinanie „…”, pełna ścieżka w podpowiedzi, folder przeszukiwalny. Inspiracja: Fakin' The Funk (tylko widoczne zachowanie) |
| `af534e2` | Widoczne przekładanie kolumn | `up/results-table`, #12 | Uchwyt i podpowiedź na nagłówku, objaśnienie w menu kolumn; `ColumnHeader` wydzielony (limit 300 linii) |
| `c385d17` | Kolumna Verdict | `up/results-table`, #12 | OK / OK z uwagą / Doubtful / Fake / Damaged / Unreadable, kolor + ikona + słowo; legenda z licznikami; ten sam werdykt w tabeli i inspektorze (`coverage.ts`); sortowanie najgorsze na górze |
| `44d888e` | Tryb View/Edit panelu tagów | `up/tag-panel`, #13 | View tylko do odczytu: pełne wartości w jednej linii (przewijane), kopiowanie kliknięciem, encoder i wszystkie tagi rozszerzone, Folder i Path; panel poszerzany myszką (zapamiętany). `TagPanel` rozbity na mniejsze pliki |
| `96ae595` | Ukrywanie panelu tagów | `up/tag-panel`, #13 | „Zamknij” tylko chowa panel (z pytaniem o niezapisane zmiany); przycisk „Tags” przywraca; zapamiętane. Autor później dołożył własne dwie poprawki do tego (`2681c6f`, `43aea18`) |
| `085707f` | Zdarzenia etapów analizy | `up/live-analysis`, #14 | Rust zgłasza etap (odcisk, sonda, dekodowanie, wyszukiwanie transkodów) przez hook thread-local; nowe zdarzenia `analyze://status` i `analyze://file`; sygnatury analizy bez zmian |
| `3eb028f` | Ekran analizy na żywo | `up/live-analysis`, #14 | Folder, ETA (z bajtów, po 10 s), prędkość, etapy, „now processing”, werdykty na żywo, log do skopiowania (500 linii). `VerdictLegend` przyjmuje liczniki |
| `5746cc5` | Spektrogram Fast | `up/spectrogram-inspector`, #15 | Te same próbki co dla pików/przeglądu, drugi wątek, FFT 2048 bez nakładania, kolumny strumieniowane od lewej. 6 min 24/96: 3,0 s → 1,8 s; CD 2:30: 0,5 → 0,4 s. Inspiracja: Spek (GPL, tylko pomysł) |
| `d85de26` | Ładowanie „On click” | `up/spectrogram-inspector` | Przełącznik Automatically / On click i przycisk „Load spectrogram” |
| `305d773` | Pełny ekran spektrogramu | `up/spectrogram-inspector` | Czarne tło, osie kHz i czasu, skala dB, linia z danymi; przycisk lub F, wyjście F/Esc |
| `fc6d760` | Poprawka Fast od autora | w #15 | „Use the accepted attempt for Fast spectrograms”: autor potwierdza ostatni podgląd po przyjęciu źródła, z awaryjnym powrotem do Normal. Przyszła do `Improvements` z upstream |
| `0b435aa`, `fe4a33f` | Kroki otwierania w inspektorze | `up/help-menu`, #16 | Refaktor odczytu fragmentu + etapy na żywo (haszowanie, dekodowanie z paskiem, prędkość, czas do końca) |
| `d9b9866` | Wybór jakości/ładowania w menu Spectrograms | `up/help-menu` | Znaczniki zsynchronizowane z paskiem narzędzi |
| `f9fd3bd` | Menu Help i okno pomocy | `up/help-menu` | 5 tematów; werdykty z `verdict.ts`, kolumny z rekordu typowanego `ColumnKey` (nowa kolumna bez opisu się nie kompiluje) |
| `6c9b138` | Lista formatów w README | `up/readme-formats`, #18 | Tabela zamiast nieaktualnej sekcji o Opus/APE. **Zmergowane** |
| `b409eda` | Skrypt korpusu testowego | `up/test-corpus`, #19 | `tools/test-corpus/make.sh` + `MANIFEST.tsv`: 27 plików w ok. 3 s, dźwięk syntetyczny. **Zmergowane** |
| `50ed788`, `f0c8060` | AIFF wg `COMM` + notatka o M4A | `up/aiff-aac`, #20 | Granica audio z `numSampleFrames` (Symphonia 0.5.5 liczy 2 ramki za dużo); notatka, które kodery M4A AAC są odrzucane. W `main` jest notatka (`5780fee`) i poprawka autora (#25) zamiast mojej |
| `0f83e6b` | Szacowany bitrate źródła | `up/source-estimate`, #21 | Kolumna „Est. source”: górna granica z odcięcia pasma względem enkodowań referencyjnych; ⚠ i werdykt Doubtful przy deklaracji ≥ 1,2 × granica. Inspiracja: Fakin' The Funk (tylko pomysł). ~~**Nie w `main`**~~ **Zastąpione 25.12 przez Bitrate + Est. bitrate (`b3983dd`, PR #44)** |
| `1ff2efa` | Menu Tools | `up/tools-menu`, #22 | „Add Missing MD5 Signatures…” (zapis 16 bajtów na miejscu, po pełnym zdekodowaniu, z weryfikacją i przywróceniem zer) oraz „Check for Updates…” (GitHub, SHA-256, brak cichej instalacji). ~~**Nie w `main`**~~ **Zmergowane 21.12** |
| `e211e64` | Okno Settings | `up/settings`, #23 | Tools › Settings… (⌘,): wybór testów analizy (14 w 5 grupach + preset), spektrogramy, inspektor, tagi, aktualizacje; ponowna analiza dolicza tylko brakujące. ~~**Nie w `main`**~~ **Zmergowane 21.12** |

## Commity tylko w forku (nie idą do PR)

| Commit | Co |
| --- | --- |
| `389e9ae` | (**od 21.12 także u autora, PR #27**) `AGENTS.md`: wolno studiować inne projekty, zakaz kopiowania (licencja, brak kodu/stałych/tekstów, niezależna prawda w testach, notatka o źródłach) |
| `a0c1e19` + `c522bcb` (fixup) | Skrócone `AGENTS.md` o połowę, `CLAUDE.md` z praktycznym obiegiem pracy w forku i regułą „po pracy aktualizuj README, `docs/`, Help i notatki” |
| `7da1573` + `1f63745` (fixup) | README „Inspirations”: Spek i Fakin' The Funk, tylko pomysły |

## Commity autora, które weszły do `Improvements` przez merge (nie moje)

`1a88812` (odtwarzanie przy przewijaniu w inspekcji), `17bdc46` (Aède: szybsze przewijanie FLAC), `948982d` (opis ponownego użycia kontrolek Phémios), `503889b` (ponowne użycie zweryfikowanych spektrogramów), `af250c7` (drop zone, raport, okładka), `f1b3059` (panele boczne o regulowanej szerokości), `5bbb6aa` (migotanie przy przewijaniu), `fc6d760` (poprawka Fast). Dlatego `af250c7` zastępuje u autora mój #10 (klik w ekran startowy): w `Improvements` mam oba.

## Co z tego jest już u autora

- **W upstream `main`:** seria 1 (#9, #12, #14, #13/#11 jako `91f3f7d` i `57adcb0`, Fast, Help, pełny ekran), #18, #19, notatka M4A (`5780fee`).
- ~~**Poza `main`:** #21, #22, #23 oraz #10, #20 w oryginalnej postaci.~~ **Nieaktualne:** #22 i #23 zmergowane, #21 zastąpiony przez #44, a #10 i #20 zastąpiły poprawki autora.
- **Do zrobienia po mojej stronie:** F3 (reszta), F5, F6 i pomysły 3–11 (zob. plan serii 2); ~~po scaleniu autora do `main` gałęzie #21–#23 trzeba przebudować, bo `main` urósł o jego zmiany w wynikach, panelu tagów i stopce.~~ **Zrobione.**

## Ryzyka z samego kodu

- **Pliki blisko limitu 300 linii** (`AGENTS.md`): już przy serii 1 trzeba było wydzielać `ColumnHeader`, nagłówek i pasek zapisu panelu tagów; Settings (51 plików, ok. 2,1 tys. linii) i Tools (38 plików, ok. 1,5 tys.) to najtrudniejsze do recenzji PR-y.
- **Zapis do plików audio (Tools › MD5)** to pierwsza funkcja zmieniająca pliki poza edytorem tagów. Zabezpieczenia są w opisie commita; nie sprawdzałem ich w kodzie.
- ~~**Łańcuch gałęzi:** #23 zawiera #22, a ten #16; mergowanie z pominięciem kolejności daje te same commity w kilku PR-ach.~~ **Nieaktualne:** wszystkie zmergowane.
