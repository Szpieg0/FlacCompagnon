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

1. **AIFF w ogóle się nie analizuje**: „decode error: incomplete audio stream” dla AIFF z FFmpeg i z `afconvert` Apple. Kontrola liczby ramek w `core/src/decode/mod.rs` (`validate_decoded_frames`) odrzuca plik, czyli Symphonia zwraca mniej ramek, niż deklaruje nagłówek.
2. **AAC w `.m4a` z FFmpeg i z Apple `afconvert` jest odrzucane**: „AAC requires one explicit full-track edit…” i „missing AAC MP4 timing header”. To celowa ostrożność (brak listy edycji = niepewny początek), ale odrzuca typowe pliki.
3. WavPack: „Authenticity analysis was not requested” zamiast „Not tested” (pasuje do p. 11).

## Do zrobienia po akceptacji makiet

| # | Co | Punkty | Gdzie w kodzie | Jak |
| --- | --- | --- | --- | --- |
| ~~F1~~ | ~~Szacowany bitrate źródła: kolumna „Est. source” i linia w inspektorze~~ **Zrobione 20.12 (`0f83e6b`), wariant A** | p. 1 | `core/src/analysis/lossy.rs` (nowa funkcja obok `bandwidth_hint`), `types.rs`, `src/types.ts`, `resultColumns.tsx`, `columnHelp.ts`, `AnalysisResults.tsx`, CLI | Klasa z odcięcia według naszej tabeli z korpusu (nie z FtF). Dla plików stratnych zawsze, dla bezstratnych tylko przy wykrytym transkodzie (kodek z wyniku siatki). „Full band” powyżej ~20,8 kHz, „Not tested” gdy nie da się ocenić. Testy na plikach z korpusu (prawda niezależna: wiemy, czym je zakodowano) |
| ~~F2~~ | ~~Zawyżony bitrate pliku stratnego~~ **Zrobione w tym samym commicie (`0f83e6b`)** | p. 8 | ten sam moduł, `verdict.ts` | ⚠ i „Lossy · check”, gdy klasa z pasma jest wyraźnie niższa od deklarowanego bitrate'u (np. 320 z 192). Istniejący „Bandwidth hint” autora zostaje, liczony tą samą funkcją, żeby się nie rozjechały (AGENTS: jedna funkcja). Prawdziwa metoda forensyczna (Yang 2009, mało małych współczynników MDCT) to osobny projekt na później |
| F3 | Uczciwe sformułowania | p. 11 | `verdict.ts`, `detections.rs` (teksty), `AnalysisResults.tsx`, Help | „Consistent with an MP3/AAC source”, „Likely fake lossless”, „Not tested: …” zamiast kreski tam, gdzie test nie ma zastosowania (powyżej 48 kHz, WavPack/APE/Musepack, Opus/Vorbis jako źródło). Tylko tekst, układ bez zmian |
| F4 | Dodawanie brakującej sygnatury MD5 do FLAC | p. 2 | `services/` (nowy moduł zapisu STREAMINFO), `src-tauri/src/commands/`, `menu.rs`, `api.ts`, okno potwierdzenia | MD5 zdekodowanego dźwięku (ten sam układ bajtów co `flac`), zapis 16 bajtów w STREAMINFO przez plik tymczasowy i podmianę, potem ponowna weryfikacja. Pomija pliki z sygnaturą. Test: wynik zgodny z `flac` (MD5 z pliku zakodowanego przez `flac` = MD5 wpisane przez nas po wyzerowaniu) |
| F5 | Historia czasów analizy i ETA od pierwszej sekundy | p. 4 | `src-tauri/src/commands/analysis_status.rs` (zapis), nowy plik `analysis-timings.json` w folderze danych aplikacji, `analysisStatusFormat.ts` | Tempo w bajtach/s na grupę plików (CD, hi-res, DSD, stratne) i wątek, ostatnie ~50 analiz. Na starcie szacunek z historii, w trakcie płynne przejście na bieżące tempo. Test jednostkowy funkcji szacunku |
| F6 | Pamięć wyników między sesjami | p. 9 | `src-tauri/src/commands/analysis.rs` (`ListedEvidence`, `analysis_paths`), nowy moduł cache, `menu.rs` | Wynik pełnej analizy zapisany w folderze danych (ok. 4,5 KB na plik). Ponowne użycie tylko przy tej samej ścieżce, rozmiarze, dacie zmiany i aktualnym dekoderze (istniejąca logika `is_current`). Opcja w menu i „Forget Saved Results…” |

