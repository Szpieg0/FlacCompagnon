# Sposób pracy

Ustalony na podstawie [issue #3](https://github.com/craft-and-code/FlacCompagnon/issues/3) i odpowiedzi autora z 16.12.2026.

## Co powiedział autor

- Dziś ma wyjść wydanie z poprawkami zgłoszonych issues.
- Następne wydanie doda **spektrogram na żądanie** (to, co opisano w #3) i **przeglądanie raportów w aplikacji**. Część układu interfejsu się zmieni.
- **Prośba:** z większymi zmianami w interfejsie poczekać na oba wydania. Potem napisać, co nadal jest niewygodne.
- Zgłoszenia błędów są mile widziane już teraz.
- Nie było nic o zasadach dla pull requestów, więc obowiązują zasady z `AGENTS.md`.

## Etap 1: teraz, do wyjścia obu wydań

- Nie zmieniamy interfejsu, bo autor właśnie go przebudowuje.
- Zbieramy pomysły w [05-pomysly.md](05-pomysly.md).
- Przygotowujesz Maca według [02-mac-setup-i-uruchamianie.md](02-mac-setup-i-uruchamianie.md) i budujesz obecną wersję.
- Nowe błędy zgłaszasz jako issues u autora: kroki, wersja aplikacji, wersja macOS, oczekiwane i faktyczne zachowanie.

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
- Nie kopiujemy kodu innych projektów (np. innych detektorów fake-lossless). Implementujemy ze specyfikacji.
