# Mac: przygotowanie, uruchamianie i własny build

Polecenia pochodzą z README projektu (sekcja „Getting started”). ~~Nie były jeszcze uruchamiane na Twoim Macu, więc ścieżki wyników builda sprawdź przy pierwszym razie.~~ **Sprawdzone:** build działał na Macu w testach od 19.12.

## 1. Jednorazowe przygotowanie

```bash
# narzędzia Apple (kompilator C, git)
xcode-select --install

# Homebrew, jeśli go nie ma: https://brew.sh
brew install node autoconf automake libtool ffmpeg   # ffmpeg jest opcjonalny

# Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source ~/.cargo/env
```

- Node w wersji 22 lub nowszej (`node -v`).
- `autoconf`, `automake`, `libtool` są **konieczne**. Bez nich build kończy się błędem „Failed to autogen Opus”.

## 2. Pobranie forka

```bash
git clone https://github.com/Szpieg0/FlacCompagnon.git
cd FlacCompagnon
git checkout main   # dawniej Improvements; tej gałęzi już nie używamy
git remote add upstream https://github.com/craft-and-code/FlacCompagnon.git
npm ci
```

## 3. Tryb deweloperski (do testowania zmian)

```bash
npm run tauri -- dev -- --locked
```

- Pierwsza kompilacja trwa kilkanaście minut i zajmuje kilka GB w `target/`. Kolejne są szybsze.
- Zmiany w interfejsie (TypeScript, CSS) widać od razu po zapisaniu pliku.
- Zmiany w Rust wymagają zamknięcia aplikacji i ponownego uruchomienia polecenia.
- Analiza nie zmienia plików audio, więc testowanie na swojej kolekcji jest bezpieczne.

## 4. Własna wersja „do codziennego użytku”

Skrót na pulpicie uruchamia **zainstalowaną kopię**, a nie kod źródłowy. Po każdej zmianie w kodzie trzeba zbudować pakiet od nowa i podmienić aplikację.

```bash
cd ~/FlacCompagnon
git pull
npm run tauri -- build -- --locked
```

1. Gotowa aplikacja trafia do `target/release/bundle/` (`.app` i `.dmg`).
2. Przeciągnij `FlacCompagnon.app` do `/Applications`.
3. Build nie jest podpisany, więc odblokuj go jednorazowo:

   ```bash
   xattr -dr com.apple.quarantine /Applications/FlacCompagnon.app
   ```

   Albo: prawy przycisk na aplikacji → **Otwórz** → **Otwórz**.

4. Skrót na pulpicie działa dalej, bo wskazuje na ten sam plik.

### Na co uważać

- **Oficjalna wersja ma tę samą nazwę** i zostanie nadpisana. Żeby mieć obie, zainstaluj swoją np. jako `FlacCompagnon-dev.app`.
- **Ustawienia i token Discogs mogą być współdzielone** z oficjalną wersją (ten sam identyfikator aplikacji). Nie jest to sprawdzone.

## 5. CLI (opcjonalnie)

```bash
npm run build:cli
./target/release/flaccompagnon ~/Music/Album
```

## 6. Testy automatyczne

```bash
cargo test --workspace --locked
cargo clippy --workspace --all-targets --locked -- -D warnings
npx tsc --noEmit
npm run build
npm test
```
