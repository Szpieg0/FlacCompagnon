# Czym jest Tauri

**Tauri** to framework do budowania aplikacji desktopowych (Windows, macOS, Linux). Łączy dwie części:

- **Backend w Rust** wykonuje ciężką pracę: czyta pliki, liczy analizy, zapisuje tagi, odtwarza dźwięk.
- **Interfejs w technologiach webowych** (HTML, CSS, TypeScript) wygląda jak strona internetowa, ale działa w oknie aplikacji.

## Jak to działa

Tauri nie dołącza własnej przeglądarki. Używa silnika wbudowanego w system: **WKWebView** na macOS, **WebView2** na Windows, **WebKitGTK** na Linuksie. Dzięki temu aplikacje są małe.

Interfejs i backend komunikują się przez **polecenia (commands)**: interfejs prosi Rust np. „przeanalizuj ten plik”, a Rust zwraca wynik. Backend może też wysyłać zdarzenia, np. postęp analizy.

## Tauri a Electron

**Electron** (VS Code, Slack) dołącza całą przeglądarkę Chromium, więc aplikacje są większe i zużywają więcej pamięci. Tauri jest lżejszy, ale:

- silnik webowy zależy od systemu, więc zachowanie może się trochę różnić między platformami;
- backend pisze się w Rust, który ma stromą krzywą nauki.

## Tauri we FlacCompagnon

| Folder | Rola |
| --- | --- |
| `core/` | Logika analizy w Rust. Nie zależy od Tauri, więc działa też w CLI i w Aède |
| `services/` | Edycja tagów, konwersja, playlisty |
| `src-tauri/` | „Opakowanie” Tauri: wystawia funkcje jako polecenia, menu, odtwarzanie |
| `src/` | Interfejs w SolidJS, budowany przez Vite. Wywołania backendu są w `src/api.ts` |

W praktyce: zmiany w interfejsie widać od razu w trybie `dev`, a zmiany w Rust wymagają kompilacji.
