# Jak Spek liczy spektrogram tak szybko (studium pomysłu)

Źródło: repozytorium [alexkay/spek](https://github.com/alexkay/spek), pliki `spek-pipeline.cc`, `spek-audio.cc`, `spek-fft.cc`, `MANUAL.md`, przeczytane 17.12.2026.
**Licencja: GPL-3.0.** Kodu Speka nie wolno przenosić do FlacCompagnon (aplikacja MIT, `core` MPL-2.0). Poniżej są tylko pomysły opisane własnymi słowami, zgodnie z AGENTS.md („Study, then close the source”).

## Co robi Spek

1. **Jedno przejście przez plik.** Dekoduje cały plik po kolei, bez przeskakiwania. Każdy fragment trafia do jakiejś kolumny obrazu.
2. **Okna bez nakładania.** Kolejne transformaty FFT zaczynają się tam, gdzie kończy się poprzednia (krok = długość okna). To mniej więcej połowa pracy w porównaniu z 50% nakładania.
3. **Kolumna = średnia transformat z jej odcinka czasu.** Liczba FFT zależy od długości pliku, a nie od szerokości obrazu. Szerokość wyznacza tylko, ile jest „koszyków” do uśredniania.
4. **Jeden kanał zamiast miksu.** Bierze wybrany kanał i nie liczy FFT dla każdego kanału osobno.
5. **Dwa wątki naraz.** Jeden dekoduje do bufora, drugi w tym czasie liczy FFT. Dekodowanie i obliczenia nakładają się w czasie.
6. **Obraz rośnie na bieżąco.** Każda gotowa kolumna od razu trafia do okna, więc użytkownik widzi postęp od pierwszej sekundy.
7. **Drobne oszczędności:** FFT dla danych rzeczywistych, policzone raz tablice okna, bufory przydzielane raz.

## Jak działał inspektor FlacCompagnon przed trybem Fast

**Zrobione 17.12:** tryb Fast (`5746cc5`, PR #15). Opis poniżej dotyczy już tylko trybu Normal.

- `open_inspection` najpierw **dekoduje cały utwór do pamięci**, a dopiero potem cokolwiek liczy. Przy długim pliku hi-res to sekundy czekania na pusty ekran.
- `inspection_spectrum` liczy FFT z **50% nakładaniem** (`hop = fft/2`), dla **każdego kanału** (średnia mocy), i zwraca **pełną rozdzielczość częstotliwości** (`fft/2+1` wierszy × 800 kolumn). Przy FFT 16384 to ok. 6,5 mln liczb (26 MB) przesyłanych z Rusta do okna.
- Obraz pojawia się dopiero w całości.

## Pomysł na tryb Fast (własna implementacja)

| Krok | Co zmieniamy | Spodziewany zysk |
| --- | --- | --- |
| ~~1~~ | ~~Liczenie widma **w trakcie dekodowania**, zamiast czekać na cały plik w pamięci~~ | ~~Obraz zaczyna się pojawiać od razu~~ **Zrobione (`5746cc5`)** |
| ~~2~~ | ~~Okna **bez nakładania** w trybie Fast~~ | ~~ok. 2× mniej FFT~~ **Zrobione (`5746cc5`)** |
| ~~3~~ | ~~**Mniejsze FFT** (np. 2048) i tylko tyle wierszy, ile ma ekran~~ | ~~Mniej obliczeń i dużo mniej danych przez IPC~~ **Zrobione (`5746cc5`)** |
| 4 | **Wątki:** dekodowanie i FFT równolegle (jak Spek), a dodatkowo podział pliku na części liczone na kilku rdzeniach (tego Spek nie robi) | Wykorzystanie wszystkich rdzeni Maca **Częściowo (`5746cc5`):** dekodowanie i FFT idą równolegle; podziału pliku na kilka rdzeni nie ma |
| ~~5~~ | ~~**Rysowanie na bieżąco** kolumna po kolumnie~~ | ~~Użytkownik widzi postęp, nie pusty ekran~~ **Zrobione (`5746cc5`)** |

Tryb Normal zostaje bez zmian i nadal jest domyślny. Fast zmienia tylko obraz w inspektorze, nigdy werdykty ani pomiary.
~~Przed implementacją (plan, krok D4) mierzę, ile trwa każdy etap. Jeśli większość czasu zajmuje dekodowanie, najważniejsze są kroki 1 i 4. Jeśli FFT, to kroki 2 i 3.~~ **Zmierzone 17.12:** najwięcej zajmuje dekodowanie ([06-plan-seria-1.md](06-plan-seria-1.md)).

Zapis do opisu commita: *Inspired by Spek (GPL-3.0): non-overlapping windows, decoding and transforming concurrently, progressive columns. Reimplemented from these notes; no Spek code used.*
