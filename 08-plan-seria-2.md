# Plan drugiej serii zmian (gałąź `Improvements`)

Stan na 20.12.2026. Baza: `Improvements` po serii 1 (`7da1573`, wysłane do `origin/Improvements`). Numery **(p. N)** to numery z Twojej wiadomości z 20.12.

Zasady jak w serii 1 ([06-plan-seria-1.md](06-plan-seria-1.md)): jeden commit na zmianę, makiety przed kodem wyglądu, inspiracje tylko jako pomysł, dokumentacja w tym samym commicie. Nowe od tej serii: **po każdej pracy aktualizuję README, `docs/`, okno Help i notatki** (zapisane w `CLAUDE.md`, p. 3).

Makiety: [FlacCompagnon – makiety serii 2](https://claude.ai/artifact/DQHs4cWeGJ14NkpyxH2kf4) (prywatne).

## Zrobione od razu (20.12)

| Commit | Punkt | Zmiana |
| --- | --- | --- |
| – | p. 0 | ~~Usunięty stary build `target/debug/bundle/macos/FlacCompagnon.app`~~ |
| `c522bcb` (fixup) | p. 3 | ~~`CLAUDE.md`: po każdej pracy aktualizować README, `docs/`, okno Help, podpowiedzi i notatki (skreślać, nie usuwać)~~. Commit `fixup!` do commita z `CLAUDE.md`; wlanie go wymaga przepisania historii (`--force-with-lease`) |
| notes `Stop tracking .DS_Store` | p. 6 | ~~`.DS_Store` usunięty z gałęzi `notes`, dodany `.gitignore`~~ |
| `6c9b138` | p. 10 | ~~README „Supported formats”: tabela zamiast nieaktualnej sekcji „Opus and APE: waiting on Symphonia”~~. Opus, APE, WavPack, Musepack, DSF/DFF, DST i SACD ISO są dekodowane natywnie; FFmpeg tylko dla nietypowych profili DSD. Przy okazji poprawione zdanie o resamplerze w konwersji |
| `b409eda` | p. 5 | ~~Skrypt `tools/test-corpus/make.sh` + `MANIFEST.tsv` z oczekiwanym wynikiem~~. 27 plików w 3 s, ok. 40 MB, dźwięk syntetyczny (bez praw autorskich). Pliki generowane, nie w gicie (decyzja niżej) |
| – | p. 7 | ~~Ten plan; skreślenia w [05-pomysly.md](05-pomysly.md), [06-plan-seria-1.md](06-plan-seria-1.md) i mapie drogowej~~ |

## Co pokazał korpus (CLI 0.12.1 release, 70 s na 27 plików)

Wszystkie oczekiwane werdykty się zgadzają: upscaled, upsampled, każdy transkod MP3 i AAC (także Apple AAC 256 i LAME V0 bez odcięcia), brak MD5, zły MD5, obcięty plik, WAV z rozszerzeniem `.flac`. Opus 128 → FLAC nie jest wykrywany (zgodnie z opisem metody).

Odcięcie zmierzone przez aplikację (podstawa szacunku bitrate'u, p. 1):

| Źródło | Odcięcie |
| --- | --- |
| AAC (FFmpeg) 128 | 16,6 kHz |
| LAME 128 CBR, LAME V5 | 16,8 kHz |
| LAME 192 CBR, LAME V2 | 18,9 kHz |
| LAME 256 CBR | 19,6 kHz |
| LAME 320 CBR | 20,3 kHz |
| Opus 128 | 20,5 kHz |
| LAME V0, AAC 256 (FFmpeg i Apple) | brak odcięcia (22,05 kHz) |

Przy okazji znalezione **błędy w aplikacji** (do zgłoszenia autorowi):

1. ~~**AIFF w ogóle się nie analizuje**: „decode error: incomplete audio stream” dla AIFF z FFmpeg i z `afconvert` Apple. Kontrola liczby ramek w `core/src/decode/mod.rs` (`validate_decoded_frames`) odrzuca plik, czyli Symphonia zwraca mniej ramek, niż deklaruje nagłówek.~~ **Naprawione 20.12**: Twoja poprawka (granica audio wg `COMM`, `50ff864`) została w upstream zastąpiona wspólną poprawką autora, PR #25 `Use the shared AIFF frame boundary fix` (`457e56d`, zmergowany do `main`).
2. **AAC w `.m4a` z FFmpeg i z Apple `afconvert` jest odrzucane**: „AAC requires one explicit full-track edit…” i „missing AAC MP4 timing header”. To celowa ostrożność (brak listy edycji = niepewny początek), ale odrzuca typowe pliki. ~~Opisać, które kodery to dotyczy~~ **Zapisane w dokumentacji (`5780fee`, w upstream `main` przez PR #25)**; zmiana zasad przyjmowania plików pozostaje decyzją autora (jego czytnik Aède).
3. ~~WavPack: „Authenticity analysis was not requested” zamiast „Not tested” (pasuje do p. 11).~~ **Naprawione 25.12 (`4279c12`, gałąź `up/wavpack-not-available`, PR do otwarcia u autora):** podawany jest prawdziwy powód.

## Do zrobienia po akceptacji makiet

| # | Co | Punkty | Gdzie w kodzie | Jak |
| --- | --- | --- | --- | --- |
| ~~F1~~ | ~~Szacowany bitrate źródła: kolumna „Est. source” i linia w inspektorze~~ **Zrobione 20.12 (`0f83e6b`), wariant A** | p. 1 | `core/src/analysis/lossy.rs` (nowa funkcja obok `bandwidth_hint`), `types.rs`, `src/types.ts`, `resultColumns.tsx`, `columnHelp.ts`, `AnalysisResults.tsx`, CLI | Klasa z odcięcia według naszej tabeli z korpusu (nie z FtF). Dla plików stratnych zawsze, dla bezstratnych tylko przy wykrytym transkodzie (kodek z wyniku siatki). „Full band” powyżej ~20,8 kHz, „Not tested” gdy nie da się ocenić. Testy na plikach z korpusu (prawda niezależna: wiemy, czym je zakodowano) |
| ~~F2~~ | ~~Zawyżony bitrate pliku stratnego~~ **Zrobione w tym samym commicie (`0f83e6b`)** | p. 8 | ten sam moduł, `verdict.ts` | ⚠ i „Lossy · check”, gdy klasa z pasma jest wyraźnie niższa od deklarowanego bitrate'u (np. 320 z 192). Istniejący „Bandwidth hint” autora zostaje, liczony tą samą funkcją, żeby się nie rozjechały (AGENTS: jedna funkcja). Prawdziwa metoda forensyczna (Yang 2009, mało małych współczynników MDCT) to osobny projekt na później |
| F3 | Uczciwe sformułowania (**jeszcze nie zrobione**; błąd 3 z listy wyżej to ten sam temat) | p. 11 | `verdict.ts`, `detections.rs` (teksty), `AnalysisResults.tsx`, Help | „Consistent with an MP3/AAC source”, „Likely fake lossless”, „Not tested: …” zamiast kreski tam, gdzie test nie ma zastosowania (powyżej 48 kHz, WavPack/APE/Musepack, Opus/Vorbis jako źródło). Tylko tekst, układ bez zmian **Częściowo:** są „Checks without results” z powodem, „Not tested” przy Est. bitrate i opis częstotliwości spoza zakresu; błąd 3 (WavPack) naprawiony, a „Consistent with an MP3/AAC source” i „Likely fake lossless” nie wprowadzono |
| ~~F4~~ | ~~Dodawanie brakującej sygnatury MD5 do FLAC~~ **Zrobione 20.12 (`1ff2efa`), menu Tools** (zapis 16 bajtów na miejscu zamiast pliku tymczasowego: zachowuje inode, atrybuty i tagi; przy nieudanej weryfikacji przywraca zera) | p. 2 | `services/` (nowy moduł zapisu STREAMINFO), `src-tauri/src/commands/`, `menu.rs`, `api.ts`, okno potwierdzenia | MD5 zdekodowanego dźwięku (ten sam układ bajtów co `flac`), zapis 16 bajtów w STREAMINFO przez plik tymczasowy i podmianę, potem ponowna weryfikacja. Pomija pliki z sygnaturą. Test: wynik zgodny z `flac` (MD5 z pliku zakodowanego przez `flac` = MD5 wpisane przez nas po wyzerowaniu) |
| F5 | Historia czasów analizy i ETA od pierwszej sekundy | p. 4 | `src-tauri/src/commands/analysis_status.rs` (zapis), nowy plik `analysis-timings.json` w folderze danych aplikacji, `analysisStatusFormat.ts` | Tempo w bajtach/s na grupę plików (CD, hi-res, DSD, stratne) i wątek, ostatnie ~50 analiz. Na starcie szacunek z historii, w trakcie płynne przejście na bieżące tempo. Test jednostkowy funkcji szacunku |
| F6 | Pamięć wyników między sesjami | p. 9 | `src-tauri/src/commands/analysis.rs` (`ListedEvidence`, `analysis_paths`), nowy moduł cache, `menu.rs` | Wynik pełnej analizy zapisany w folderze danych (ok. 4,5 KB na plik). Ponowne użycie tylko przy tej samej ścieżce, rozmiarze, dacie zmiany i aktualnym dekoderze (istniejąca logika `is_current`). Opcja w menu i „Forget Saved Results…” |

Kolejność: ~~F3 (sam tekst) → F1 → F2 → F4 →~~ F5 → F6. Każdy z testami i aktualizacją README, `docs/user-guide.md`, `docs/fr/user-guide.md` i okna Help.

## ~~F1 + F2: jak to ostatecznie działa (20.12)~~

**Zastąpione 25.12 (`b3983dd`, PR #44):** zamiast kolumny „Est. source” są dwie kolumny obok siebie, **Bitrate** i **Est. bitrate**, dla każdego pliku. Poniżej stary opis; tabela odcięć nadal jest podstawą szacunku.

- Szacunek to **górna granica**: „~192 kbps” = pasmo typowe dla ok. 192 kbps lub mniej. Tabela odcięć zmierzona przez naszą aplikację na korpusie: LAME 3.100 (przez FFmpeg) i LAME 4.1 dają identyczne wartości; AAC z FFmpeg i z Apple różnią się o 2 kHz przy 128 kbps (16,6 vs 18,7 kHz), więc dla AAC granica musi pasować do obu.
- **Zmiana względem makiety:** dla plików bezstratnych nie podajemy nazwy kodeka, tylko „MP3/AAC ~192 kbps”. Korpus pokazał, że test siatki nie odróżnia wiarygodnie MP3 od AAC (FFmpeg AAC 256 → FLAC wyszedł jako „MP3”, inne AAC jako „oba”).
- ⚠ i werdykt „Doubtful”, gdy plik stratny deklaruje ≥ 1,2 × granicę. Na korpusie: MP3 320 z 192 → ⚠ ~192, MP3 320 z 128 → ⚠ ~128, prawdziwe 320 → ~320 bez ⚠. Żaden szacunek nie zaniżył prawdziwego bitrate'u.
- „Not tested” dla Opus/Vorbis i częstotliwości poza 32–48 kHz; „full band”, gdy brak odcięcia (LAME V0, AAC 256).
- Dokumentacja: `docs/spectral-cutoff.md` (EN, z tabelą) i FR, `docs/user-guide.md` (EN i FR), README, okno Help (opis kolumny), CLI (`Est. source:`), README „Inspirations” (fixup do commita z inspiracjami).
- Testy: 7 testów Rust (tabela, granice, ⚠, profile bez szacunku, prawdziwe pliki MP3 z `core/tests/fixtures`), 4 testy frontendu.

## F7: Check for Updates (prośba z 20.12)

- ~~Tools → Check for Updates…~~ **Zrobione 20.12 (`1ff2efa`).** Pyta API GitHuba o `releases/latest` (upstream `craft-and-code/FlacCompagnon`, bo fork nie ma własnych wydań), porównuje wersje (semver), pokazuje notki wydania.
- **Download** pobiera instalator dla tego komputera (macOS Apple Silicon `.dmg`, Windows `.exe`, Linux `.AppImage`/`.deb`) do Pobranych, sprawdza rozmiar i SHA-256 z pola `digest` GitHuba; zły plik jest kasowany. Nigdy nie nadpisuje istniejącego pliku. **Open Installer** otwiera dmg / uruchamia setup; Linux pokazuje plik.
- Brak cichej instalacji. Prawdziwy auto-update (`tauri-plugin-updater`) wymaga klucza podpisu w sekretach CI upstreamu i pliku `latest.json` w wydaniu: decyzja właściciela upstreamu, na później.
- Sprawdzanie przy starcie: pole w oknie, **domyślnie wyłączone** (projekt obiecuje brak ruchu sieciowego bez akcji użytkownika).

## Pomysły na personalizację (do wyboru, 20.12)

Prośba: „co można jeszcze zmienić, aby użytkownik miał większe pole do zmian”. Propozycje, od najbardziej przydatnych:

1. ~~**Okno Preferences (Tools → Preferences…)**: jedno miejsce na ustawienia rozsiane dziś po menu i panelach (rozmiar i kolor spektrogramów, jakość inspektora, sprawdzanie aktualizacji, pamięć wyników z F6).~~ Zrobione 20.12 (57b42ea) jako **Tools → Settings…** (⌘,): macOS sam zmienia nazwę pozycji z ⌘, na „Settings…”, więc nazwa jest taka wszędzie. Sekcje: Analysis, Spectrograms, Tags and updates. Pamięć wyników (F6) dojdzie tu, gdy powstanie.
2. ~~**Wybór testów przed analizą**: wyłączenie np. głośności, odcisków plików czy weryfikacji MD5, gdy liczy się tylko szybkie sprawdzenie transkodów. Krótszy czas na dużych bibliotekach.~~ Zrobione 20.12 (57b42ea): Settings → Analysis, 14 testów w 5 grupach + preset „Authenticity and integrity only”. Ponowna analiza z większą liczbą testów dolicza tylko brakujące; werdykt zostaje OK (z uwagą), jeśli autentyczność i MD5 FLAC-a były w zestawie. Przetestowane w .app.
3. **Czułość werdyktu**: próg „Doubtful” dla zawyżonego bitrate'u (dziś 1,2×), czy ostrzeżenia masteringowe (peak > 0 dBTP, klik) mają zmieniać werdykt, czy tylko dawać pierścień.
4. **Zestawy kolumn**: zapisane układy („Integralność”, „Mastering”, „Tagi”) przełączane jednym kliknięciem; dziś jest jeden układ.
5. **Kolumny w eksporcie CSV**: eksport tylko widocznych kolumn albo wybranych.
6. **Szablony nazw plików** przy zmianie nazwy (np. `%track% - %title%`), dziś zmiana jest ręczna dla jednego pliku.
7. **Wykluczenia przy skanowaniu**: wzorce folderów i plików do pominięcia (np. `Sample`, `*.part`).
8. **Liczba wątków analizy**: mniej, gdy komputer ma przy tym pracować, więcej na noc.
9. **Wygląd**: jasny motyw, gęstość wierszy tabeli, rozmiar czcionki.
10. **Skróty klawiszowe**: własne przypisania.
11. **Język interfejsu**: inspektor ma już teksty FR; pełne EN/PL/FR.

## Pytania do Ciebie

1. ~~Kolumna szacunku: wariant **A** („Est. source”: kodek + klasa) czy **B** (dwie kolumny jak w FtF)?~~ **Wariant A** (20.12) **Zmienione 25.12:** ostatecznie dwie kolumny jak w FtF (`b3983dd`, PR #44)
2. ~~Polecenie MD5 i pamięć wyników: nowe menu **Tools** czy istniejące menu **File**?~~ **Menu Tools** (20.12)
3. Pamięć wyników **domyślnie włączona** czy wyłączona?
4. ~~Pliki korpusu na GitHubie: tylko skrypt (pliki generuje się w 3 s), czy dodatkowo spakowane pliki jako załącznik wydania (release) w forku?~~ **Tylko skrypt**: do upstream trafił sam skrypt (PR #19, zmergowany 20.12); spakowanych plików nie dodawano
5. ~~Commit `fixup!` do `CLAUDE.md`: wlać teraz (przepisanie historii i `git push --force-with-lease`), czy zostawić jako osobny commit?~~ **Nieaktualne:** gałęzi `Improvements` już nie ma, a osobiste zasady są w `CLAUDE.local.md` (21.12).

## Ryzyka

- **Szacunek bitrate'u to wskazówka.** Odcięcie zależy od kodera i wersji (LAME 3.100 i 4.1 mogą się różnić, Fraunhofer często nie ma ostrego odcięcia). Tekst musi mówić „typowe dla”, nie „jest”. ~~Przed wydaniem dobrze sprawdzić tabelę także na LAME 3.100 (`ffmpeg -c:a libmp3lame`).~~ **Sprawdzone 20.12:** te same wartości co w 4.1.
- ~~**Zapis do plików użytkownika (F4)** to pierwsza funkcja, która zmienia pliki audio poza edytorem tagów. Potrzebne: potwierdzenie, zapis atomowy, test z `flac -t` po zapisie.~~ **Zrobione:** jest potwierdzenie, a od 21.12 plik jest przekodowany bezstratnie i sprawdzony, zanim zastąpi oryginał (PR #26).
- **Pamięć wyników (F6)** nie może zwrócić wyniku dla zmienionego pliku. Klucz: ścieżka + rozmiar + czas modyfikacji z nanosekundami + wersja dekodera; wynik analizy częściowej nigdy nie trafia do pamięci.

## Test w zbudowanej aplikacji (20.12, `1ff2efa`)

- Tools → Check for Updates…: „You have the latest version, 0.12.1” (GitHub odpytany na żywo). Pobierania nie dało się przetestować, bo nie ma nowszej wersji; logika wyboru pliku i sumy kontrolnej ma testy jednostkowe.
- Tools → Add Missing MD5 Signatures… na 10 plikach z korpusu: potwierdzenie „2 FLAC files” (plik z błędnym MD5 pominięty), toast „Added an MD5 signature to 2 files”, ponowna analiza, znaczek „no MD5” zniknął. Niezależnie: `flac -t` OK, `metaflac` pokazuje nowe MD5, `cmp` = dokładnie 16 różnych bajtów, rozmiar bez zmian. Drugie uruchomienie: „No listed FLAC file lacks an MD5 signature.”
- Kolumna Est. source w aplikacji: ⚠ ~128, ⚠ ~192, ~320, „Not tested” dla 96 kHz.
- ~~Znalezione przy okazji (już w osobnej sesji): AAC .m4a z FFmpeg „Unreadable”.~~ To ten sam temat co błąd 2 wyżej.

## PR-y do upstream (20.12)

Fork: `Improvements` wypchnięty do e211e64 (fast-forward, bez przepisywania historii; commity fixup! i Inspirations zostają na swoich miejscach, bo przesunięcie wymagałoby rebase przez merge z upstream). Szkice PR-ów do craft-and-code/FlacCompagnon:

- ~~#18 `up/readme-formats`: formaty w README (samodzielny)~~ **Zmergowany 20.12** (`6dfed02`). Autor dołożył własny commit `Align the format table with current audio admission` (`ec969ea`)
- ~~#19 `up/test-corpus`: korpus testowy (samodzielny)~~ **Zmergowany 20.12** (`f6fec38`)
- ~~#20 `up/aiff-aac`: AIFF wg COMM + notatka o odrzucanych M4A AAC (na #19). **Częściowo w `main`**: notatka o M4A (`5780fee`) zmergowana razem z #25; część AIFF zastąpiona poprawką autora (#25, `457e56d`). Sam PR #20 nie jest zmergowany~~ **Zamknięty 21.12**, poprawka AIFF trafiła do Aède.
- ~~#21 `up/source-estimate`: Est. source (na #16). **Jeszcze nie w `main`**~~ **Zastąpiony 25.12 przez #44.**
- ~~#22 `up/tools-menu`: Tools, brakujące MD5, aktualizacje (na #16). **Jeszcze nie w `main`**~~ **Zmergowany 21.12.**
- ~~#23 `up/settings`: okno Settings i wybór testów (na #22). **Jeszcze nie w `main`**~~ **Zmergowany 21.12 (`d032585`).**

Każda gałąź: tsc, npm test, cargo test, clippy OK.

## Stan upstream po południu 20.12 (zebrane z PR-ów i commitów)

Źródło: `craft-and-code/FlacCompagnon`, `main` = `406ce6f`. PR-y czytane z samych refów gita (bez API), więc **nie wiem, czy któryś jest zamknięty bez mergowania ani co napisali recenzenci**.

- **Zmergowane do `main`:** #18, #19, #24 (`Format Rust spectrogram code for CI`, integracja wcześniejszego #17 przez autora), #25 (wspólna poprawka AIFF + Twoja notatka o M4A). Autor sam wyprowadził też #15 i #16 (poprawka Fast spektrogramu: `Use the accepted attempt for Fast spectrograms`).
- **Twoja seria 1 jest w `main`** (jako commity, część z przepisaną historią): Partial analysis (#9), kolumna Verdict (#12), ekran analizy na żywo (#14), fala obok odtwarzacza (#11) i panel tagów (#13, w `main` jako `91f3f7d`), menu Help, menu Spectrograms, Fast i pełny ekran. ~~Nie znalazłem w `main` commita o tytule z #10 (`Open the folder picker from the empty start screen`): autor osobno dodał `Restore the drop zone and improve report and cover access` (`af250c7`), więc #10 mógł zostać zastąpiony, ale tego nie sprawdziłem.~~ **Sprawdzone 25.12:** klik w ekran startowy działa w `main`.
- **Autor dodał własne zmiany w tym samym czasie:** `Cache playback waveforms and prepare the next track`, `Refine the analysis dashboard, results and inspection workflow`, panele boczne z regulowaną szerokością, ponowne użycie zweryfikowanych spektrogramów, `Restore deselection when closing the tag panel` i `Keep the selected track when hiding the tag panel` (poprawki do panelu tagów z #13), uproszczone wyniki zaawansowanej analizy. ~~Przy następnym scalaniu `main` do `Improvements` warto się spodziewać konfliktów w `AnalysisResults`, panelu tagów i stopce.~~
- **Do zrobienia po tej stronie:** ~~#21, #22, #23 czekają na decyzję autora. Są zbudowane jeden na drugim (#23 na #22), więc kolejność mergowania ma znaczenie, a po zmergowaniu zmian autora do `main` wymagają ponownego scalenia.~~ **Zrobione.** Z serii 2 nie ruszone: ~~F3,~~ F5, F6 oraz pomysły 3–11 z listy personalizacji.

## 21.12: synchronizacja i spektrogram jednego pliku

- Autor scalił #9, #12, #14, #15, #16, #18, #19, #22, #23; zamknął #10, #11, #13, #20 (AIFF trafiło do Aède); ~~#21 czeka.~~ Werdykty „OK” / „OK with notes” pominął na razie. Prośba: przed kolejnymi PR-ami synchronizować fork z upstream main.
- ~~Fork `main` zsynchronizowany z upstream (fe77b0cc, fast-forward); lokalnie `main`; stary build (`target/`, 25 GB) usunięty.~~
- ~~Spektrogram jednego pliku: przycisk **tylko na pustym ekranie startowym**, w prawym dolnym rogu pola upuszczania. Okno nad ekranem startowym, Fast, bez innych testów; „Open another file…”, „Save PNG…”, „Analyze this file”. Makieta zaakceptowana z tą zmianą. Nowa praca na gałęzi od `main`.~~ **Zrobione 21.12 (PR #28).**

- Implementacja na gałęzi `one-file-spectrogram` (od `main`): przycisk w rogu ekranu startowego, okno z Fast spektrogramem (Mix/L/R, Linear/Log), „Open another file…”, „Analyze this file”. Gdy obok pliku są zapisane widoki inspektora (Rust wtedy nie strumieniuje), ten sam pełny widok liczony transformacją. **Bez „Save PNG…”**: zapis do `spectrograms/` bez metadanych widoku blokowałby potem strumieniowanie Fast w inspektorze; do PNG służy Generate spectrograms. ~~Upuszczanie pliku na przycisk też jeszcze nie.~~ **Zrobione 21.12 (`bbaeed3`):** jest osobne pole, na które można upuścić jeden plik.
- ~~Szkice PR-ów:~~ **Zmergowane 21.12:** #27 `up/agent-instructions` (AGENTS.md: nauka z cudzego kodu wg #7, pełna weryfikacja, dokumentacja w tym samym commicie, „Leave one version on disk”; CLAUDE.md: osobiste notatki do `CLAUDE.local.md`), #28 `up/one-file-spectrogram`. Osobiste zasady przeniesione do nieśledzonego `CLAUDE.local.md`. Lokalnie usunięte gałęzie już wypchnięte (Improvements i stare `up/*`); ~~zostały `pr/*` i `fix/aiff-aac-decode` z niewypchniętymi commitami, czekają na decyzję.~~ Usunięte 21.12 za zgodą, razem z worktree drugiej sesji.
- ~~Spektrogram jednego pliku: linie 16/20/22 kHz (19 kHz odrzucone, nachodziło na 20), podziałka kHz po prawej, przełącznik Lines~~ — commit dafd302a w #28.
- ~~Odtwarzanie z RAM (prośba 21.12): przewijanie idzie przez `MinimalPlayer` z Aède (`craft-and-code/aede`). Każde przewinięcie otwiera plik od nowa i na nowo urządzenie audio; FLAC skacze do pakietu, inne formaty (MP3, AAC, ALAC, Opus, WAV) dekodują od początku do miejsca docelowego. Poprawka należy do Aède — czeka na decyzję właściciela.~~ **Zamknięte:** właściciel zrezygnował 21.12. Suwaki przewijają teraz raz, po puszczeniu (`195d93f`, PR #38).
- ~~Pomiar przewijania (MinimalPlayer, plik 10 min): FLAC ~0,05 s zawsze; MP3 w buildzie debug 1,2 s / 11,9 s / >20 s (0:30 / 5:00 / 9:50), w release 0,07 / 0,17 / 0,27 s; ALAC release do 0,5 s. Główna przyczyna: nieoptymalizowane dekodery w debug. Poprawka: `opt-level = 3` dla crate'ów dekoderów — commit lokalny na `up/dev-decoder-opt`, czeka na zgodę na push i szkic PR-a. Fork `Szpieg0/aede` założony, klon w `~/Projects/aede`; zmiana RAM w Aède czeka na decyzję — właściciel zrezygnował 21.12, klon usunięty (fork na GitHubie zostaje).~~ **Zmergowane 22.12 (PR #29).**
- ~~Audyt wersji debug: poza dekoderami wolne były `claxon` (analiza FLAC 18 s → 9,5 s) i PNG (`png`, `fdeflate`, `fontdue`: 0,44 s → 0,03 s na obraz). Wszystko w jednym lokalnym commicie 46218f27 na `up/dev-decoder-opt`, debug ≈ release.~~ **Zmergowane 22.12 (PR #29).**
- ~~Seria 3: makieta „Finder i Dock” (artefakt HryBxa7Q5MeUaLzRf9qhZA): 1a menu pod prawym przyciskiem, 2 Dock (postęp, podskok, plakietka). 1b przeciąganie i powiadomienia oraz punkty 3–7 w szkicu issue `10-issue-propozycje-seria-3.md`.~~ **Zrobione:** #30 menu, #31 Dock i powiadomienie, #32 przeciąganie.
- Właściciel 21.12: punkty z [AUTOR] też robić jako szkice PR-ów („jak nie będzie chciał, wyłączy lub zmieni”).
  - ~~#29 `up/dev-decoder-opt` — optymalizacja dekoderów i PNG w debug~~
  - ~~#30 `up/row-context-menu` — menu pod prawym przyciskiem (Inspect, Play, Show in Finder ⇧⌘R, Copy Path ⌥⌘C, Rename, Remove)~~
  - ~~#31 `up/dock-progress` — pasek postępu w Docku, podskok, plakietka „do przejrzenia”, opcjonalne powiadomienie (`tauri-plugin-notification` przypięty do 2.4, bo 2.5+ wymaga Tauri 2.13)~~
  - ~~#32 `up/drag-out` — przeciąganie wierszy poza okno jako kopia plików (`tauri-plugin-drag` przypięty do 2.1 z tego samego powodu)~~. Upuszczenia do Findera nie dało się sprawdzić z tej sesji (okno na innym biurku, bieżące biurko pełnoekranowe) — do ręcznego sprawdzenia.
  - ~~#33 `up/trap-corpus` — pułapki w korpusie (enhancer à la Platinum Notes, 256→320, pełnopasmowe MP3 320 jak Fraunhofer, ciemny master analogowy; lossyWAV i WavPack hybrid opcjonalne, nieprzetestowane — brak narzędzi)~~ **Oba przetestowane; wyniki w `tools/test-corpus/README.md`**
  - ~~#34 `up/xld-log` — logi XLD w `core::eac` (ten sam model i `verify`); fikcyjny log, do sprawdzenia na prawdziwych logach; whipper/CUERipper i podpięcie do UI/CLI później~~
  - ~~Makieta 5–7 (artefakt LmnX2p6rZgF8Z6U8CUwa4r): okno Compare, karta „Estimated source”, wykrycie fałszywego bitrate'u (etap 1 pasmo, etap 2 forensyka). Patenty: nie znaleziono patentu na „inverse decoder”, najbliższy CN108877816B (inna metoda). Zaakceptowana 21.12.~~
  - ~~#35 `up/fake-bitrate` — etap 1 punktu 7: próg 19 kHz dla ≥300 kbps i klasa „typical of about N kbps”~~
  - ~~#36 `up/estimated-source` — punkt 6: `lattice_codec` w raporcie (MP3 / AAC / „MP3 or AAC” gdy oba detektory trafią — korpus: AAC 256 wychodził jako MP3) i karta „Estimated source” w inspektorze~~
  - ~~#37 `up/compare` — punkt 5: okno Compare (pomiary A/B, test identyczności bitowej, ostrzeżenie o różnych masteringach); tryb albumów na później~~
  - ~~#38 `up/seek-pause` — pauza podczas przeciągania paska pozycji, jedno przewinięcie po puszczeniu~~
  - ~~21.12 na prośbę właściciela: PR-y #29–#37 zdjęte ze szkiców (ready for review), #38 otwarty od razu; lokalne gałęzie `up/*` i `local/test-all` usunięte (są na GitHubie), `cargo clean` (36 GB), folder testowy usunięty~~
  - ~~22.12: autor scalił #28–#34; #35 i #36 zamknięte jako powtórzenie #21; #21 i #37 zaktualizowane do bieżącego `main` (w #37 przywrócone `core/examples`, skasowane przez pomyłkę)~~
  - ~~#38: autor usunął pauzę podczas przeciągania; właściciel to zaakceptował, odpowiedź wysłana, tytuł i opis poprawione~~
  - ~~Pomysł: suwak w Advanced (`InspectorPlayback.tsx`) przewija przy każdym ruchu myszki; zrobić jedno przewinięcie po puszczeniu, jak w stopce (po scaleniu #38)~~ **Zrobione 22.12 (`195d93f`).**
  - ~~#37 scalony 22.12~~
  - ~~#41 `up/pdf-report` — raport PDF z zaznaczonych utworów (przycisk Generate PDF): strona zbiorcza + strona na plik (tabele, potem spektrogram, fala, głośność); makieta zaakceptowana 22.12 (artefakt Hdg5BpeQc5XWysFtME91KV); biblioteka krilla 0.8; przykładowy PDF dla autora na gałęzi forka `assets/pdf-report`~~
  - ~~Pomysł: „Est. source” na stronie pliku w PDF (po scaleniu #21)~~ **Zrobione 25.12 (`b3983dd`):** w PDF są Bitrate i Est. bitrate.
  - ~~Czekają na autora: #21, #38, #41~~ **#38 i #41 zmergowane 22.12**, #21 zastąpiony przez #44. Teraz czekają #43 i #44.
  - Zostaje: 7 etap 2 (forensyka: wykrycie wcześniejszego kodowania w pliku stratnym, np. 256→320) — wymaga badań, nie kodu na szybko. Tryb albumów w Compare.

## 23.12: pady oznaczane jako fałszywki

- ~~Zgłoszenie właściciela: 12 podobnych padów z Logica, 5 oznaczonych „Transcoded”, 7 nie.~~ Przyczyna: pady leżały tuż przy stałym progu AAC (wyniki 0,009–0,017 przy progu 0,0125). Dźwięk tonalny i ciemny podnosi wynik na wszystkich 1024 przesunięciach naraz; prawdziwy kodek tylko na jednym.
- ~~Poprawka: werdykt z **kontrastu** (o ile najlepsze przesunięcie wystaje ponad resztę tego samego pliku, próg 8), okna KBD dla AAC (używa ich FFmpeg, detektor znał tylko sinus), większe przeszukiwanie MP3 (64×32 zamiast 8×8).~~ Lokalna gałąź `up/tonal-lattice` (`70568fd9`), od `upstream/main` c07b88db. Wypchnięta 23.12, PR do autora: craft-and-code/FlacCompagnon#43 (szkic). Fork `main` (`0d6efa4c`) = najnowszy upstream + #21 + #42 (mono → MP3) + #43.
- Pomiar: 148 bezstratnych próbek, fałszywe alarmy 69 → 0; 72 fałszywki z padów, wykryte 57 → 69. Analiza 12 padów 94 s → 124 s.
- Znane pominięcia: MP3 128 po „ulepszaczu” (`enhanced-from-mp3-128.flac`; wcześniej łapany przypadkiem, przez odcięcie góry), 2 z 6 Apple AAC 256 i 1 z 6 MP3 320 na najciemniejszych padach.
- Do zrobienia: sprawdzić na prawdziwej muzyce (kalibracja to pady i sygnały syntetyczne).
- ~~Znaleziony osobny błąd: konwersja **mono → MP3** daje plik o połowę krótszy i oktawę wyższy (`services/src/convert/mp3.rs`, `InterleavedPcm` zakłada stereo). Do osobnej poprawki.~~ **Naprawione 23.12 (`8b198e1`, PR #42, zmergowany).**
