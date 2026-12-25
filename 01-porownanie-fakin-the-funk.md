# FlacCompagnon a Fakin' The Funk

Część o FlacCompagnon opiera się na README i kodzie z repo (wersja 0.11.0). Fakin' The Funk (FtF) to zamknięty program, więc opis pochodzi z recenzji i ogólnej wiedzy. Szczegóły jego algorytmu i aktualnej oferty trzeba sprawdzić na stronie autora.

## Podejście

| | **Fakin' The Funk** | **FlacCompagnon** |
| --- | --- | --- |
| Główne pytanie | „Czy deklarowany bitrate to prawda?” Szacuje, z jakiego bitrate'u (np. MP3 128/192/320) pochodzi plik | „Czy ten bezstratny plik jest naprawdę bezstratny?” Trzy niezależne testy: Upscaling, Upsampling, Transcoding |
| Metoda | Głównie analiza odcięcia pasma (cutoff), zamknięty algorytm | Transcoding: ślady kwantyzacji kodeka AAC i MP3 w PCM (metoda Derriena, JAES 2019, `core/src/transcode/`). Cutoff jest tylko wyświetlany i celowo nie daje werdyktu |
| Do kogo | DJ-e: szybkie odsiewanie słabych MP3 | Audiofile i archiwiści, materiał hi-res i DSD |
| Licencja | Zamknięta. Darmowa wersja z limitem, pełna płatna (ok. 10–16 €) | Otwarta: MIT (aplikacja), MPL-2.0 (biblioteka `core`) |
| Platformy | Windows, później także macOS | Linux, Windows, macOS (Tauri) i osobne CLI `flaccompagnon` |

## W czym FlacCompagnon jest mocniejszy

- **Transkodowanie nie opiera się tylko na cutoffie.** Ciemne nagrania (klasyka, taśma) nie dostają automatycznie oznaczenia „fake”.
- **Wykrywa sztucznie zwiększoną głębię bitową** (16-bit w kontenerze 24-bit, także ukryty pod szumem), upsampling i DSD zrobione z PCM.
- **Weryfikuje MD5 we FLAC** (jak `flac -t`) i liczy MD5/CRC32 całych plików.
- **Dużo pomiarów:** True Peak, LUFS/LRA, DR, DC offset, faza, korelacja L/R, fake stereo, clipping, kliki i dropouty.
- **Logi EAC** (`core/src/eac/`), DSD i SACD ISO. Od 21.12 także logi XLD (`dc5e031`, PR #34).
- **Dodatki:** edytor tagów z MusicBrainz/Discogs, konwerter (FLAC/Opus/MP3/WAV), odtwarzacz z korektorem, eksport M3U.
- **Offline, bez telemetrii.** Raport JSON można wczytać z powrotem.

## W czym FtF jest lepszy lub prostszy

- ~~**Podaje szacowany bitrate źródła.** FlacCompagnon zwraca tylko wynik (`lattice_score`) i werdykt.~~ **Zrobione 25.12 (`b3983dd`, PR #44):** Bitrate i Est. bitrate obok siebie dla każdego pliku.
- ~~**Bada pliki stratne** pod kątem zawyżonego bitrate'u (np. MP3 320 zrobione ze 128).~~ **Zrobione 25.12 (`b3983dd`, PR #44):** ⚠, gdy pasmo wskazuje na niższy bitrate. Trudne przypadki (256 → 320) nadal niewykrywalne.
- **Szerszy zakres kodeków.** Test transkodowania we FlacCompagnon obejmuje tylko AAC i MP3 przy 32/44,1/48 kHz. Vorbis, Opus czy WMA jako źródło nie zostaną wykryte tą metodą. ~~Kalibracja jest wstępna, z fałszywymi alarmami na sygnałach tonalnych.~~ **Alarmy na dźwiękach tonalnych poprawione 23.12 (`70568fd`, PR #43):** 69 → 0 na 148 próbkach. Pozostałe kodeki nadal otwarte.
- **Prostszy dla zwykłego użytkownika:** jeden werdykt zamiast wielu kolumn. **Częściowo:** jest filtr „To review”, kolumna Detections i skrót wyniku nad tabelą; osobną kolumnę Verdict autor usunął.
- **Dojrzalszy:** detektory Upscaling i Upsampling autor FlacCompagnon sam opisuje jako wymagające walidacji.

## Źródła

- [DJ TechTools – recenzja Fakin' The Funk](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility)
- [Digital DJ Tips – Fakin' The Funk Returns For Mac](https://www.digitaldjtips.com/2022/06/fakin-the-funk-returns-for-mac/)
- [Digital DJ Tips – Exclusive: Fakin' The Funk](https://www.digitaldjtips.com/exclusive-fakin-the-funk-app-weeds-out-crap-music-files/)
- [PCDJ – Fakin' The Funk batch-detect](https://pcdj.com/batch-detect-the-true-quality-of-your-audio-files/)
- [AlternativeTo – Fakin' The Funk](https://alternativeto.net/software/fakin-the-funk-/about)
