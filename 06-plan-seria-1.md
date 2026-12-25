# Plan pierwszej serii zmian (gałąź `Improvements`)

Stan na 17.12.2026, baza: upstream `main` `a3f1b2c` (po 0.12.1), scalony do `Improvements` (`b746e60`).
Ten plan powstał z Twojej listy punktów 1–20. Numery w nawiasach, np. **(p. 6)**, to numery z Twojej wiadomości.

**Cała seria zrobiona i jest u autora.** Skreślenia dodane 25.12.

## Zasady tej serii

1. **Jedna zmiana = jeden commit** na gałęzi `Improvements`. Commity są małe i niezależne, żebyś mógł je potem rozdzielić na PR-y, jak zechcesz.
2. **Nic nie idzie na GitHuba bez Twojej zgody.** Wypycham do `origin/Improvements` dopiero, gdy powiesz.
3. **Najpierw makiety, potem kod (p. 12).** Każda zmiana wyglądu dostaje makietę HTML/CSS z kolorami aplikacji. Kod piszę dopiero, gdy ją zaakceptujesz.
4. **Inspiracje, nie kopie (p. 1, AGENTS.md).** Studiuję zachowanie i pomysły innych programów (Spek, Fakin' The Funk, Audacity, iZotope RX), ale kod piszę od zera pod architekturę FlacCompagnon. Nie kopiuję kodu, tekstów ani stałych. Każda inspiracja dostaje jedną linię w opisie commita (program, pomysł, licencja) i wpis w nowej sekcji README „Inspirations”.
5. **Dokumentacja razem z kodem (p. 1).** Każdy commit, który zmienia zachowanie, aktualizuje w tym samym commicie `README.md`, `docs/user-guide.md` (i `docs/fr/`, jeśli dotyczy) oraz `docs/spectrograms.md`, jeśli zmienia spektrogram.
6. **Notatki z gałęzi `notes` są źródłem kierunku (p. 9).** Punkty odwołują się do pozycji z raportu „Konkurencja FlacCompagnon i pomysły” (np. „roadmapa #18”).
7. **Teksty w UI po angielsku.** Inspektor ma też wersję francuską (`t("…", "…")`), więc nowe teksty w inspektorze dostają oba języki.
8. **Weryfikacja przed każdym commitem:** `npx tsc --noEmit`, `npm run build`, `cargo test`, `cargo clippy`. Na koniec sam klikam aplikację (p. 2), potem uruchamiam ją dla Ciebie (p. 3).

## Ustalenia z kodu, które zmieniają zakres

- ~~**Przekładanie kolumn (p. 13) już istnieje**, ale jest ukryte: trzeba przytrzymać nagłówek kolumny przez ok. 0,35 s i dopiero wtedy przeciągnąć (`src/components/useColumnDrag.ts`). Nie ma żadnej podpowiedzi, więc nikt tego nie odkryje. Zadanie to więc **pokazanie tej funkcji**, a nie pisanie jej od nowa.~~ **Zrobione 17.12 (`a3ee93d`).**
- ~~**Napis „Analyzing…” bez nazwy pliku (p. 7)** ma prostą przyczynę. Postęp przychodzi z Rusta dopiero, gdy pierwszy plik jest **skończony**. Wcześniej program przechodzi foldery, sprawdza, które pliki można wziąć z poprzednich wyników, i równolegle dekoduje kilka plików do pamięci. Interfejs o niczym z tego nie wie.~~ **Zrobione 17.12 (`50ff864`).**
- ~~**Wolny spektrogram w inspektorze (p. 16).** Po otwarciu inspektora cały utwór jest dekodowany do pamięci (`open_inspection` → `Source::open`), a potem liczona jest pełna transformata STFT na każdej ramce. Zanim zaprojektuję tryb Fast, **zmierzę, ile trwa każdy etap** (dekodowanie, FFT, rysowanie). Od tego zależy, co da się przyspieszyć.~~ **Zrobione 17.12: tryb Fast (`7d69310`).**
- ~~**„Partial analysis” (p. 18)** to werdykt inspektora (`src/inspection/AnalysisResults.tsx`), gdy brak ostrzeżeń, ale nie wszystkie testy dały wynik. Przykłady: plik z wczytanego raportu bez części pomiarów, format, dla którego test transkodowania nie działa (np. inna częstotliwość niż 32/44,1/48 kHz), analiza wybranych testów albo test, który nie dał rozstrzygnięcia.~~ **Zrobione 17.12 (`eccb94f`); dziś pokazuje to lista „Checks without results”.**
- ~~**Pasek odtwarzacza ma już poziom głośności na żywo** z Rusta (`playback://level`, ok. 16 razy na sekundę, używany przez „słupki equalizera” w wierszu). Wizualizację przy przycisku Play (p. 10) można zbudować na tym bez nowego kodu audio.~~ **Wykorzystane (`685b40b`).**

## Kolejność prac

Etap A: rzeczy bez nowego wyglądu, od razu do kodu. Etap B: makiety do akceptacji. Etap C: kod zmian wyglądu. Etap D: spektrogram Fast (najwięcej pracy).

### Etap A: bez makiet

| Commit | Co | Punkty | Gdzie w kodzie | Uwagi |
| --- | --- | --- | --- | --- |
| ~~A2~~ | ~~Wyjaśnienie „Partial analysis”: podpowiedź (tooltip) i linijka pod werdyktem z listą testów, które nie dały wyniku i dlaczego~~ | ~~p. 18~~ | ~~`src/inspection/AnalysisResults.tsx`, `docs/user-guide.md`~~ | ~~EN + FR. Test: każdy powód „niepełnej” analizy daje właściwy opis~~ **Zrobione (`eccb94f`)** |
| ~~A3~~ | ~~Kliknięcie w ekran startowy otwiera wybór folderu do analizy (przeciąganie nadal działa)~~ | ~~p. 14~~ | ~~`src/components/Dropzone.tsx`, `src/api.ts` (okno wyboru folderu Tauri)~~ | ~~Mała zmiana tekstu, np. „Drop or click to choose a folder”. Zachować natywne przeciąganie (AGENTS: „Behaviour to preserve”)~~ **Zrobione (`92996a6`; w `main` klik otwiera wybór folderu)** |

### Etap B: makiety do akceptacji (jedna strona z wariantami)

Jedna strona HTML z kolorami i czcionkami aplikacji (`theme.css`), pokazana Ci przed kodowaniem. Na każdy punkt 2–3 warianty do wyboru (**wszystkie zaakceptowane 17.12**):

1. ~~Kolumna z werdyktem po prawej (p. 8).~~
2. ~~Panel postępu analizy z ETA i szczegółami (p. 6, 7, 15).~~
3. ~~Większy, ładniejszy odtwarzacz z lepiej widocznymi paskami i wizualizacją na żywo (p. 4, 10, 11).~~
4. ~~Pasek spektrogramu: Fast/Normal, Auto/Na żądanie, pełny ekran (p. 16, 17, 19).~~
5. ~~Panel tagów w trybie „tylko podgląd” i „edycja” (p. 20).~~
6. ~~Podpowiedź do przekładania kolumn i kolumna „Folder” (p. 5, 13).~~

### Etap C: kod zmian wyglądu (po akceptacji makiet)

| Commit | Co | Punkty | Gdzie w kodzie | Jak | Inspiracja |
| --- | --- | --- | --- | --- | --- |
| ~~C1~~ | ~~Lepiej widoczne paski odtwarzacza (postęp utworu, głośność) na ciemnym tle~~ | ~~p. 4~~ | ~~`PlaybackSeekBar.css`, `PlaybackOutputControls`~~ | ~~Jaśniejszy tor, wyraźniejsze wypełnienie i uchwyt. Kolory tylko z tokenów `theme.css`. Sprawdzić kontrast ≥ 3:1 (WCAG dla elementów graficznych)~~ | – **Zrobione (`925da0b`)** |
| ~~C2~~ | ~~Większy, ładniejszy odtwarzacz~~ | ~~p. 11~~ | ~~`Footer.tsx`, `PlaybackTransport.*`~~ | ~~Wyższy pasek, większy przycisk Play, tytuł i wykonawca obok. Rozmiary dopasowane do sąsiednich elementów (AGENTS: zasada rozmiaru kontrolek)~~ | ~~Odtwarzacze Apple Music, Qobuz (tylko układ)~~ **Zrobione (`075a94d`)** |
| ~~C3~~ | ~~Wizualizacja na żywo obok Play~~ | ~~p. 10~~ | ~~nowy komponent, np. `PlaybackScope.tsx`~~ | ~~Mała przewijana „fala” z historii poziomu `playback://level`. Prawdziwe pasma częstotliwości wymagałyby FFT w wątku audio, więc to dopiero ewentualny krok drugi~~ | – **Zrobione (`685b40b`)** |
| ~~C4~~ | ~~Kolumny „Folder” i „Path”~~ | ~~p. 5~~ | ~~`resultColumns.tsx`, `format.ts`~~ | ~~Folder nadrzędny i pełna ścieżka, sortowanie, włączane w menu kolumn jak MD5~~ | ~~Fakin' The Funk~~ **Zrobione (`d8dba0e`)** |
| ~~C5~~ | ~~Widoczne przekładanie kolumn~~ | ~~p. 13~~ | ~~`useColumnDrag.ts`, `ColumnMenu.tsx`~~ | ~~Kursor „chwytaka” po najechaniu na nagłówek, krótsze przytrzymanie, przeciąganie także w menu kolumn (prawy klik), przycisk „Reset column order”~~ | – **Zrobione (`a3ee93d`)** |
| ~~C6~~ | ~~Kolumna werdyktu (kolor + legenda w podpowiedzi i pod tabelą)~~ | ~~p. 8~~ | ~~`core` lub `src/format.ts` (jedna funkcja werdyktu), `resultColumns.tsx`, `AnalysisResults.tsx`~~ | ~~Poziomy: **OK**, **Doubtful** (wątpliwości), **Fake** (upscaled / upsampled / transcoded), **Damaged** (zła suma MD5, błędy dekodowania, kliki/dropouty), **Unreadable** (błąd odczytu). Kolor + ikona + tekst. Jedna funkcja dla tabeli i inspektora (AGENTS: nie duplikować zachowania). Test na każdy poziom~~ | ~~Fakin' The Funk (jeden werdykt na plik), roadmapa #18 i #19~~ **Zrobione (`6702776`; autor później zastąpił kolumnę filtrami i Detections)** |
| ~~C7~~ | ~~Tryb tagów „tylko podgląd” / „edycja”~~ | ~~p. 20~~ | ~~`TagPanel.tsx`, `useTagEditor.ts`~~ | ~~Przełącznik w nagłówku panelu. W podglądzie pola tylko do odczytu, bez przycisków zapisu i wyszukiwania online. Wybór zapamiętany~~ | – **Zrobione (`23e03c6`)** |

### Na koniec serii

| Commit | Co |
| --- | --- |
| ~~Z1~~ | ~~Sekcja README „Inspirations” z listą wszystkich inspiracji serii (tylko fork)~~ **Zrobione (`d2a202c`)** |

### Etap D: postęp na żywo i spektrogram

| Commit | Co | Punkty | Gdzie w kodzie | Jak |
| --- | --- | --- | --- | --- |
| ~~D1~~ | ~~Etapy przed analizą: „Scanning folders… 1 234 files found”, „Checking previous results…”, potem lista plików, które są **teraz** analizowane~~ | ~~p. 7, 15~~ | ~~`src-tauri/src/commands/analysis.rs`, `batch.rs`, `useAnalysis.ts`, `Progress.tsx`~~ | ~~Nowe zdarzenia postępu: etap, plik rozpoczęty, plik skończony. Typy w `src/types.ts`~~ **Zrobione (`aef5e15`)** |
| ~~D2~~ | ~~ETA i tempo analizy~~ | ~~p. 6~~ | ~~`Progress.tsx`, nowa czysta funkcja w `format.ts`~~ | ~~Szacunek liczony z przetworzonych **bajtów**, nie plików (duży plik hi-res trwa dłużej). Pokazywany dopiero po kilku plikach lub ok. 10 s (zalecenie NN/g z raportu). Test jednostkowy funkcji ETA~~ **Zrobione (`50ff864`)** |
| D3 | Szczegóły na żywo w pozostałych długich procesach: konwersja, generowanie spektrogramów, głośność albumu, otwieranie inspektora („Decoding…”, „Computing spectrogram…”) | p. 15 | `useAnalysis.ts`, `ConvertPanel`, `inspection` | Ten sam komponent postępu wszędzie **Częściowo:** otwieranie inspektora pokazuje etapy na żywo (`e50cea9`); wspólnego, tak samo dokładnego ekranu dla konwersji i PNG nie ma |
| ~~D4~~ | ~~Pomiar czasu etapów spektrogramu~~ | ~~p. 16~~ | ~~`spectrogram/`, `inspection/mod.rs`~~ | ~~Tylko pomiar i notatka z liczbami. Bez zmian w zachowaniu i bez commita, jeśli nic nie trzeba zmieniać~~ **Zrobione: wyniki pod tabelą „Postęp”** |
| ~~D5~~ | ~~Spektrogram **Fast**~~ | ~~p. 16~~ | ~~`spectrogram/src/analysis/`, `inspection/mod.rs`~~ | ~~Własny kod. Pomysł znany ze Speka i opisany w podręcznikach DSP: zamiast liczyć FFT na każdej ramce i potem uśredniać, liczymy jedną FFT na kolumnę pikseli w równych odstępach, z mniejszym FFT. Jeśli głównym kosztem jest dekodowanie, Fast dekoduje tylko potrzebne fragmenty (przeskakiwanie w pliku). Obraz jest mniej dokładny i pomiary inspektora muszą to uczciwie opisać~~ **Zrobione (`7d69310`)** |
| ~~D6~~ | ~~Wybór Fast/Normal na pasku inspektora~~ | ~~p. 16~~ | ~~`inspection/PlotToolbar.tsx`, `model.ts`~~ | ~~Wybór zapamiętany. Normal zostaje domyślny, dopóki autor nie zdecyduje inaczej~~ **Zrobione (`7d69310`)** |
| ~~D7~~ | ~~Spektrogram automatycznie albo po kliknięciu „Load”~~ | ~~p. 17~~ | ~~`TrackInspector.tsx`, `Inspector.tsx`~~ | ~~Przełącznik na pasku. W trybie „Na żądanie” zmiana utworu pokazuje przycisk „Load spectrogram” zamiast od razu dekodować~~ **Zrobione (`c682dd4`)** |
| ~~D8~~ | ~~Pełny ekran spektrogramu~~ | ~~p. 19~~ | ~~`Inspector.tsx`, `SignalPlot.tsx`~~ | ~~Przycisk i klawisz F, Esc wychodzi. Zoom, markery i oś działają tak samo~~ **Zrobione (`3304093`)** |

## Testy, które zrobię sam (p. 2)

~~Po napisaniu całości uruchamiam aplikację i przechodzę scenariusz: analiza folderu z wieloma plikami (postęp, ETA, etapy), anulowanie, wczytanie raportu JSON, werdykty na plikach ze znanym wynikiem, odtwarzanie (paski, wizualizacja), kolumny (folder, przekładanie), tagi w obu trybach, inspektor (Fast/Normal, Auto/Load, pełny ekran). Na koniec uruchamiam aplikację dla Ciebie (p. 3).~~ **Zrobione 17–19.12.**

## Decyzje (17.12.2026)

1. **Werdykt (p. 8):** zwykła kolumna w tabeli, obok tytułu i innych danych, oznaczona kolorem. Legenda po najechaniu kursorem oraz na dole tabeli.
2. **Folder (p. 5):** nowe kolumny w tabeli, tak jak MD5: **Folder** i **Path** (pełna ścieżka), jak w Fakin' The Funk.
3. **Sekcja README „Inspirations”:** tylko w forku. Dlatego trafi do **jednego osobnego commita na końcu serii**, który pomijasz przy PR-ach do autora. Commity z funkcjami mają inspirację tylko w opisie commita (zasada autora).
4. **Spektrogram:** Normal zostaje domyślny, Fast jako wybór. Fast wzorujemy na sposobie działania Speka (pomysł, nie kod: Spek jest na GPL, więc jego kodu nie wolno przenosić).

## Ryzyka

- **Zmiany UI wymagają zgody autora.** Zielone światło dotyczy kolejnych zmian, ale werdykt (roadmapa #18) i większy odtwarzacz zmieniają układ. Przy PR-ach warto opisać je jako propozycję z makietą.
- **Werdykt to obietnica.** Detektory Upscaling i Upsampling autor opisuje jako wymagające walidacji. Poziom „Fake” musi więc mieć uczciwy opis („likely”), a nie udawać pewności.
- **Fast nie może dawać innych pomiarów.** Tryb Fast zmienia tylko obraz. Werdykty i liczby z analizy zostają bez zmian.
- **Rozmiar plików.** `TagPanel.tsx` (302 linie) i `ResultsTable.tsx` (300) są już na limicie AGENTS.md. Każda zmiana w nich zaczyna się od wydzielenia części do osobnego pliku.

## Makiety: uwagi i decyzje (17.12.2026)

Makiety: [FlacCompagnon – makiety serii 1](https://claude.ai/artifact/QaGpXxtGXBvSCtynZesrz4) (prywatne).

1. **Tabela:** zaakceptowana. Warunek: nic na nic nie najeżdża. Podpowiedź pojawia się z opóźnieniem pod kursorem, poza wierszem; długie ścieżki ucinają się „…” w swojej kolumnie, pełna ścieżka w podpowiedzi.
2. **Postęp:** jak najwięcej danych. Wariant B (etapy + pliki liczone teraz) plus **wariant C: dziennik na żywo w stylu terminala** (czas, zdarzenie, plik, czasy etapów, wynik; można skopiować).
3. **Odtwarzacz:** zaakceptowany, ale fala na żywo **po lewej stronie przycisków** (przed „Poprzedni”).
4. **Pełny ekran spektrogramu:** surowy, w stylu Speka: czarne tło, cienkie osie kHz i czasu, pasek skali dB, linia z danymi pliku czcionką o stałej szerokości, bez ozdób.
5. **Tagi:** zaakceptowane. Wartości **pełne i w jednej linii**: przewijanie w poziomie po najechaniu (istniejący `MarqueeText`), pełny tekst w podpowiedzi, kopiowanie kliknięciem, panel można poszerzyć. W trybie View także Folder i Path.

## Postęp (17.12.2026)

Commity na `Improvements` (wysłane do `origin/Improvements` 17.12; od 19.12 historia przepisana lokalnie, patrz niżej):

| Commit | Punkt | Zmiana |
| --- | --- | --- |
| `eccb94f` | p. 18 | Wyjaśnienie „Partial analysis” z listą brakujących testów |
| `92996a6` | p. 14 | Kliknięcie ekranu startowego otwiera wybór folderu |
| `925da0b` | p. 4 | Widoczne paski odtwarzacza i postępu (nowy token `--track`) |
| `075a94d` | p. 11 | Większy odtwarzacz: okładka, tytuł, wykonawca, format |
| `685b40b` | p. 10 | Fala na żywo po lewej od przycisków |
| `d8dba0e` | p. 5 | Kolumny Folder i Path |
| `a3ee93d` | p. 13 | Widoczne przekładanie kolumn (uchwyt, podpowiedź) |
| `6702776` | p. 8 | Kolumna Verdict z legendą; ten sam werdykt i te same ostrzeżenia co w inspektorze |
| `23e03c6` | p. 20 | Tryb View/Edit w panelu tagów |
| `aef5e15` | p. 6, 7, 15 | Rust zgłasza na bieżąco etap każdego pliku i każdy skończony plik |
| `50ff864` | p. 6, 7, 15 | Ekran analizy: ETA, kafelki, etapy, „Now processing”, werdykty na żywo, dziennik (makieta 2b) |
| `7d69310` | p. 16 | Tryb Fast spektrogramu: liczony w tym samym przejściu co dekodowanie, rysowany od lewej |
| `c682dd4` | p. 17 | Ładowanie spektrogramu Automatically / On click z przyciskiem „Load spectrogram” |
| `3304093` | p. 19 | Surowy pełny ekran w stylu Speka (przycisk albo F, wyjście F/Esc) |
| `d2a202c` | Z1 | README „Inspirations” (tylko fork, nie do PR upstream) |

Pomiar przed trybem Fast (wersja release): plik 6 min 24/96 kHz: Normal 3,0 s (otwarcie 1,6 s + widmo 1,5 s), Fast 1,8 s; utwór CD 2:30: 0,5 s → 0,4 s. Najwięcej czasu zabiera dekodowanie, więc dalsze przyspieszenie wymagałoby równoległego dekodowania kawałków pliku (pomysł na później).

Etap D skończony. ~~Czeka: zgoda na wysłanie do `origin/Improvements`.~~ **Stan na 20.12:** commity tej serii są w upstream `main` (zmergowane przez autora; część PR-ów, np. #9, #12, #14, wprost). ~~Nie znalazłem w `main` odpowiednika p. 14 (klik w ekran startowy): autor dodał własny `Restore the drop zone…`, więc ten punkt jest do sprawdzenia.~~ **Sprawdzone 25.12: klik w ekran startowy działa w `main` (`f92857d`).** Wysłane (stan `origin/Improvements` = `7da1573` 20.12).

## Poprawki po testach (19.12.2026)

Siedem uwag po pierwszych testach. Poprawki do istniejących funkcji wlane do ich commitów (historia przepisana, `git rebase --autosquash`), nowe rzeczy jako osobne commity. Commit „Inspirations” znów jest ostatni.

| Commit | Uwaga | Zmiana |
| --- | --- | --- |
| `903410e` (przepisany) | 1, 2 | Tryb View pokazuje Encoder i wszystkie tagi rozszerzone; szerokość panelu tagów zmieniana myszką (zapamiętana, podwójne kliknięcie = domyślna) |
| `551555b` (przepisany) | 3 | Nowy poziom „OK z małym !” dla uwag o masteringu (true peak > 0 dBTP, klik, faza, wąskie wysokie tony). Clipping, dropout i problemy z autentycznością nadal „Doubtful” |
| `56520b9` (przepisany) | 3 | Ekran analizy nie liczy „OK !” jako problemu |
| `5e0cdb5` (przepisany) | 4 | Fala obok odtwarzacza bez pustych kropek (słupek opada najwyżej do 80% poprzedniego) |
| `af5502a` | 5 | Refaktor: odczyt fragmentu utworu w osobnym module (limit 300 linii) |
| `e50cea9` | 5 | Otwieranie utworu w inspektorze: etapy na żywo, pasek dekodowania, prędkość, czas do końca |
| `0a6cbb1` | 6 | Menu Spectrograms: Inspector Quality (Normal/Fast) i Inspector Loading (Automatically/On Click) |
| `2911fed` | 7 | Menu Help i okno pomocy (5 tematów; werdykty i kolumny z tych samych źródeł co tabela) |
| `22acf9a` | Z1 | README „Inspirations” (tylko fork) |

~~Kopia sprzed przepisania: tag `backup/before-autosquash`. Wysłanie wymaga `git push --force-with-lease` na `origin/Improvements`; lokalne gałęzie `pr/*` wskazują jeszcze stare commity.~~ **Nieaktualne:** `Improvements` i `pr/*` już nie są używane.
