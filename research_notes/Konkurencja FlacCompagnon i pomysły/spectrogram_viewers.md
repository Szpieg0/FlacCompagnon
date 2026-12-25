# Spectrogram viewers and visual audio-quality analysers: inventory and ideas for FlacCompagnon (state as of 16 Dec 2026)

How these notes were made: this is feature-level research only. Sources were READMEs, user manuals, changelogs and release notes, issue trackers, app-store listings, forum threads and search-result summaries. No other project's source code was opened. FFmpeg's `doc/filters.texi`, SoX's `sox.1` man page and the Sonic Visualiser / Sonic Lineup CHANGELOGs are documentation files, read through GitHub.

Two limits shaped what could be checked:
- **Blocked sites:** this session's network policy blocked most official vendor sites, so they could not be opened directly: spek.cc, sonicvisualiser.org, friture.org, xivero.com, ravensoundsoftware.com, manual.audacityteam.org, Wikipedia, formulae.brew.sh, download.steinberg.net, helpx.adobe.com, apps.apple.com, Reddit, Hydrogenaudio, deltaw.org, masteringthemix.com, whatsmybitrate.org and codeberg.org.
- **Search budget:** the shared web-search budget ran out twice.

Findings that come only from a search engine's summary of a page, not from opening the page, are marked **(search summary)**. GitHub-hosted docs and iZotope's S3-hosted RX 9 manual were opened directly.

Labels used throughout:
- **FC** = FlacCompagnon v0.11.0.
- **FC: covered / partial / gap** = whether the feature already exists in FC, based on the coordinator's description of the app.

---

## 1. Which tools belong here (inventory: platforms, licence or price, maintenance status, macOS)

### Takeaway
The field falls into six groups:
1. Single-purpose "drop a file, see a spectrogram" viewers: Spek, its forks spek-X and spek-rs, and small Mac App Store apps.
2. Research workbenches: Sonic Visualiser, Sonic Lineup, Raven, Friture, Baudline.
3. Editors and repair suites with spectral views: Audacity, ocenaudio, iZotope RX, SpectraLayers, Adobe Audition, WaveLab.
4. Authenticity or quality analysers with visual output: MusicScope (defunct), flac-verifier, FakeFLac checker, AudioAuditor.
5. Command-line renderers: SoX, FFmpeg.
6. Player and visualiser add-ons: a foobar2000 component, mpv scripts, openmeters.

For a Mac user in December 2026:
- Upstream Spek is stale: last release in January 2023, an Intel-only official build, and Gatekeeper complaints.
- The actively maintained free options are Sonic Visualiser (5.2.3 on 15 Dec 2026, universal binary) and Audacity 4.0.x.
- The closest open-source competitor is flac-verifier, a Rust app licensed AGPL-3.0. Version 4.2.3 came out on 9 Dec 2026, and it already ships an in-app forensic spectrogram viewer.

### Cited Findings

#### A. Simple spectrogram viewers (Spek family and clones)

