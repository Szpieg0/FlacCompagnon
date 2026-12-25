# Szkic issue dla autora (seria 3) — ~~do akceptacji właściciela przed wysłaniem~~

**Nieaktualne:** 21.12 zdecydowałeś, żeby zamiast issue robić od razu PR-y. Przy każdym punkcie jest wynik.

Tytuł: **Proposals before the next PRs: drag-out, notifications, trap corpus, XLD logs, A/B, source estimate, fake bitrate**

---

Hi! Before preparing anything, here are proposals that change scope or add a dependency, so I'd like your decision on each. ~~Smaller items (a row context menu with *Show in Finder* / *Copy Paths*, and Dock progress with a badge when a background scan finishes, both using Tauri's built-in window API) I'll send as ordinary draft PRs.~~ **Zrobione (#30, #31).**

~~**1. Drag rows out to Finder or a tag editor.** Inside the table, dragging keeps reordering rows. Once the pointer leaves the window, the rows would become a native file drag: copy only, never move, so a Finder drop cannot move a file out of a library. Tauri has no built-in drag-out, so this needs `tauri-plugin-drag` (MIT/Apache-2.0, CrabNebula). Is that dependency acceptable?~~ **Zrobione 22.12 (PR #32).**

~~**2. System notification when a background scan finishes.** Optional and off by default, next to the Dock bounce and badge. It needs the official `tauri-plugin-notification` and a macOS permission prompt. Worth it, or are the Dock bounce and badge enough?~~ **Zrobione 22.12 (PR #31).**

~~**3. Test files for known traps.** Extend `tools/test-corpus` with generated cases that fool spectral or lossless checks: a declipped and "enhanced" master (a Platinum Notes-like chain built from open filters, no proprietary tool), lossyWAV-processed FLAC, WavPack hybrid lossy part alone, high-bitrate Fraunhofer-style MP3 (FFmpeg's encoders only, so possibly an approximation), a 256 kbps MP3 re-encoded at 320, and a dark analog-style master with little HF content that must *not* be flagged. Generated, not committed, like the current corpus. Some encoders (lossyWAV, wavpack) would be optional external tools, and their cases skipped when missing. OK, and which cases matter most to you?~~ **Zrobione 22.12 (PR #33).**

**4. XLD logs, then whipper and CUERipper.** `core::eac` parses EAC EN/FR logs and compares CRCs. XLD is the main ripper on macOS. I'd add a separate bounded XLD parser feeding the same comparison (CRC32 with the logged policy, AccurateRip declarations recorded but not looked up, checksum present-but-unvalidated wording), with fictional fixture logs. Same module, or a sibling `core::rip_log` with EAC moved under it later? **Częściowo (PR #34):** XLD jest, whipper i CUERipper oraz pokazanie logów w aplikacji i CLI nie.

**5. A/B comparison of two files or albums.** Side by side: spectrograms, DR, LUFS, verdicts and a bit-identity check of decoded PCM. Different masterings will never compare as identical, and the UI would say so. Where would you want it: a window from a two-row selection, or a mode in the inspector? (This also depends on how the 0.12 UI settles, so it can wait.) **Częściowo (PR #37):** porównanie dwóch plików jest; albumów i spektrogramów obok siebie nie.

~~**6. Estimated source: codec + bitrate class + uncertainty.** PR #21 adds a bound from the cutoff. The transcoding detector already searches MP3/AAC frame alignments; its strongest match could also yield the likely codec and a coarse bitrate class ("MP3 ~128 kbps, low confidence"). The bitrate side would be calibrated on the corpus from point 3. Before starting I'd check that the published methods (e.g. inverse-decoder approaches) are free of patents. Do you want this shown at all, or would a codec-only answer be safer?~~ **Zrobione inaczej 25.12 (`b3983dd`, PR #44):** Est. bitrate obok Bitrate. Nazwy kodeka celowo nie podajemy (test nie odróżnia pewnie MP3 od AAC).

**7. Fake bitrate in lossy files (MP3 128 → 320).** Today there is the bandwidth hint, plus the ≥ 1.2 × bound in #21. A forensic method (re-quantization / scale-factor statistics, from published research) would give a real finding instead of a hint. Same questions: a separate finding or part of the hint, and what wording? **Częściowo (PR #44):** ⚠ z odcięcia pasma jest; metoda badawcza nie.

No code is copied from other tools; ideas come from public descriptions and papers, credited in the PRs.
