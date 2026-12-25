# Pomysły na usprawnienia

~~Lista robocza. Przed większymi zmianami w interfejsie trzeba poczekać na dwa zapowiedziane wydania i zapytać autora (zob. [04-workflow.md](04-workflow.md)).~~ **Oba wydania już wyszły.**

**Legenda:** 🟢 proste, 🟡 średnie, 🔴 duże lub wymaga decyzji autora.

| # | Pomysł | Skąd | Trudność | Uwagi |
| --- | --- | --- | --- | --- |
| ~~1~~ | ~~Spektrogram na żądanie w oknie aplikacji~~ | ~~Issue #3~~ | ~~—~~ | ~~**Autor robi to sam** w następnym wydaniu. Nie ruszamy~~ **Zrobione 21.12 (`dafd302a`, PR #28 `up/one-file-spectrogram`)** |
| ~~2~~ | ~~Raporty analizy w aplikacji~~ | ~~Odpowiedź autora~~ | — | ~~**Autor robi to sam**. Nie ruszamy~~ **Jest od 0.12.0 (zrobił autor)** |
| ~~3~~ | ~~Uaktualnić sekcję „Supported formats” w README~~ | ~~Porównanie z kodem~~ | ~~🟢~~ | ~~README mówi, że APE nie jest obsługiwany, a DSD wymaga ffmpeg. Kod (`core/src/scan.rs:14-15`) obsługuje APE, WavPack, Musepack i SACD ISO, a wcześniejsze akapity README mówią o natywnym dekodowaniu~~ **Zrobione 20.12 (`6c9b138`)** |
| ~~4~~ | ~~Szacowany bitrate źródła („to było ~192 kbps”)~~ | ~~Porównanie z FtF~~ | ~~🔴~~ | ~~Najbardziej widoczna funkcja FtF. Wymaga nowej metody i walidacji na korpusie. Temat dla autora **Częściowo zrobione 20.12 (`0f83e6b`, kolumna „Est. source”)**~~ **Zrobione 25.12 (`b3983dd`, PR #44): Est. bitrate obok Bitrate dla każdego pliku** |
| ~~5~~ | ~~Sprawdzanie plików stratnych pod kątem zawyżonego bitrate'u~~ | ~~Porównanie z FtF~~ | ~~🔴~~ | ~~Poza obecnym zakresem aplikacji (bezstratność). Najpierw zapytać, czy autor tego chce **Częściowo zrobione 20.12 (`0f83e6b`, ⚠ przy zawyżonym bitrate)**~~ **Zrobione 25.12 (`b3983dd`, PR #44): ⚠, gdy pasmo wskazuje na niższy bitrate. Metoda dla 256 → 320 to osobny punkt 41 mapy drogowej** |
| 6 | Wykrywanie transkodowania z Vorbis/Opus | Porównanie z FtF | 🔴 | Obecnie tylko AAC i MP3. Wymaga pracy badawczej i danych testowych |
| 7 | Pamięć podręczna wyników między sesjami | Porównanie z FtF | 🟡 | Teraz trzeba ręcznie wczytać zapisany JSON. Kod ma już pojęcie „provenance” do ponownego użycia wyników (`core/src/provenance.rs`) W planie: p. 9 serii 2 (F6), [08-plan-seria-2.md](08-plan-seria-2.md) |
| 8 | Import playlist z programów DJ-skich (Rekordbox, Serato, Traktor) | Porównanie z FtF | 🔴 | Otworzyłoby aplikację na DJ-ów. Duży zakres |
| 9 | Prostszy widok wyników (jeden werdykt, szczegóły po rozwinięciu) | Porównanie z FtF | 🔴 | Zmiana interfejsu, więc dopiero po wydaniach i za zgodą autora **Częściowo:** filtry „To review” i „Clean”, rozwijane „Full analysis results”; kolumnę Verdict autor usunął |
| 10 | Testy na Macu i zgłaszanie błędów macOS | Komentarz w #3 | 🟢 | Autor wprost docenił testy na Macu **Na bieżąco**, to stały proces |

## Do dopisania

- Twoje pomysły z codziennego używania aplikacji.
- Wyniki testów po każdym wydaniu: co poprawiono, co nadal nie działa.