**Spek (upstream, alexkay/spek)**
- **What it is:** an "acoustic spectrum analyser" in C++ that uses FFmpeg to decode audio and wxWidgets for the interface. GPL-3.0, for BSD, Linux, Windows and macOS. About 3.5k stars, 299 forks. — [Spek README](https://github.com/alexkay/spek)
- **Latest release:** 0.8.5, dated 2023-01-09 in the README. It upgraded to FFmpeg 5.1, added two palettes and changed the default palette, made the DFT window size and window function adjustable, allowed switching audio streams and channels, and added 14 translations. — [Spek README](https://github.com/alexkay/spek)
- The release page calls the 0.8.5 Windows and macOS binaries "beta". 0.8.4 was a source-only (tarball) release "to get Spek re-added to Debian". — [Spek releases](https://github.com/alexkay/spek/releases)
- **Apple Silicon, conflicting signals:**
  - DoesItARM lists v0.8.5 as Intel (x86_64) only and "not yet reported to be native"; that page was updated 27 Oct 2025. — [DoesItARM](https://doesitarm.com/app/spek) (search summary)
  - The Homebrew *formula* (a build from source) lists Apple Silicon support on Sequoia and Tahoe for 0.8.5. — [Homebrew formula](https://formulae.brew.sh/formula/spek) (search summary)
  - The two probably differ because one describes the official DMG and the other a source build. This could not be checked directly.
- **macOS friction in the issue tracker:** #318 "Spek won't install on MacOS Sequoia 15.0.1" (13 Dec 2024), #324 "macOS 15.2 Sequoia malware check fails" (24 Jan 2025), #332 "Apple Silicon Support?" (28 Jun 2025), #347 "Support Ending for Intel-Based Apps" (26 May 2026). The tracker has 135 open issues; the newest, #356, was opened on 29 Nov 2026. — [Spek issues](https://github.com/alexkay/spek/issues)

**spek-X (MikeWang000000/spek-X)**
- A fork of "Spek-alternative". It added:
  - command-line saving of spectrograms, an Apple Silicon binary, a Windows Arm64 binary and High-DPI support (0.9.0);
  - switching between audio channels (0.9.2);
  - 32-bit FLAC support (0.9.3);
  - FFmpeg 7.1 and macOS Universal binaries (0.9.4, dated 2025-02-06).
- About 241 stars. — [spek-X README](https://github.com/MikeWang000000/spek-X); [spek-X releases](https://github.com/MikeWang000000/spek-X/releases)
- The macOS builds are unsigned: the release notes tell users to strip the quarantine attribute with `xattr`. 0.9.2 removed the "check for updates" feature. — [spek-X releases](https://github.com/MikeWang000000/spek-X/releases)

**spek-rs (patryk-ku/spek-rs)**
- A Rust "alternative to Spek", described as "a GUI for ffmpeg's showspectrumpic function". Its palettes are based on FFmpeg's.
- It was written because the original Spek "seemed unmaintained" and was hard to install on rolling-release distributions.
- MIT licence. Builds for Windows (MSI marked experimental, plus a portable exe), Linux (deb, rpm, AppImage, AUR) and macOS (arm64 and amd64 zips that the author cannot test). 47 stars. — [spek-rs README](https://github.com/patryk-ku/spek-rs)

**"Spek Spectrogram analyzer" (App Store)**
- An iPad-designed app, free, not verified for macOS. A playhead moves across the spectrogram during playback. Listed formats: AIFF, MP3, AAC, M4A, FLAC, OGG. — [App Store listing](https://apps.apple.com/us/app/spek-spectrogram-analyzer/id6778501151) (search summary)
- Its relationship to upstream Spek is unknown.

**Other Mac App Store apps (search summary)**
- **Audio Analyzer** (Pawel Krzywdzinski, $9.99): real-time spectrum, spectrogram, oscilloscope and octave RTA (real-time analyser); imports many audio file formats; colour or black-and-white spectrograms; linear or log frequency scale. — [App Store](https://apps.apple.com/tn/app/audio-analyzer/id681184981)
- **SpectraView Studio** (Jeemedia, Mac and iPad): a colour-coded frequency map over time. It follows playback live, or analyses any position when paused, and shows loudness figures. Requires macOS 26.5+ and Apple M1 or later. — [App Store](https://apps.apple.com/app/id6772296403)
- **Sonance** ($3.99 or $2.99 depending on storefront): spectrum analyser and spectrograph with a music player; analyses the player, the microphone or line-in. — [App Store](https://apps.apple.com/us/app/sonance/id423666302)
- **Muzz – Audio Spectrum Analyzer** ($5.99): "load any type of audio file"; one user reported that it freezes. — [App Store](https://apps.apple.com/us/app/muzz-audio-spectrum-analyzer/id6443873744)
- Also listed, without details: SpectrumView (Oxford Wave Research) — [App Store](https://apps.apple.com/np/app/spectrumview/id472662922); HotPaw Piano Roll Music Spectrograph — [App Store](https://apps.apple.com/app/id964324734).

#### B. Research workbenches

**Sonic Visualiser (SV)**
- **Releases:** 5.2.3 on 15 Dec 2026 fixed a crash when switching to the peak-frequency spectrogram, fixed Windows plugin packaging and made "minor performance improvements in spectrograms". 5.2.2 on 9 Dec 2026 included a fix for opening "FLAC files without known frame counts". — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)
- **macOS:** since 4.4 (17 Sep 2021) the Mac package is a universal binary with an arm64 slice. 5.2 (6 Mar 2025) "substantially improve[d] responsiveness during scrolling and zooming" on the Mac. — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)
- **Licence:** the source is public on GitHub. The licence (GPL) and the developer (Queen Mary University of London, Centre for Digital Music) are from prior knowledge and were not re-verified, because sonicvisualiser.org and Wikipedia were blocked.

**Sonic Lineup** (sibling of SV)
- Built for "quick" comparative visualisation of multiple recordings of the same "source material". The first file opened is the reference; the others are time-aligned to it with the MATCH algorithm, after a check for pitch differences. Even unrelated files get "aligned", meaninglessly. It is not meant for editing, annotation or precise measurement. — [Sonic Lineup reference manual](https://sonicvisualiser.org/sonic-lineup/doc/reference/1.0.1/en/index.html) (search summary)
- View modes: waveform, spectrogram, pitch track, key histogram and stereo azimuth plot. — [SV platform page](https://sonicvisualiser.org/platform) (search summary)
- Last release v1.1 on 18 Aug 2020, which added an Alignment menu and subsequence alignment for fragments. v1.0 (25 Oct 2019) added a "first-run explainer dialog". — [Sonic Lineup CHANGELOG](https://github.com/sonic-visualiser/sonic-lineup/blob/default/CHANGELOG)

**Friture**
- "Visualize and analyze live audio data in real-time": scope, spectrum analyser, rolling 2D spectrogram. GPL-3.0. The README does not mention opening files. — [Friture README](https://github.com/tlecomte/friture)
- Cross-platform: Linux, macOS, Windows. — [LinuxLinks](https://www.linuxlinks.com/friture-real-time-audio-analyzer/); [AlternativeTo](https://alternativeto.net/software/friture/about) (search summary)
- Repository last updated 3 Nov 2026, about 1.1k stars. — [GitHub topic: spectrogram](https://github.com/topics/spectrogram?o=desc&s=stars)

**Raven Lite 2.0 (Cornell Lab of Ornithology)**
- Free software to "record, save, and visualize sounds as spectrograms and waveforms". — [Manchester Met software page](https://mmu.ac.uk/about-us/professional-services/itd/software/software-download-centre/raven-lite) (search summary)
- Version 2.0 added: more memory for longer views and higher sample rates, no limit on sound length, and paged sound windows. — [Raven Lite 2.0 announcement](https://www.mail-archive.com/bioacoustics-l@cornell.edu/msg01927.html) (search summary)
- Obtained through a free "order" that requires contact details; a serial number is entered on first launch. Windows builds need 64-bit Windows. — [Cornell store](https://store.birds.cornell.edu/products/raven-lite-2-0-free-license) (search summary)
- Cornell says it will eventually stop selling Raven Pro and replace it with free "Workbench" modules. — [Cornell Raven page](https://www.birds.cornell.edu/brp/raven-pro) (search summary)

#### C. Editors and repair suites with a spectral view

**Audacity**
- **4.0 release line:** 4.0.0 (03 Sep), 4.0.1 (30 Sep) and 4.0.2 (02 Nov, latest). The 4.0.0 notes say "Spectrogram has been redesigned with clearer guides and rulers, and faster rendering", and add light, dark and high-contrast interface themes with accent colours. — [Audacity releases](https://github.com/audacity/audacity/releases)
- The release page shows no years. The order of entries (4.0 alpha-2 on 03 Nov, 3.7.7 on 11 Dec, 4.0 beta 2 on 11 Jun) implies that 4.0.0 shipped in September 2026.
- The 3.7.6 notes say a "spectrogram wavelet analysis" had been mistakenly described as shipped; it was not enabled. — [Audacity releases](https://github.com/audacity/audacity/releases)

**ocenaudio**
- Proprietary freeware for Mac, Windows and Linux. An AlternativeTo commenter called it "the easiest and fastest alternative for Spek". — [AlternativeTo: Spek alternatives](https://alternativeto.net/software/spek) (search summary)

**iZotope RX 12**
- Version 12.0.0 was released on 28 Apr 2026. — [RX Advanced release notes](https://www.izotope.com/en/products/release-notes/rx-advanced-release-notes) (search summary)
- The interface changes include a "larger spectrogram", module search and a resizable History panel. New: Streaming Preview and Loudness Optimize. — [MusicRadar](https://www.musicradar.com/music-tech/izotope-upgrades-rx-with-a-film-focused-stem-separation-module-and-improved-machine-learning); [Sound On Sound](https://www.soundonsound.com/news/izotope-rx-12-here) (search summary)
- Prices: Elements $99, Standard $399, Advanced $1,399; upgrades from $129 (Standard) and $269 (Advanced). Sources differ slightly. — [Rekkerd](https://rekkerd.org/izotope-launches-rx-12-a-50-tool-ecosystem-that-makes-flawless-sound-achievable-for-anyone/) (search summary)

**iZotope Insight 2** (metering suite)
- Still listed at $199 on Native Instruments' pricing page, with macOS Tahoe 26.1 among supported systems. Some retailers mark it as no longer available. — [NI pricing](https://www.native-instruments.com/en/products/soundwide-partners/izotope/insight-2/pricing/); [Solotech](https://shop.solotech.com/products/izotope-insight-2-essential-metering-suite) (search summary)

**Steinberg SpectraLayers 12**
- The release focuses on upmixing, voice processing and unmixing. — [Sound On Sound](https://www.soundonsound.com/news/steinberg-unveil-spectralayers-12) (search summary)
- Go, Pro and Elements editions exist. — [Steinberg SpectraLayers 12 help](https://download.steinberg.net/downloads_software/SpectraLayers_12/help/Pro/_spectralayers_12.html); [Plugin Boutique (Elements 12)](https://www.pluginboutique.com/product/3-Studio-Tools/48-Audio-Editor/15175-SpectraLayers-Elements-12) (search summary)

**Adobe Audition**
- Offers a Frequency Analysis panel, an Amplitude Statistics panel and a Phase Meter, plus the Spectral Frequency Display in the Waveform Editor. — [Adobe Audition help](https://helpx.adobe.com/audition/using/analyzing-phase-frequency-amplitude.html) (search summary)

**WaveLab Pro 12**
- Has a "Spectrogram Options" dialog for spectral editing. Only the page title was seen. — [Steinberg WaveLab 12 help](https://steinberg.help/wavelab_pro/v12/en/wavelab/topics/spectral_editing/spectral_editing_spectrogram_options_dialog_r.html) (search result title only)

#### D. Authenticity and quality analysers with visual output

**MusicScope (XiVero, Germany)**
- Windows and Mac. Offers a bit monitor ("Identify whether all bits are evenly used"), spectrogram, spectrum and waterfall. — [audioXpress MusicScope tag](https://audioxpress.com/index.php/tags/high-resolution-audio/MusicScope); [HighResAudio magazine](https://mag.highresaudio.com/content/intro) (search summary)
- A 2020 Roon Community post says XiVero "has ceased operations". — [Roon Community](https://community.roonlabs.com/t/hi-rez-foolishness/125782.md?page=3) (search summary)

**flac-verifier (FraysKosher)**
- A "pure-Rust audio forensics engine" that detects lossy and AI transcodes, fake Hi-Res and fake 24-bit FLACs.
- Platforms: Windows (primary), macOS Universal (unsigned, "community-tested"), Linux, and a WebAssembly web app.
- AGPL-3.0. Version 4.2.3. — [flac-verifier README](https://github.com/FraysKosher/flac-verifier)
- Releases v4.0.2 to v4.2.3 came between 1 and 9 Dec 2026. — [flac-verifier releases](https://github.com/FraysKosher/flac-verifier/releases)
- About 216 stars; updated 14 Dec 2026. — [GitHub topic: spectrogram](https://github.com/topics/spectrogram?o=desc&s=stars)

**FakeFLac Lossless audio checker (Haki-22)**
- A Python/Kivy GUI that spots fake lossless files by comparing spectrograms. GPL-3.0; a Windows exe is the only release. — [FakeFLac README](https://github.com/Haki-22/FakeFLac-Lossless-audio-checker)

**AudioAuditor**
- A Windows tool with a spectrogram viewer that also checks for fake lossless files, clipping and AI-generated audio. AlternativeTo calls it "a beautiful Windows program for analyzing audio quality". — [AlternativeTo](https://alternativeto.net/software/spek) (search summary)

#### E. Command-line renderers

**SoX**
- The `spectrogram` effect renders a PNG with time on the X axis, frequency on the Y axis and magnitude as colour. Channels are stacked top to bottom.
- The man page copy in the GitHub mirror is dated 31 Dec 2014. — [SoX man page (GitHub mirror)](https://github.com/chirlu/sox/blob/master/sox.1)

**FFmpeg**
- Several audio-visualisation filters are documented, including `showspectrumpic` (still image), `showspectrum` (video), `showcwt` (continuous wavelet transform), `aphasemeter`, `ahistogram` and `astats`. — [FFmpeg filters documentation (GitHub mirror of doc/filters.texi)](https://github.com/FFmpeg/FFmpeg/blob/master/doc/filters.texi)

#### F. Player, visualiser and metering add-ons

**foo_vis_spectrum_analyzer** (foobar2000 component)
- Spectrum (bars, curve, radial), Spectrogram, Peak/RMS, Balance/Correlation, Oscilloscope, Goniometer and Bit Meter.
- Windows only; foobar2000 v2.0+; MIT licence. v0.14.0.0 dated 2026-11-13. — [foo_vis_spectrum_analyzer README](https://github.com/stuerp/foo_vis_spectrum_analyzer)

**openmeters**
- "Fast and professional audio metering/visualization for Linux", written in Rust, GPL-3.0+.
- Linux only, needing PipeWire and Vulkan or OpenGL. Windows and macOS support is a "strong maybe". — [openmeters README](https://github.com/httpsworldview/openmeters)
- 251 stars; updated 14 Dec 2026. — [GitHub topic: spectrogram](https://github.com/topics/spectrogram?o=desc&s=stars)

**mpv-scripts (mfcc64)**
- Lua scripts that add waveform, spectrogram and vectorscope displays to mpv. 207 stars; updated 7 Nov 2025. — [GitHub topic: spectrogram](https://github.com/topics/spectrogram?o=desc&s=stars)

**calebj0seph/spectro**
- A live spectrogram in the web browser. 602 stars; last updated 2 Mar 2023. — [GitHub topic: spectrogram](https://github.com/topics/spectrogram?o=desc&s=stars)

### Inferences

**Inventory table, focused on macOS.** Each row condenses the cited findings above. "Active" means a release or commit in 2026.

| Tool | Type | macOS status | Licence / price | Maintenance (Dec 2026) |
|---|---|---|---|---|
| Spek 0.8.5 | Simple viewer | Official DMG Intel-only; Gatekeeper issues | GPL-3.0, free | Stalled: last release Jan 2023, issues still filed |
| spek-X 0.9.4 | Spek fork | Universal, unsigned (`xattr` workaround) | Fork of GPL Spek (licence not shown in summary) | Last release Feb 2025 |
| spek-rs | Rust GUI for FFmpeg `showspectrumpic` | arm64/amd64 zips, untested by author | MIT | Small (47 stars) |
| Sonic Visualiser 5.2.3 | Research workbench | Universal since 2021 | Open source, free | Very active (15 Dec 2026) |
| Sonic Lineup 1.1 | Multi-recording comparison | Yes (Catalina-era fixes) | Free | Dormant since Aug 2020 |
| Audacity 4.0.2 | Editor | Yes | Free (GPL, not re-verified) | Active; spectrogram redesigned in 4.0 |
| ocenaudio | Editor | Yes | Freeware | Unverified |
| iZotope RX 12 | Repair suite | Mac and Windows (not re-verified) | $99 / $399 / $1,399 | Active (April 2026) |
| iZotope Insight 2 | Metering | Supports Tahoe | $199 | Sold, but some retailers delisted it |
| SpectraLayers 12 | Spectral editor | Mac and Windows (not re-verified) | Commercial | Active |
| Adobe Audition | Editor | Mac and Windows (not re-verified) | Subscription | Active (not re-verified) |
| Friture | Real-time analyser | Yes | GPL-3.0 | Active; live input only |
| Raven Lite 2.0 | Bioacoustics | Not verified | Free with registration | Pro being replaced by Workbench |
| MusicScope | Quality analyser | Was Mac and Windows | Commercial | Company reportedly ceased in 2020 |
| flac-verifier 4.2.3 | Authenticity + viewer | Universal, unsigned | AGPL-3.0 | Very active (Dec 2026) |
| FakeFLac checker | Authenticity | Python (Windows exe only) | GPL-3.0 | Small project |
| foo_vis_spectrum_analyzer | Player add-on | Windows only | MIT | Active (Nov 2026) |
| openmeters | Real-time meters | Linux only | GPL-3.0+ | Active (Dec 2026) |
| SoX / FFmpeg | CLI renderers | Yes | Open source | SoX docs date from 2014; FFmpeg active |
| Mac App Store apps | Small apps | Yes | $3–10 | Mixed; most are real-time or microphone-oriented |

**What this means for FC:**
- **Weak free Mac viewer market:** no free, signed, native macOS spectrogram viewer combines Spek's simplicity with modern interaction such as zoom and read-outs. Spek is stale and unsigned, SV is powerful but complex, and the App Store apps are mostly real-time analysers. A polished in-app viewer would fill a real gap for FC's Mac users.
- **Closest model to study (features only):** flac-verifier, the most direct functional peer with a library, forensic markers on the spectrogram, PDF reports and verdict wording. Its AGPL licence and the FC contributor rules mean only ideas can be borrowed, never code.
- **Licence caution:** Spek, SV, openmeters and the FakeFLac checker are GPL-family projects, and flac-verifier is AGPL. Their feature lists are useful as ideas, but FC (MIT app, MPL-2.0 core) must keep its own implementation.

### Gaps
- **Not opened directly:** the blocked sites listed at the top. Spek's website feature list, ocenaudio's current version and spectrogram options, Raven Lite on macOS, and MusicScope's price and layout come only from search summaries or are missing.
- **Baudline:** no information obtained; the search budget ran out. Its last release and abandonment status are unverified.
- **sox_ng** (the reported SoX fork): status unverified, because codeberg.org was blocked.
- **SoX 14.4.2 release date:** only the man page date (31 Dec 2014) was seen.
- **Leads not followed up:** DeltaWave (A/B null-difference comparator), Mastering The Mix Expose 2, WaveLab's bit meter, foobar2000's built-in spectrogram, the Praat and REW spectrograms, and a "macOS app to detect fake lossless audio" (a [DEV Community post](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46), title only). All were blocked or out of search budget.
- **Licence and developer of Sonic Visualiser and Audacity:** not re-verified this session.

---

## 2. Which spectrogram features each tool offers, and which interaction patterns work

### Takeaway
The mature tools (RX, SV, Audacity) combine:
- a navigable spectrogram (an overview strip, zoom by dragging, a colour bar you can drag);
- adjustable analysis settings (scale, FFT size, window, dynamic range);
- linked side views (an averaged spectrum with peak read-outs, a waveform blended onto the spectrogram, a playback cursor);
- annotation and export (boxes and markers, CSV/SVG/PNG).

Spek offers none of the navigation: its only controls are parameter-cycling keys. FC's static annotated PNG output is close to Spek's level. The planned in-app viewer can jump ahead by adopting five things: zoom and pan, crosshair read-outs, a colour-bar dynamic-range control, overlays of FC's own detections, and an averaged-spectrum side panel.

### Cited Findings

#### Zoom and pan

**iZotope RX**
- A waveform overview strip always shows the whole file. You drag the highlighted region to scroll, drag its edges to zoom, and double-click to zoom fully out. — [RX 9 manual: Spectrogram/Waveform display](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html)
- ~~**FC: gap** (PNG only; viewer planned).~~ **Done (in-app inspector, 0.12.0).**

**Sonic Visualiser**
- Can zoom "closer than one sample per pixel" (3.2). — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)
- Added "more standard zoom in/out shortcuts" and a "Key And Mouse Reference" window (5.0). — same source
- Smoother Mac scrolling and zooming with threaded painting (5.2). — same source

**openmeters**
- Ctrl+scroll zooms the spectrogram's frequency axis; middle-drag pans it. — [openmeters README](https://github.com/httpsworldview/openmeters)

**flac-verifier**
- "Full" and "Upper" zoom presets (the "Upper" preset focuses on the high band where codec cutoffs live), plus an expandable "Spek-style Lightbox". — [flac-verifier README](https://github.com/FraysKosher/flac-verifier)

**Spek**
- No zoom: #3 "Zooming and scrolling" has been open since 31 Aug 2012 (milestone 1.0.0); #311 "[REQ] Start/stop frequency range" was opened on 7 Jul 2024. — [Spek issues: zoom search](https://github.com/alexkay/spek/issues?q=is%3Aissue%20zoom)
- #356 (29 Nov 2026) asks to scale the DSD/DSF view down to 60 kHz because the spectrum "is difficult to read". — [Spek issues](https://github.com/alexkay/spek/issues)
- **FC relevance:** FC reads DSF, DFF, DST and SACD ISO, so a DSD range preset is a gap.

**FFmpeg `showspectrumpic`**
- `start` and `stop` options crop the frequency range of a static image. — [FFmpeg filters doc](https://github.com/FFmpeg/FFmpeg/blob/master/doc/filters.texi)

#### Cursor read-outs and measurement

**flac-verifier**
- A "live crosshair" shows kHz, dBFS and time. — [flac-verifier README](https://github.com/FraysKosher/flac-verifier)
- **FC: gap.**

**openmeters**
- Click and hold for crosshairs showing frequency, musical note and time (spectrogram) or level (spectrum). The spectrogram highlights the matching piano key. — [openmeters README](https://github.com/httpsworldview/openmeters)

**RX Spectrum Analyzer**
- Peaks are detected automatically. Hovering shows the exact frequency, amplitude and closest musical note, and a circle marks the peak. — [RX 9 manual: Spectrum Analyzer](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrum-analyzer/index.html)

**Sonic Visualiser**
- Frequency peaks in the spectrum are highlighted and labelled on mouse-over (3.2). — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)
- A measure tool exists (rectangle and crosshairs), shown by fixes in 3.0.2 and 3.3. — same source
- A unit-converter dialog for pitch and timing units (2.5). — same source

**Spek**
- The manual documents no cursor read-out, zoom or playback; its only interactions are open, save, preferences and parameter-cycling keys. — [Spek MANUAL](https://github.com/alexkay/spek/blob/master/MANUAL.md)

#### Frequency scales

**Audacity**
- Linear, Logarithmic, Mel (default), Bark, ERB and Period; minimum and maximum frequency settings. — [Audacity manual: Spectrogram Settings (GitHub copy)](https://raw.githubusercontent.com/audacity/audacity-manual/master/manual/man/spectrogram_settings.html)

**iZotope RX**
- Linear, Mel (default), Bark, Log (down to 100 Hz) and Extended Log (down to 10 Hz), plus a "Piano Roll" overlay. — [RX 9 manual](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html)

**Sonic Visualiser**
- Added a mel scale to the vertical spectrogram scale options in 5.0 (31 Jul 2024). Improved labelling of vertical log scales in 3.1. — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)

**FFmpeg**
- `showspectrumpic` offers lin and log frequency scales. `showcwt` (Morlet wavelet) offers linear, log, bark, mel, erbs, sqrt, cbrt, qdrt and fm. — [FFmpeg filters doc](https://github.com/FFmpeg/FFmpeg/blob/master/doc/filters.texi)

**openmeters**
- ERB, log and linear. — [openmeters README](https://github.com/httpsworldview/openmeters)

**Spek**
- #11 "Use logarithmic scale for frequency" has been open since 31 Aug 2012. — [Spek issues: zoom search](https://github.com/alexkay/spek/issues?q=is%3Aissue%20zoom)
- **FC:** the frequency scale of its PNGs is not stated in the brief; a scale switch is a **gap**.

#### FFT size, window and algorithm

**Spek**
- `w` cycles the DFT window size and `f` the window function (0.8.5). — [Spek MANUAL](https://github.com/alexkay/spek/blob/master/MANUAL.md); [Spek README](https://github.com/alexkay/spek)

**Audacity**
- Window size, window type (Hann default) and a zero-padding factor.
- Algorithms: Frequencies, Reassignment and Pitch (EAC).
- "Enable Spectral Selection" lets you select a frequency range as well as a time range. — [Audacity manual](https://raw.githubusercontent.com/audacity/audacity-manual/master/manual/man/spectrogram_settings.html)

**iZotope RX** — [RX 9 manual](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html)
- Four spectrogram types: regular STFT (short-time Fourier transform); auto-adjustable STFT (FFT size changes with zoom); multi-resolution (finer frequency at lows, finer time at highs); adaptively sparse (slowest).
- Reassignment; frequency and time overlap (4× or 8× suggested).
- "High-Quality Rendering"; "Reduce Quality Above N seconds" (a fast preview for long views); a cache size limit.

**SoX**
- Windows: Hann (default), Hamming, Bartlett, Rectangular, Kaiser and Dolph, with plain-English trade-offs: Hamming for "better frequency resolution (but lower dynamic-range)", Dolph for "higher dynamic-range (but poorer frequency-resolution)". — [SoX man page](https://github.com/chirlu/sox/blob/master/sox.1)

**FFmpeg**
- 22 window functions, including hann (default), blackman-harris, flattop, kaiser and dolph. — [FFmpeg filters doc](https://github.com/FFmpeg/FFmpeg/blob/master/doc/filters.texi)

**Sonic Visualiser**
- Oversampling control (3.2); smoothing toggle (5.0). — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)
- **FC:** fixed analysis parameters for its PNGs; **gap**, if users are to be able to adjust them.

#### Dynamic range and colour maps

**Spek**
- `l` / `u` change the lower and upper limit of the dynamic range in dBFS; `p` cycles palettes. — [Spek MANUAL](https://github.com/alexkay/spek/blob/master/MANUAL.md)

**Audacity**
- Gain (default 20 dB), Range (default 80 dB) and Frequency Gain (dB/decade, i.e. a high-frequency boost). — [Audacity manual](https://raw.githubusercontent.com/audacity/audacity-manual/master/manual/man/spectrogram_settings.html)
- Scheme: "two colorways or two grayscale settings". — [Audacity manual: Spectrograms Preferences (GitHub copy)](https://raw.githubusercontent.com/audacity/audacity-manual/master/manual/man/spectrograms_preferences.html)

**Roseus colormap**
- Perceptually uniform (designed in the CAM16-UCS colour space), with nearly the full lightness range, and "developed for Audacity spectrogram". — [Roseus README](https://github.com/dofuuz/roseus)

**iZotope RX**
- A colour-map ruler shows which colour maps to which amplitude. You click and drag it to shift the range, and scroll to widen or narrow it. Several colour maps are available. — [RX 9 manual](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html)

**SpectraLayers (Display Panel)**
- Amplitude range, brightness curve (gamma), selection opacity, a "Refinement" control that sharpens the spectrogram, and numeric range fields for time, frequency and waveform. — [SpectraLayers 12 Display Panel help](https://download.steinberg.net/downloads_software/SpectraLayers_12/help/Go/_display_panel.html) (search summary)

**SoX** — [SoX man page](https://github.com/chirlu/sox/blob/master/sox.1)
- `-z`: dynamic range (default 120 dB, range 20–180).
- `-Z`: upper limit (brightness).
- `-n`: auto-normalise so the loudest pixel is brightest.
- `-q`: quantises colours to a few levels, a "poster-like effect making it easier to discern magnitude bands of similar level".
- `-m`: monochrome. `-h`: high-colour palette. `-p`: palette permutations. `-l`: printer-friendly light background.
- `-a`: suppresses axis lines "to discern artefacts at the spectrogram edges".
- `-r`: raw image without axes.

**FFmpeg `showspectrumpic`** — [FFmpeg filters doc](https://github.com/FFmpeg/FFmpeg/blob/master/doc/filters.texi)
- Colour schemes: channel, intensity, rainbow, moreland, nebulae, fire, fiery, fruit, cool, magma, green, viridis, plasma, cividis and terrain. Magma, viridis, plasma and cividis are the perceptually uniform family.
- Intensity scale: lin, sqrt, cbrt, log, 4thrt, 5thrt.
- `drange`: 10–200 dB, default 120. `limit`: upper level in dBFS.
- Also saturation and colour rotation.

**Sonic Visualiser** — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)
- "Hybrid" normalisation (3.0): each column is normalised to its peak, then scaled by the log of that peak, "quite visually clear results".
- New colour maps (3.2) and a default-colour-scale preference (3.0).
- Dark mode on all platforms (4.1).
- dB-scale correction to 20·log10 (4.4).

**openmeters**
- A colour map with adjustable stop positions and spreads; shareable JSON themes. — [openmeters README](https://github.com/httpsworldview/openmeters)

**flac-verifier**
- Uses the "Magma" colour map in the viewer and in its PDFs. — [flac-verifier README](https://github.com/FraysKosher/flac-verifier); [flac-verifier releases](https://github.com/FraysKosher/flac-verifier/releases)
- **FC: partial.** Four fixed colour schemes plus a colour bar in the PNG. Interactive dynamic-range control and an explicit perceptually uniform or colour-blind-safe map such as cividis are **gaps**; check whether FC's four schemes already include one.

#### Channel views

**Spek**
- `c` switches channel, `s` switches stream. — [Spek MANUAL](https://github.com/alexkay/spek/blob/master/MANUAL.md)
- #328 reports the spectrum not updating when the next channel is selected. — [Spek issues](https://github.com/alexkay/spek/issues)

**FFmpeg**
- `mode=combined|separate` shows all channels in one row or in separate rows. — [FFmpeg filters doc](https://github.com/FFmpeg/FFmpeg/blob/master/doc/filters.texi)

**SoX**
- Channels are stacked top to bottom; a single channel can be picked with `remix`. — [SoX man page](https://github.com/chirlu/sox/blob/master/sox.1)

**RX Spectrum Analyzer**
- L and R buttons show or hide each channel. — [RX 9 manual: Spectrum Analyzer](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrum-analyzer/index.html)

**openmeters**
- The oscilloscope offers L, R, mid/mono and side traces. The stereometer has low, mid and high band views and a correlation meter. — [openmeters README](https://github.com/httpsworldview/openmeters)

**Sonic Lineup**
- A "stereo azimuth plot" view. — [SV platform page](https://sonicvisualiser.org/platform) (search summary)
- **FC: gap.** No documented Mid/Side *spectrogram* mode was found in the viewers checked. FC already measures fake stereo, HF stereo width and band phase, so a Side-channel spectrogram would show those results visually.

#### Averaged spectrum next to the spectrogram

**iZotope RX**
- The Spectrum Analyzer shows the momentary spectrum at the playhead, the average spectrum of a selected time and frequency range, or the real-time output. — [RX 9 manual: Spectrum Analyzer](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrum-analyzer/index.html)

**Adobe Audition**
- The Frequency Analysis panel switches between log and linear frequency, sets the FFT size, and can overlay up to eight frozen "Hold" snapshots during playback. — [Adobe Audition help](https://helpx.adobe.com/audition/using/analyzing-phase-frequency-amplitude.html) (search summary)

**Sonic Visualiser**
- The Spectrum layer gained a horizontal scale (3.1) and frequency-axis zoom (3.0). — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)

**openmeters**
- Spectrum analyser: raw or A-weighted, line or bar style, peak labels, and no averaging, exponential averaging or peak hold. — [openmeters README](https://github.com/httpsworldview/openmeters)

**FakeFLac**
- Reports a single number, the "most used highest frequency", where genuine lossless should score higher. — [FakeFLac README](https://github.com/Haki-22/FakeFLac-Lossless-audio-checker)
- ~~**FC: partial.** The spectral cutoff exists as an informational number; an averaged spectrum plot is a **gap**.~~ **Done** (average spectrum beside the plot).

#### Waveform overlay

**iZotope RX**
- A "Waveform transparency balance" slider superimposes the waveform on the spectrogram, which the manual says "helps spot clipping, clicks, and pops". — [RX 9 manual](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html)

**Sonic Visualiser**
- The 5.0 "opaque toggle" makes a spectrogram translucent so it can be laid over other layers, "including other spectrograms". — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)

**openmeters**
- The waveform lane has an optional low/mid/high band-level overlay. — [openmeters README](https://github.com/httpsworldview/openmeters)
- **FC: gap.** FC already detects clipping, clicks and dropouts, so a waveform blend would show them.

#### Playback cursor sync

**Sonic Visualiser**
- Has a playback pointer; 4.4 fixed "time lag between visual position of playback pointer and actual audio played". — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)

**SpectraView Studio**
- "Follows playback live or analyses any position in the file when paused." — [App Store](https://apps.apple.com/app/id6772296403) (search summary)

**Spek iPad app**
- A playhead moves across the spectrogram. — [AlternativeTo](https://alternativeto.net/software/spek) (search summary)

**Sonic Lineup**
- Playback with fast-forward and rewind in aligned views (1.0 fixes). — [Sonic Lineup CHANGELOG](https://github.com/sonic-visualiser/sonic-lineup/blob/default/CHANGELOG)
- ~~**FC: gap.** FC has a player with EQ, but the spectrogram is a separate PNG.~~ **Done (playback with a playhead in the inspector, 0.12.0).**

#### Markers and annotations

**Sonic Visualiser**
- A "Box" annotation layer, "typically used for time-frequency boxes to be annotated over a spectrogram" (4.0). — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)

**flac-verifier**
- "Toggleable forensic markers". — [flac-verifier README](https://github.com/FraysKosher/flac-verifier)
- "Finding codes drive spectrogram markers and PNG overlays", so flags that are exempted no longer show alarm markers (v4.1.2). — [flac-verifier releases](https://github.com/FraysKosher/flac-verifier/releases)
- Localised overlay markers and evidence lines (v4.2.3). — same source

**RX and openmeters**
- Piano-roll overlays. — [RX 9 manual](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html); [openmeters README](https://github.com/httpsworldview/openmeters)
- ~~**FC: gap.** FC's own findings (cutoff, clipping, clicks and dropouts, true-peak location) are not drawn on the image.~~ **Done (cutoff line and finding markers on the plot, 0.12.0).**

#### A/B, side-by-side and difference views

**Sonic Lineup**
- Stacks aligned recordings against a reference; switching the view mode applies to all files at once. — [Sonic Lineup reference](https://sonicvisualiser.org/sonic-lineup/doc/reference/1.0.1/en/index.html) (search summary)

**Sonic Visualiser**
- Translucent spectrograms can be overlaid "of differing bin counts" (5.0). — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)

**Adobe Audition**
- Up to eight "Hold" spectrum snapshots overlaid. — [Adobe Audition help](https://helpx.adobe.com/audition/using/analyzing-phase-frequency-amplitude.html) (search summary)

**foo_vis_spectrum_analyzer**
- "Multiple stacked or overlapping graphs". — [foo_vis_spectrum_analyzer README](https://github.com/stuerp/foo_vis_spectrum_analyzer)

**FakeFLac**
- Plots a file's spectrogram next to the spectrogram of its *own lossy re-encode*. It can play the original, the lossy version and their *difference*. — [FakeFLac README](https://github.com/Haki-22/FakeFLac-Lossless-audio-checker)

**flac-verifier**
- Its web demo compares two files in its results. — [flac-verifier README](https://github.com/FraysKosher/flac-verifier)

**MusicScope**
- Was used by darko.audio to compare "Three versions of Björk's Vulnicura". — [darko.audio MusicScope tag](https://darko.audio/tag/musicscope/) (search summary)
- ~~**FC: gap.** A/B comparison is explicitly absent from FC.~~ **Partly done** (Compare window, PR #37; no spectrograms side by side).

#### Export and batch generation

**Spek**
- Exports only through Ctrl-S ("save the spectrogram as an image file"). — [Spek MANUAL](https://github.com/alexkay/spek/blob/master/MANUAL.md)
- Users ask for batch processing: #343 (17 Feb 2026) and #320 (17 Jan 2025). — [Spek issues](https://github.com/alexkay/spek/issues)
- spek-X added command-line saving. — [spek-X README](https://github.com/MikeWang000000/spek-X)

**Sonic Visualiser** — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)
- Image and SVG export (3.0).
- "Export of spectrogram data to CSV formats" and CSV format options (4.1).
- Streamed export of very large CSV files (3.1).

**SoX**
- Writes the PNG to a file or to stdout, with a title (`-t`) and a comment (`-c`). — [SoX man page](https://github.com/chirlu/sox/blob/master/sox.1)

**FFmpeg**
- `showspectrumpic` has a `legend` option (axes, on by default); the default size is 4096×2048. — [FFmpeg filters doc](https://github.com/FFmpeg/FFmpeg/blob/master/doc/filters.texi)

**flac-verifier**
- CLI with PNG and PDF output and caching; per-album PDF reports; CSV/JSON export. — [flac-verifier README](https://github.com/FraysKosher/flac-verifier)
- PDF redesign with "framed Magma spectrograms with forensic overlays" (4.2.0). — [flac-verifier releases](https://github.com/FraysKosher/flac-verifier/releases)
- A setting to hide drive paths and folder names in reports and exports (4.1.0). — same source
- **FC: covered** for batch PNG generation, the CLI and CSV/JSON. **Gap** for SVG export, CSV export of spectrogram data, PDF reports with framed spectrograms, and a privacy toggle that hides paths in exports.

#### Performance patterns

**iZotope RX**
- "Reduce Quality Above" (a fast preview past N seconds of visible audio) and a cache limit. — [RX 9 manual](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html)

**Sonic Visualiser**
- Threaded painting on the Mac (5.2). — [SV CHANGELOG](https://github.com/sonic-visualiser/sonic-visualiser/blob/default/CHANGELOG)

**flac-verifier**
- "On-demand spectrograms kept responsive during scans" and SIMD decoding (4.2.1). — [flac-verifier releases](https://github.com/FraysKosher/flac-verifier/releases)

### Inferences

**How readable each tool is for non-experts** (judgement based on the findings above):
- **Spek:** easiest to start with (one window, no settings needed). But it has no read-outs, no zoom and no guidance, so users eyeball cutoffs on a fixed linear plot.
- **RX and Audacity:** powerful, but both default to a **Mel** scale. Mel compresses the top octave, where codec cutoffs (16–20 kHz) sit. For spotting transcodes, FC's viewer should default to a **linear** frequency axis and offer log or mel as options.
- **SV:** the most capable free tool, but its layer and pane model is complex. Sonic Lineup is simpler, but its "alignment" idea assumes related recordings.
- **flac-verifier:** shows the verdict first and the spectrogram as evidence, with markers. This is the friendliest model for FC's audience.

**Feature matrix: what FC's planned viewer could adopt.** FC is MIT/MPL; ideas only, no code reuse.

| Idea | Seen in | FC status | Notes |
|---|---|---|---|
| ~~Overview strip + drag to zoom/pan + double-click to reset~~ | ~~RX, SV, openmeters~~ | ~~gap~~ | ~~Core of the viewer~~ **Done (0.12.0).** |
| View presets: "Full", "Upper band", "Hi-res above 20 kHz", "DSD 0–100 kHz" | flac-verifier ("Upper"); Spek #356 asks for DSD | gap | Cheap and high value for transcode and DSD checks |
| Crosshair read-out (time, kHz, dBFS); peak labels in spectrum | flac-verifier, openmeters, RX, SV | gap | Essential for non-experts **Update 25.12: partly done** (time and frequency read-out; no dBFS under the pointer). |
| ~~Draggable colour bar for dynamic range (shift, widen)~~ | ~~RX; Spek `l`/`u` keys; SoX `-z`/`-Z`/`-n`~~ | ~~partial (static colour bar)~~ | ~~Turn the existing colour bar into a control~~ **Done (minimum/maximum dBFS in the inspector settings, 0.12.0; not draggable).** |
| Perceptually uniform / colour-blind-safe maps (magma, viridis, cividis, Roseus) + printable light/grey | FFmpeg, Roseus/Audacity, flac-verifier, SoX `-l`/`-m` | check | Verify FC's four schemes |
| Quantised "poster" colour mode | SoX `-q` | gap | Makes a lowpass "shelf" obvious |
| Linear / log / mel / ERB scale toggle | Audacity, RX, SV, openmeters | gap | Default to linear for authenticity checks **Update 25.12: partly done** (linear and log; no mel or ERB). |
| ~~FFT size / window presets ("time detail" vs "frequency detail")~~ | ~~Spek, Audacity, RX, SoX~~ | ~~gap~~ | ~~Presets with plain-English trade-offs rather than raw numbers~~ **Done (FFT size and window choice, 0.12.0; no named presets).** |
| Channel selector L / R / Mid / Side; combined vs separate | Spek, FFmpeg, openmeters (scope) | gap | Side-channel spectrogram ties into FC's stereo metrics **Update 25.12: partly done** (Mix, L and R; no Mid or Side). |
| Averaged spectrum side panel with snapshots (overlay up to N files) | RX, Audition (8 holds), SV | gap | Most readable cutoff view; also an easy A/B entry point **Update 25.12: partly done** (average spectrum beside the plot; no snapshots). |
| Waveform blend slider | RX, SV (opaque toggle) | gap | Shows FC's clip and click findings |
| ~~Playhead synced to FC's player~~ | ~~SV, SpectraView Studio, Spek iPad~~ | ~~gap~~ | ~~FC already has playback~~ **Done (0.12.0).** |
| ~~Overlays from FC findings (cutoff line, Nyquist line, clip/click/dropout ticks)~~ | ~~flac-verifier, SV Box layer~~ | ~~gap~~ | ~~Turns numbers into visible evidence~~ **Done (0.12.0, plus 16/20/22 kHz lines, PR #28; no Nyquist line).** |
| A/B: stacked, translucent overlay, or difference spectrogram | Lineup, SV, FakeFLac, Audition | gap | Listed as absent in FC **Update 25.12: partly done** (Compare window with measurements and an audio match check, PR #37; no spectrogram comparison). |
| Export: SVG, spectrogram CSV, PDF report with framed spectrograms; hide paths | SV, flac-verifier | partial (PNG, CSV/JSON) | In-app report view is planned **Update 25.12: partly done** (PDF report with spectrograms, PR #41; no SVG or spectrogram CSV). |
| Responsive on-demand rendering during scans; fast preview for long files | flac-verifier, RX, SV | n/a | Design consideration for the viewer |

### Gaps
- No primary source was opened for:
  - ocenaudio's spectrogram options;
  - Audacity 4's redesigned spectrogram (beyond the single release-note line);
  - SV's exact colour-map names and spectrogram parameter panel (its manual is on a blocked site);
  - WaveLab's and SpectraLayers' full display options.
- **DeltaWave** (difference/null views) was not verified, because the search budget ran out and deltaw.org was blocked. No verified tool with a built-in *difference spectrogram* of two independent files was found, apart from FakeFLac's difference *playback*.
- **Mid/Side spectrogram:** no evidence in the tools checked, which may reflect the limited sources.

---

## 3. What dedicated quality analysers show beyond the spectrogram, and how they lay it out

### Takeaway
Quality analysers pair the spectrogram with four kinds of extra display:
- **Bit usage:** MusicScope's bit monitor, the Bit Meter in the foobar2000 component, FFmpeg's `astats` bit depth.
- **Stereo and phase:** goniometer or vectorscope, correlation meters, phase meters, Sonic Lineup's stereo azimuth plot.
- **Level and loudness:** peak/RMS and loudness meters, RMS histograms, Audition's amplitude statistics.
- **Verdict and evidence:** flac-verifier's score, Forensic Inspector and markers.

FC already computes most of the underlying numbers: bit-depth grid analysis, correlation and phase, DR and loudness, clipping and DC offset. It lacks the *visual* counterparts. Exact screen layouts, especially MusicScope's, could not be verified.

### Cited Findings

**MusicScope**
- The bit monitor shows activity in each bit of the 24-bit word ("Identify whether all bits are evenly used"). It sits alongside spectrum, spectrogram and waterfall views. — [audioXpress MusicScope tag](https://audioxpress.com/index.php/tags/high-resolution-audio/MusicScope); [HighResAudio magazine](https://mag.highresaudio.com/content/intro) (search summary)
- In a HighResAudio demonstration, a 16/44.1 CD file showed a cutoff near 20 kHz in the spectrum and waterfall views, while a 96/24 file extended to about 40 kHz. This was a vendor page. — [HighResAudio magazine](https://mag.highresaudio.com/content/intro) (search summary)
- **FC: gap** for the visual. FC detects fake bit depth, including a hidden lower-depth grid, but shows no bit-usage graphic.

**foo_vis_spectrum_analyzer**
- Offers Spectrogram, Peak/RMS, Balance/Correlation, Oscilloscope, Goniometer and Bit Meter.
- "Multiple stacked or overlapping graphs", "Styling of all visual elements", and an "artwork background and colour extraction" option that themes visuals from album art. — [foo_vis_spectrum_analyzer README](https://github.com/stuerp/foo_vis_spectrum_analyzer)
- **FC:** correlation and balance are measured but not visualised (**gap**). Album-art-driven accent colours are a **design gap**.

**Adobe Audition**
- The Amplitude Statistics "General" tab gives dynamic range, clipped samples and DC offset; an "RMS Histogram" tab shows how often each amplitude level occurs.
- The Phase Meter runs from −1 (total cancellation) to +1 (identical content), with "Channel" and "Compare To" menus. — [Adobe Audition help](https://helpx.adobe.com/audition/using/analyzing-phase-frequency-amplitude.html) (search summary)
- **FC: covered** numerically (clipping, DC offset, DR, correlation, polarity); histogram visual **gap**.

**openmeters** — [openmeters README](https://github.com/httpsworldview/openmeters)
- Loudness meter: BS.1770-5 short-term, momentary and integrated, true peak, and K-weighted RMS.
- Stereometer: Lissajous or dot-cloud display, low/mid/high band views, phase-correlation meter.
- Oscilloscope with L/R/M/S traces; spectrum; waveform.
- Layout: drag visuals to rearrange them in the configuration, pop out windows and dock them back, a "bar mode", JSON themes, and double-click on the loudness meter to reset it.
- **FC: covered** numerically for LUFS, LRA, true peak and max momentary/short-term. A loudness-over-time graph and a stereometer are **gaps**.

**FFmpeg** — [FFmpeg filters doc](https://github.com/FFmpeg/FFmpeg/blob/master/doc/filters.texi)
- `astats` reports per channel and overall `Bit_depth`, `Crest_factor`, `DC_offset`, `Dynamic_range`, noise floor and entropy.
- `aphasemeter` gives the mean phase in [−1, 1] with a video meter.
- `ahistogram` renders a volume histogram.
- `showspectrum` can display `data=phase` or unwrapped phase (`uphase`), i.e. a phase spectrogram.
- **FC:** a phase spectrogram could visualise FC's "local and band phase" measurements (**gap**).

**Sonic Lineup**
- Per-file key histogram, pitch track and stereo azimuth plot, stacked for all loaded recordings. — [SV platform page](https://sonicvisualiser.org/platform) (search summary)

**flac-verifier** — [flac-verifier README](https://github.com/FraysKosher/flac-verifier); [flac-verifier releases](https://github.com/FraysKosher/flac-verifier/releases)
- Layout pairs a persistent library (filters, search, Ctrl+K full-library search, multi-select, "Mark reviewed") with a Forensic Inspector and the spectrogram panel. "Quick Drop" handles one-off checks.
- Stream integrity and origin analysis are shown as "two separate axes" (4.2.2).
- Sanitised "Diagnostic JSON export" (4.1.4).
- **FC:** no persistent library or cache (**gap**). Separating integrity (MD5, CRC, log) from origin (transcode, upscale) would match FC's existing split between MD5/EAC-log checks and authenticity detections (**design idea**).

**AudioAuditor**
- Combines a spectrogram viewer with fake-lossless, clipping and AI-generated-audio checks on Windows. — [AlternativeTo](https://alternativeto.net/software/spek) (search summary)

**iZotope Insight 2**
- Still sold at $199, but its meter set and layout could not be opened in this session. — [NI pricing](https://www.native-instruments.com/en/products/soundwide-partners/izotope/insight-2/pricing/) (search summary)

### Inferences

**Visual counterparts FC could add** (each maps to data FC already computes):
- bit-usage histogram or "bit lights" for the upscaling detection;
- goniometer plus correlation-over-time for fake stereo and polarity;
- loudness history (momentary and short-term LUFS over time) with an LRA band;
- amplitude/RMS histogram;
- Side-channel or phase spectrogram;
- timeline ticks for clicks, dropouts and clipping.

**Suggested layout:** verdict and summary first (as flac-verifier does), then a tabbed or stacked "evidence" area. Spectrogram plus averaged spectrum go on top; the stereo, bit and loudness panels go below, rearrangeable as in openmeters or foo_vis. This also fits the in-app report view the maintainer is planning.

### Gaps
- **MusicScope:** screen layout, price and last version could not be verified (xivero.com blocked; no review found by search). Its defunct status rests on one 2020 forum post.
- **Not checked:** iZotope Insight 2's meters and layout, RX's Waveform Statistics window (the manual page returned 403), WaveLab's bit meter and Expose 2. The search budget was exhausted.

---

## 4. Why Spek is so popular, and its known limitations and user requests

### Takeaway
Spek's appeal is minimalism:
- open (or pass on the command line) a file and see a full-file spectrogram straight away, decoded by FFmpeg, so almost any format works;
- a handful of single-key shortcuts to cycle channel, window, FFT size, palette and dB range;
- Ctrl-S to save an image;
- free (GPL) and available everywhere.

Its limitations are long-standing:
- no zoom or scroll (requested since 2012), no log scale (requested since 2012), no frequency-range control;
- no batch or CLI export, no read-outs or playback;
- stalled releases (January 2023) and poor macOS packaging (Intel-only, Gatekeeper failures).

Users are now also asking for quality metrics (DR14, a bitrate distribution graph) and DSD-friendly ranges, which shows they want "Spek plus analysis". That is FC's opportunity.

### Cited Findings

**What Spek is and does**
- The manual documents `spek [OPTION] [FILE]`, opening with Ctrl-O, saving an image with Ctrl-S, preferences in an INI file, and the keys c/s/f/w/p/l/u (channel, stream, window function, window size, palette, lower and upper dBFS). — [Spek MANUAL](https://github.com/alexkay/spek/blob/master/MANUAL.md)
- About 3.5k GitHub stars and 299 forks; it uses FFmpeg libraries to decode. — [Spek README](https://github.com/alexkay/spek)
- **Signs of popularity:** several forks and remakes (spek-X; spek-rs, created because Spek "seemed unmaintained" and was hard to install; "Spek-alternative"), plus an iPad app with the same name. — [spek-X README](https://github.com/MikeWang000000/spek-X); [spek-rs README](https://github.com/patryk-ku/spek-rs); [AlternativeTo](https://alternativeto.net/software/spek) (search summary)
- On Head-Fi, people suggest tools such as Spek for checking FLACs, while others say this "will still not give a definitive answer". — [Head-Fi thread](https://www.head-fi.org/threads/how-to-tell-between-a-real-flac-and-a-fake-flac.442888/page-3) (search summary)

**Long-standing feature gaps**
- #3 "Zooming and scrolling" (open since 31 Aug 2012).
- #11 "Use logarithmic scale for frequency" (open since 31 Aug 2012).
- #311 "Start/stop frequency range" (7 Jul 2024).
- Earlier zoom requests #60 and #65 were closed. — [Spek issues: zoom search](https://github.com/alexkay/spek/issues?q=is%3Aissue%20zoom)

**Requests that point at quality analysis** — [Spek issues](https://github.com/alexkay/spek/issues)
- #350 "[FR] Implement dynamic range (DR14) analysis" (30 Jun 2026).
- #331 "Add bitrate distribution graph" (25 Jun 2025).
- #319 "Extract Frequency data directly from mp3" (22 Dec 2024).
- #356 scale DSD/DSF view to 60 kHz (29 Nov 2026).
- #343 "Batch Processing for Multiple Audio Files" (17 Feb 2026) and #320 command-line batch (17 Jan 2025).
- #334 self-contained AppImage (22 Aug 2025).
- #349 negative padding cuts off the diagram (18 Jun 2026).
- #328 spectrum not updating on channel change (14 Mar 2025).

**macOS problems**
- #318 (Sequoia 15.0.1 install), #324 (Sequoia 15.2 malware check fails), #332 (Apple Silicon), #347 (support ending for Intel-based apps, i.e. the Rosetta phase-out). — [Spek issues](https://github.com/alexkay/spek/issues)
- Forks ship unsigned universal builds that need an `xattr` workaround. — [spek-X releases](https://github.com/MikeWang000000/spek-X/releases)

**Release cadence**
- Last upstream release 0.8.5 (9 Jan 2023), whose Windows and macOS binaries were labelled beta. — [Spek README](https://github.com/alexkay/spek); [Spek releases](https://github.com/alexkay/spek/releases)

### Inferences

**FC versus Spek:**
- **Already ahead:** FC covers several of Spek's top requests: batch generation, a CLI, DR, DSD support and many quality metrics. It runs natively as a Tauri app, though whether it is notarised should be checked.
- **Where FC lags:** Spek's instant, zero-configuration "open → see" experience. FC's viewer should keep that, e.g. double-click a row and see the spectrogram immediately, then add Spek's missing navigation (zoom, scroll, log scale, frequency range, read-outs).

**Ideas worth copying from Spek:**
- **Keyboard parameter cycling** (single keys for channel, palette, FFT size and dB range): cheap to implement and loved by power users.
- **The quick "save the current view as an image" action.**

**Where FC can win on macOS:** distribution. A signed, notarised universal build avoids the Gatekeeper and `xattr` pain that both Spek and its forks (and flac-verifier) carry.

### Gaps
- **Spek's own feature claims** (speed, multithreading, drag-and-drop, file associations) could not be verified, because spek.cc was blocked and no reachable copy of its website text was found. The drag-and-drop claim in particular is unverified.
- **Reddit (r/musichoarder, r/audiophile) and Hydrogenaudio** "Spek alternatives" threads were inaccessible; the search returned no Reddit threads. User sentiment beyond the issue tracker is thin.

---

## 5. Aids that help non-experts interpret spectrograms (reference lines, explanations, presets) and which tools offer them

### Takeaway
Public guides teach a simple rule: look for a hard horizontal "shelf" that stays constant across the track. The commonly quoted cutoffs are about 16 kHz for 128 kbps MP3, about 19 kHz for 192 kbps and about 20 kHz for 320 kbps. Two caveats matter:
- check the sample rate (Nyquist) first;
- 20 kHz is ambiguous, mastering filters can mimic a cutoff, and spectrograms are evidence, not proof.

Aids offered by tools:
- flac-verifier: verdict bands with percentages, a Forensic Inspector, "honest limitations", EN/ES guides, toggleable forensic markers and an "Upper" zoom;
- FakeFLac: compares against its own lossy re-encode and has a help section;
- Sonic Lineup: a first-run explainer;
- RX: piano-roll and note read-outs.

No tool checked was found to draw generic **reference lines at typical codec cutoffs**; this is an open opportunity for FC.

### Cited Findings

**Rules of thumb**
- MP3 128 kbps cuts at 16 kHz, 192 kbps at 19 kHz, 320 kbps at 20 kHz; a 500 kbps M4A reaches 22 kHz. — [Hydrogenaudio thread](https://hydrogenaudio.org/index.php/topic,111888.0.html) (search summary)
- A tool page says AAC 256 kbps cuts "near 19–20 kHz", "cleaner than MP3". This is a vendor or tool page. — [theaudiostuff Hi-Res audio checker](https://theaudiostuff.com/tools/hires-audio-checker.md) (search summary)

**How to read the image**
- Guides describe a transcode as a sharp gradient, a silent noise floor above the cutoff, and the same cutoff in every time slice. Check the sample rate first: a 32 kHz FLAC tops out at 16 kHz (Nyquist), so a 16 kHz ceiling there is normal. — [SoniqTools guide](https://soniqtools.pages.dev/blog/how-to-tell-if-flac-is-real); [losselot audio analysis](https://notactuallytreyanastasio.github.io/losselot/audio-analysis) (search summary; the exact attribution between these two pages is uncertain)
- One tool gives a middle "medium" verdict for cutoffs between 16 and 20 kHz instead of calling them fake, because a 320 kbps source is hard to tell apart from lossless by eye. — same sources (search summary)

**Caveats**
- A cutoff can be faked (an MP3-like spectrogram can be made to look "full"), and spectrograms do not give a definitive answer. — [Head-Fi thread](https://www.head-fi.org/threads/how-to-tell-between-a-real-flac-and-a-fake-flac.442888/page-3) (search summary)
- "It is not at all unusual for professional recordings to roll off around 20 kHz." — [Audacity forum: checking for fake FLAC files](https://forum.audacityteam.org/t/checking-for-fake-flac-files/60010) (search summary)
- Mp3tag community thread: "Can spectrogram lie about audio quality?" — [Mp3tag community](https://community.mp3tag.de/t/17591/1) (search result title)
- Streaming services low-pass their lossy transcodes: SoundCloud's engineering blog explains "why SoundCloud low-passes its AAC transcodings". — [SoundCloud developers blog](https://developers.soundcloud.com/blog//less-is-more-why-soundcloud-low-passes-its-aac-transcodings) (title and URL only)

**Tools with interpretation aids**

flac-verifier — [flac-verifier README](https://github.com/FraysKosher/flac-verifier)
- Verdict bands: GENUINE LOSSLESS (≥80%), PROBABLY LOSSLESS (60–79%), SUSPICIOUS (40–59%), PROBABLE UPSCALE (<40%), and "indeterminate" for unreadable, corrupt or silent files.
- A "Forensic Inspector" with evidence and explanations, and an "Honest limitations" section.
- Guides in English and Spanish on how to tell if a FLAC is fake.
- Toggleable forensic markers and an "Upper" zoom preset.

FakeFLac checker — [FakeFLac README](https://github.com/Haki-22/FakeFLac-Lossless-audio-checker)
- States plainly: "There is no absolute way to do this without the original audio file."
- Compares the file's spectrogram with a lossy re-encode at a chosen bitrate. If the cutoffs match, that suggests a fake.
- Shows a "most used highest frequency" number and includes a help section.

Sonic Lineup
- Added a "first-run explainer dialog" (1.0) and a "ghost reference trace" for comparing with the reference. — [Sonic Lineup CHANGELOG](https://github.com/sonic-visualiser/sonic-lineup/blob/default/CHANGELOG)

iZotope
- Piano Roll overlay on the frequency ruler, and peak read-outs with the nearest musical note. — [RX 9 manual](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html); [RX 9 Spectrum Analyzer](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrum-analyzer/index.html)
- A beginner article, "Spectrograms explained: what they show and how to use them". — [iZotope Learn](https://www.izotope.com/en/learn/understanding-spectrograms) (search result title)
- The RX manual explains window choice in terms of leakage: "weak" windows such as Rectangular blur the spectrogram vertically. — [RX manual](https://s3.amazonaws.com/izotopedownloads/docs/rx8/en/spectrogram-waveform-display/index.html) (search summary)

SoX
- Its documentation explains settings in plain trade-offs (Hamming = sharper frequency, Dolph = more dynamic range; `-q` "poster" bands make level bands easier to see) and offers a print preset (`-m -l`). — [SoX man page](https://github.com/chirlu/sox/blob/master/sox.1)

**Explicit codec-cutoff reference lines (16/19/20 kHz)**
- None found in Spek's manual, the RX 9 display manual, the SV changelog or the READMEs of flac-verifier, openmeters, spek-X and spek-rs. flac-verifier draws *finding-driven* markers, not generic reference lines. — [Spek MANUAL](https://github.com/alexkay/spek/blob/master/MANUAL.md); [RX 9 manual](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html); [flac-verifier releases](https://github.com/FraysKosher/flac-verifier/releases)

### Inferences

**Concrete aids for FC's viewer** (status: all **gaps** except where noted):
1. **Toggleable dashed reference lines** at about 16, 19, 20 kHz, plus Nyquist for the file's sample rate, and 22.05 / 24 kHz on hi-res files. Label them "typical MP3 128 / 192 / 320 lowpass", with a tooltip saying they are typical, not proof. **Update 25.12: mostly done** (16, 20 and 22 kHz with a Lines switch, 21.12, PR #28; 19 kHz left out on purpose, no Nyquist line).
2. ~~**FC's measured cutoff drawn as a solid line**, labelled "informational", so the existing number becomes visible.~~ **Done (0.12.0).**
3. **A short "How to read this" side sheet:** a shelf constant over time is suspicious; check Nyquist; a cutoff near 20 kHz can be mastering. Pair it with small reference thumbnails (genuine CD, MP3 320, MP3 128, upsampled hi-res).
4. **Wording that separates evidence from verdict.** FC's transcode detection uses the Derrien quantisation-lattice test, *not* the cutoff, so the viewer should say "cutoff is a hint; the Transcoding column is the detector" and note FC's limits: no bitrate estimate, no Vorbis/Opus/WMA, only 32/44.1/48 kHz. This mirrors flac-verifier's "honest limitations".
5. **View presets:** "Transcode check" (linear scale, 12 kHz up to Nyquist, quantised colour), "Hi-res check" (above 20 kHz), "DSD noise-shaping" (to 100 kHz), and "Music detail" (log or mel).
6. **A/B made easy:** "compare with a re-encode" (encode to MP3 320 / Opus on the fly with FC's converter and show the two spectrograms stacked or as a difference). This is the FakeFLac idea, done with FC's own conversion engine.
7. **Localisation:** flac-verifier has EN/ES; FC is English-only. A Polish interface or help sheets would serve the requesting user (**gap**).

### Gaps
- Could not open the classic transcode-spotting guides, such as the RED/OPS-derived spectral guide on interviewfor.red, whatsmybitrate.org or the losselot guide, because the hosts were blocked. The cutoff table above comes from search summaries; exact values vary by encoder and settings (e.g. LAME versions and lowpass options) and were not verified against encoder documentation.
- Could not confirm whether Fakin' The Funk, whatsmybitrate or any App Store app draws codec reference lines. "None found" reflects only the sources checked.
