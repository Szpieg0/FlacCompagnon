# Sposób pracy

Ustalony na podstawie [issue #3](https://github.com/craft-and-code/FlacCompagnon/issues/3) i odpowiedzi autora z 16.12.2026.

## Co powiedział autor

- ~~Dziś ma wyjść wydanie z poprawkami zgłoszonych issues.~~ **Wyszło (0.11.1).**
- ~~Następne wydanie doda **spektrogram na żądanie** (to, co opisano w #3) i **przeglądanie raportów w aplikacji**. Część układu interfejsu się zmieni.~~ **Wyszło (0.12.0/0.12.1).**
- ~~**Prośba:** z większymi zmianami w interfejsie poczekać na oba wydania. Potem napisać, co nadal jest niewygodne.~~ **Wygasło po obu wydaniach.**
- Zgłoszenia błędów są mile widziane już teraz.
- Nie było nic o zasadach dla pull requestów, więc obowiązują zasady z `AGENTS.md`.

## ~~Etap 1: teraz, do wyjścia obu wydań~~ (zakończony)

- ~~Nie zmieniamy interfejsu, bo autor właśnie go przebudowuje.~~
- ~~Zbieramy pomysły w [05-pomysly.md](05-pomysly.md).~~
- ~~Przygotowujesz Maca według [02-mac-setup-i-uruchamianie.md](02-mac-setup-i-uruchamianie.md) i budujesz obecną wersję.~~
- Nowe błędy zgłaszasz jako issues u autora: kroki, wersja aplikacji, wersja macOS, oczekiwane i faktyczne zachowanie. (nadal obowiązuje)

## Etap 2: po każdym wydaniu autora

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push
```

Potem build, testy na własnych plikach i sprawdzenie, które issues zamknięto, a które nadal występują.

## Etap 3: po drugim wydaniu

1. Każda zmiana dostaje własną gałąź z aktualnego `main`, np. `fix/nazwa-problemu`.
2. Przy większych zmianach w interfejsie najpierw pytamy autora w issue, czy pomysł mu pasuje.
3. Claude pisze kod i testy, uruchamia `cargo test`, `clippy`, `tsc`, `npm run build` i wypycha zmiany.
4. Ty robisz `git pull`, sprawdzasz zmianę w trybie `dev` na Macu i zgłaszasz poprawki.
5. Otwieramy mały PR do `craft-and-code/FlacCompagnon` z opisem i informacją, jak to przetestowano na macOS.

## Zasady z `AGENTS.md`, o których warto pamiętać

- Kod, komentarze i commity po angielsku. Rozmowa z autorem po francusku.
- Jedno issue = jeden mały PR.
- Każda poprawka błędu ma test nazwany od objawu.
- Pliki do ok. 200 linii, maksymalnie 300.
- Żadnego `unwrap()` na danych z pliku lub od użytkownika.
- Cudze projekty można studiować dla pomysłów, ale nie kopiujemy ich kodu, nazw, tekstów ani stałych; implementujemy po swojemu i testujemy na niezależnych danych ~~(zasady zmienione tylko w forku, na gałęzi `Improvements`; oryginał zakazuje czytania cudzego kodu)~~ **Od 21.12 ta zasada jest też u autora (PR #27).**.

## Stan na 17.12.2026

- Wyszły oba wydania, o których pisał autor: **0.11.1** (poprawki) i **0.12.0/0.12.1** (inspektor ścieżki i czytnik raportów). Fork (`main`) jest zsynchronizowany z oryginałem.
- ~~Prośba o wstrzymanie dużych zmian UI wygasła. Teraz: zbudować 0.12.1 na Macu, przejść własne pliki, opisać autorowi w issue, co nadal przeszkadza, i dopiero potem proponować zmiany.~~ **Zrobione:** testy na Macu i dwie serie zmian za nami.
- ~~Reguły pracy z cudzym kodem zmieniono na gałęzi `Improvements` (można studiować pomysły, nie wolno odtwarzać implementacji). To zmiana tylko w forku. Gałęzie do PR-ów twórz z `main`.~~ **Nieaktualne:** reguły są w `AGENTS.md` u autora (PR #27).
- Zaktualizowana mapa drogowa: [reports/Konkurencja FlacCompagnon i pomysły.md](<reports/Konkurencja FlacCompagnon i pomysły.md>).