Kolejność: F3 (sam tekst) → F1 → F2 → F4 → F5 → F6. Każdy z testami i aktualizacją README, `docs/user-guide.md`, `docs/fr/user-guide.md` i okna Help.

## F1 + F2: jak to ostatecznie działa (20.12)

- Szacunek to **górna granica**: „~192 kbps” = pasmo typowe dla ok. 192 kbps lub mniej. Tabela odcięć zmierzona przez naszą aplikację na korpusie: LAME 3.100 (przez FFmpeg) i LAME 4.1 dają identyczne wartości; AAC z FFmpeg i z Apple różnią się o 2 kHz przy 128 kbps (16,6 vs 18,7 kHz), więc dla AAC granica musi pasować do obu.
- **Zmiana względem makiety:** dla plików bezstratnych nie podajemy nazwy kodeka, tylko „MP3/AAC ~192 kbps”. Korpus pokazał, że test siatki nie odróżnia wiarygodnie MP3 od AAC (FFmpeg AAC 256 → FLAC wyszedł jako „MP3”, inne AAC jako „oba”).
- ⚠ i werdykt „Doubtful”, gdy plik stratny deklaruje ≥ 1,2 × granicę. Na korpusie: MP3 320 z 192 → ⚠ ~192, MP3 320 z 128 → ⚠ ~128, prawdziwe 320 → ~320 bez ⚠. Żaden szacunek nie zaniżył prawdziwego bitrate'u.
- „Not tested” dla Opus/Vorbis i częstotliwości poza 32–48 kHz; „full band”, gdy brak odcięcia (LAME V0, AAC 256).
- Dokumentacja: `docs/spectral-cutoff.md` (EN, z tabelą) i FR, `docs/user-guide.md` (EN i FR), README, okno Help (opis kolumny), CLI (`Est. source:`), README „Inspirations” (fixup do commita z inspiracjami).
- Testy: 7 testów Rust (tabela, granice, ⚠, profile bez szacunku, prawdziwe pliki MP3 z `core/tests/fixtures`), 4 testy frontendu.

## Pytania do Ciebie

1. ~~Kolumna szacunku: wariant **A** („Est. source”: kodek + klasa) czy **B** (dwie kolumny jak w FtF)?~~ **Wariant A** (20.12)
2. Polecenie MD5 i pamięć wyników: nowe menu **Tools** czy istniejące menu **File**?
3. Pamięć wyników **domyślnie włączona** czy wyłączona?
4. Pliki korpusu na GitHubie: tylko skrypt (pliki generuje się w 3 s), czy dodatkowo spakowane pliki jako załącznik wydania (release) w forku?
5. Commit `fixup!` do `CLAUDE.md`: wlać teraz (przepisanie historii i `git push --force-with-lease`), czy zostawić jako osobny commit?

## Ryzyka

- **Szacunek bitrate'u to wskazówka.** Odcięcie zależy od kodera i wersji (LAME 3.100 i 4.1 mogą się różnić, Fraunhofer często nie ma ostrego odcięcia). Tekst musi mówić „typowe dla”, nie „jest”. Przed wydaniem dobrze sprawdzić tabelę także na LAME 3.100 (`ffmpeg -c:a libmp3lame`).
- **Zapis do plików użytkownika (F4)** to pierwsza funkcja, która zmienia pliki audio poza edytorem tagów. Potrzebne: potwierdzenie, zapis atomowy, test z `flac -t` po zapisie.
- **Pamięć wyników (F6)** nie może zwrócić wyniku dla zmienionego pliku. Klucz: ścieżka + rozmiar + czas modyfikacji z nanosekundami + wersja dekodera; wynik analizy częściowej nigdy nie trafia do pamięci.
