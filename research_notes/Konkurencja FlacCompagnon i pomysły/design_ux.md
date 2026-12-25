# Visual design and UX patterns for FlacCompagnon (design_ux)

Research notes for the report "Konkurencja FlacCompagnon i pomysły", December 2026. Scope: how results look and read, not detection algorithms.

**Method and limits.** Evidence comes from web-search result summaries. Direct page fetches were blocked in this session (`www.fakinthefunk.net` and `bedroomproducersblog.com` did not resolve), and the web-search budget shared by all research agents ran out before the planned searches on Tauri window effects, Quick Look and Finder integration, "native-feeling" Tauri/Electron apps, the HIG menu-bar and keyboard pages, WCAG/ARIA texts, the Okabe–Ito palette and localisation platforms. Those topics are listed under Gaps with unverified pointers. No screenshots were viewed directly; visual judgements come from reviews and documentation. FlacCompagnon's own repository was inspected locally (its own files only) to label ideas and to compute contrast and colour-blindness metrics. No other project's source code was opened or used; one search result surfaced Sonic Visualiser source files and those were deliberately ignored.

**Labels used in the idea lists.** Status: **EXISTS** (in v0.11.0), **PARTIAL**, **PLANNED** (the maintainer announced it for the next release: in-app spectrogram viewer, in-app report view, some layout changes), **GAP**. Fit with the maintainer's design choices: **compatible** (works inside the fixed dark theme and Phémios tokens), **needs-Phémios** (needs a token or component change in the maintainer's own design system), **conflicts** (contradicts a stated choice), **after-layout-release** (the maintainer asked to wait with larger UI changes until the two announced releases, see [notes/04-workflow.md](../../04-workflow.md) and [notes/05-pomysly.md](../../05-pomysly.md)).

## 1. How do comparable audio tools present results and look? What works visually and what feels dated?

### Takeaway
The field splits into three groups. Single-purpose analysers (Spek, Fakin' The Funk, MusicScope, Sonic Visualiser) look utilitarian and dated but each has one clear artefact: a spectrogram, a "declared vs detected" column, or a report file. Pro metering tools (iZotope Insight and RX, Youlean, Logic Pro) feel polished because of task-based layouts, a legend on every colour scale and exportable graphs. Mac library apps (Mp3tag for Mac, Doppler, Swinsian, Roon) are judged on native conventions and on clutter. FlacCompagnon could combine the clarity of the first group, the legends and exports of the second and the native conventions of the third.

### Cited Findings
**Fakin' The Funk (FtF)**
- Softpedia's screenshot descriptions show a track list that compares each file's true and declared quality, plus a frequency-spectrum preview for each track — [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml)
- A 2018 review describes scanning for discrepancies between encoded and actual bitrate, spectrographs, automatic renaming, playing flagged files, saving the spectrum graph and exporting a text list of fakes — [DJ Tech Tools](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility)
- When the app finds a mismatch it shows the actual bitrate and the user decides whether to rename, move or delete. The free version identifies up to 100 fake files, and tracks should be at least 10 s long — [Digital DJ Tips, 2017](https://www.digitaldjtips.com/2017/02/exclusive-fakin-the-funk-app-weeds-out-crap-music-files/)
- A post from the developer's side says the app looks mainly for frequency cutoffs and does not claim a 100% accurate bitrate. A forum reply calls the descriptions and screenshots "more misleading than helping" — [Hydrogenaudio](https://hydrogenaudio.org/index.php/topic,113798.0.html)
- In 2022 FtF returned to the Mac after an incompatibility that dated from macOS Catalina — [Digital DJ Tips, 2022](https://www.digitaldjtips.com/2022/06/fakin-the-funk-returns-for-mac/)

**Spek**
- Written in C++ with FFmpeg for decoding and wxWidgets for the GUI. Version 0.8.5 (2023-01-09) lists "Add 2 more palettes and change the default" — [Spek README](https://cdn.jsdelivr.net/gh/alexkay/spek@master/README.md), [GitHub](https://github.com/alexkay/spek). The openSUSE changelog puts the palette change under 0.8.4 instead — [openSUSE spek.changes](https://build.opensuse.org/projects/openSUSE/packages/spek/files/spek.changes?expand=0)
- An iPad app called "Spek Spectrogram analyzer" ("Designed for iPad", not verified for macOS) is on the App Store. Whether it comes from the original author is not confirmed — [App Store](https://apps.apple.com/us/app/spek-spectrogram-analyzer/id6778501151)

**MusicScope (XiVero)**
- Marketed as an "Audio-Microscope": true peak, 400 ms RMS, integrated and short-term loudness, LRA, a high-resolution spectrum (up to 0.67 Hz/bin), cepstrum, jitter and THD tools. It analyses folders recursively and saves reports next to the audio files, and exports text and graphical reports, including aggregated playlist reports. The bit-depth analyser works only for 24-bit files, and the changelog entries found date from 2016 — [mono&stereo](https://www.monoandstereo.com/?p=20024), [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/MusicScope.shtml), [Softpedia changelog](https://www.softpedia.com/progChangelog/MusicScope-Changelog-251035.html), [Audiophile Style forum](https://audiophilestyle.com/forums/topic/22194-musicscope-oscilloscope-amp-reporting-tool/page/2/)

**iZotope Insight 2 and RX**
- Insight 2 bundles seven meter modules (loudness, levels, sound field, history, intelligibility, spectrum, spectrogram). Buttons at the top show or hide meters, layout presets switch the GUI for a task, and the window can shrink to the size of the smallest meter. Loudness targets include EBU R128, ATSC A/85 and OP-59 — [iZotope Insight 2 features](https://izotope.com/en/products/insight/features.html), [Plugin Boutique](https://www.pluginboutique.com/product/2-Effects/25-Spectral-Analysis/4688-Insight-2)
- RX shows a colour-map ruler next to the spectrogram that maps colour to amplitude across the display's dynamic range. It offers several colour schemes, and its manual says there is no single correct choice because different maps reveal different noise. Spectrogram settings can be saved as presets, and floating windows have an opacity setting so they do not hide the spectrogram — [RX 9 docs](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html), [RX 6 docs](https://downloads.izotope.com/docs/rx6/07-spectrogram-waveform-display/index.html), [RX 7 preferences](https://s3.amazonaws.com/izotopedownloads/docs/rx700/en/preferences/index.html)

**Sonic Visualiser**
- Each layer's display properties sit in a tabbed box to the right of the pane, one tab per layer — [Sonic Visualiser 4.1 manual](https://sonicvisualiser.org/doc/reference/4.1/en)

**Youlean Loudness Meter 2**
- The Pro version exports loudness and dynamics graphs to PDF, PNG or SVG with a resolution selector. A review says it "offers plenty of information but the design remains clean" — [KVR product page](https://www.kvraudio.com/product/youlean-loudness-meter-by-youlean), [KVR v2.4.0 news](https://www.kvraudio.com/news/youlean-updates-youlean-loudness-meter-2-to-v2-4-0-48368), [Bedroom Producers Blog review, 2020](https://bedroomproducersblog.com/2020/04/30/youlean-loudness-meter-2-review/)

**foobar2000 v2**
- Dark mode for Windows 10 and 11 only arrived with v2.0 in 2023, and third-party components had to be updated to support it. Release notes up to 2.25 still list dark-mode fixes for edit boxes and checkboxes — [Neowin](https://www.neowin.net/software/foobar2000-v20/), [Gigazine](https://gigazine.net/gsc_news/en/20230428-foobar2000-2-major-update), [foobar2000 2.25 release notes](https://www.foobar2000.org/releasenotes-2.25)

**Mp3tag for Mac**
- An App Store reviewer praises it as "a native Mac app that looks and works like the standard conventions of macOS applications". Its layout is close to the Windows version, and the main complaint is missing file operations — [Mac App Store](https://apps.apple.com/us/app/mp3tag/id1532597159?mt=12), [9to5Mac](https://9to5mac.com/?p=698034)

**Doppler (Brushed Type)**
- Coverage describes it as a native Mac app rather than a Catalyst port, with a clean, simple UI focused on albums and artists ("rather basic, but sleek") — [iDownloadBlog](https://www.idownloadblog.com/2021/07/29/doppler-for-mac-music-player/), [MacStories](https://www.macstories.net/reviews/doppler-for-mac-offers-an-excellent-album-and-artist-focused-listening-experience-for-your-owned-music-collection/), [9to5Mac](https://9to5mac.com/2022/09/01/doppler-hifi-music-player-mac-import-library/), [Softpedia Mac](https://mac.softpedia.com/get/Audio/Doppler-Music-Player.shtml), [App Store](https://apps.apple.com/app/id1468459747)

**Swinsian**
- Reviews describe an iTunes-like layout with customisable columns and a browser. An old TechRadar test (v1.7.1) gave it 2/5 for ease of use, and a weakly sourced comparison says it has no dark mode or themes — [Swinsian](https://swinsian.com), [TechRadar](https://techradar.com/news/software/applications/6-itunes-alternatives-reviewed-and-rated-1153827), [AnyMP4](https://www.anymp4.com/player/swinsian-review.html)

**Roon**
- Users ask to hide album reviews and ratings to free space and call the album browser "confused and disjointed". Reception of the Roon 1.8 redesign was mixed ("clean and modern" vs "like a chalk board"), and users reported the Focus filter as slow — [Roon community](https://community.roonlabs.com/t/what-about-the-ui/323761), [StereoNET review](https://www.stereonet.com/reviews/roon-1.8-music-management-software-review), [Roon community](https://community.roonlabs.com/t/whats-with-the-user-interface/85092/14)
- Roon's DR values differ from the DR Database because the two use different methods (R128-based vs peak-to-loudness ratio) — [Roon community](https://community.roonlabs.com/t/norah-jones-the-fall-dynamic-range-values/50056)

**Apple Logic Pro metering**
- The Loudness Meter shows M, S and I fields (momentary, short-term, integrated), each drawn as a green bar (iPad guide). An older Mac guide shows LU-I, LU-S and LU Range with Start/Pause and Reset — [Logic Pro for iPad guide](https://support.apple.com/guide/logicpro-ipad/lpipc61595a1/ipados), [Logic Pro 10.4.5 guide](https://help.apple.com/logicpro/mac/10.4.5/en.lproj/lgcef24f4246.html), [Logic Pro level and loudness meters](https://support.apple.com/guide/logicpro/level-and-loudness-meters-lgcef24f3f21/10.7/mac)

**dBpoweramp and AccurateRip**
- Logs show one line per track, such as "AccurateRip: Accurate (confidence 3)" or "Inaccurate (confidence 1) … Secure". AccurateRip can only verify a disc that someone else has already submitted, so a correct rip can still show as unverified — [dBpoweramp forum](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/24616-is-this-ripped-accurately), [dBpoweramp forum](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/29144-why-are-there-different-accuraterip-verified-confidence-results-in-information), [Hydrogenaudio](https://hydrogenaud.io/index.php/topic,53150.0.html)

**Plexamp and newer entrants**
- A Plexamp user asks for a spectrogram visualiser and says they only use the plain "Spectrum" preset — [Plex forum](https://forums.plex.tv/t/spectrogram-visualizer-for-plexamp/941387.md)
- Bedroom Producers Blog covered a tool called "AudioAuditor" on 2026-07-28. Its content could not be retrieved — [Bedroom Producers Blog](https://bedroomproducersblog.com/2026/07/28/audioauditor/)

**FlacCompagnon today (local inspection of its own repository)**
- Fixed dark theme with "no OS-dependent or manual theme switch". Each status colour (`--ok`, `--bad`, `--warn`, `--mid` and the per-detection `--clean`, `--upscaled`, `--upsampled`, `--transcoded`) means one thing across the app — [AGENTS.md](../../../AGENTS.md#L83)
- Spectrogram PNGs already have a kHz axis and a "dBFS / bin" legend, on by default — [spectrogram/src/render/axes.rs](../../../spectrogram/src/render/axes.rs), [spectrogram/src/render/mod.rs](../../../spectrogram/src/render/mod.rs)
- The Spectrograms menu offers eight palettes (Green, Blue, Amber, Violet, Blue/Amber, Violet/Amber, Blue/Violet/Amber, legacy FFmpeg) and two sizes (1200 × 627, 1800 × 940) — [src-tauri/src/menu/spectrogram.rs](../../../src-tauri/src/menu/spectrogram.rs)
- The README already explains DR in plain language: peak against the RMS of the loudest 20% of blocks, "independent of losslessness" — [README.md](../../../README.md)

### Inferences
- **Dated:** Spek's last release was in January 2023, it uses wxWidgets, and its palette changes are its only recent visual news. MusicScope's public changelog stops around 2016. foobar2000 needed until 2023 and later releases to get dark mode right. FtF's own forum thread shows that a confident, single-number presentation draws criticism. These tools lead on function, not design.
- **Works well:** an always-visible legend (RX ruler), task-specific layouts (Insight presets), exports that look good outside the app (Youlean PDF/PNG/SVG, MusicScope reports next to files), plain native conventions (Mp3tag for Mac, Doppler), and letting users hide secondary information (Roon complaints).

Ideas from this question:
1. ~~**Master–detail layout: "declared vs measured" row plus a docked preview of the selected file** (FtF list with spectrum preview; RX/Insight panes). Status: PARTIAL (PNG spectrograms; in-app viewer PLANNED). Fit: compatible, after-layout-release. Suggest that the planned viewer docks next to the table instead of opening as a separate window.~~ **Done (in-app inspector docked above the table since 0.12.0).**
2. **Honest wording guide.** FtF is criticised for implying precise bitrates. FlacCompagnon does not estimate source bitrate and only detects MP3/AAC lattices at 32/44.1/48 kHz, so labels should say "consistent with an MP3 source" or "AAC lattice found" and show "not tested" where a detector does not apply. Status: PARTIAL (tooltips). Fit: compatible. **Update 25.12: partly done** (“Checks without results” with the reason, “Not tested” for Est. bitrate).
3. ~~**Readable per-album report file** (MusicScope reports beside the files; Youlean PDF/PNG). Status: GAP (CSV/JSON only; in-app report PLANNED). Fit: a dark, Phémios-styled export is compatible. A light "paper" print style would be a second palette and therefore a maintainer decision.~~ **Done (PDF report, 22.12, PR #41).**
4. **Legend on every colour scale.** EXISTS for spectrogram PNGs. Keep it in the planned in-app viewer and add a legend for the tag colours (see Q2 and Q7).
5. **Method label next to each metric** (Roon vs DR Database shows that the same name can mean different numbers). Status: EXISTS in the README for DR, GAP in the UI. Idea: an "i" popover per metric naming the method or standard (e.g. ITU-R BS.1770 / EBU R128 for LUFS). **Update 25.12: partly done** (Help explains every column and the harder measurements, `4018c39`; no popover on the metric).
6. **A single fixed theme is a strength.** foobar2000 shows how long dual-theme support takes. FlacCompagnon already sets `color-scheme: dark` in the vendored Phémios tokens ([vendor/phemios-ui/tokens.css](../../../vendor/phemios-ui/tokens.css)). Status: EXISTS. Fit: compatible.

### Gaps
- XLD, Audirvana, Apple Music (Lossless and Hi-Res badges) and Plexamp's UI were not researched because the search budget ran out. Fakin' The Funk's official site could not be fetched, so its current (2026) feature list and UI are unconfirmed.
- No screenshots were inspected directly. "Dated" vs "modern" judgements rely on reviews.
- What "AudioAuditor" (2026) is and how it presents results is unknown. Worth handing to the competitor researcher.
- Sonic Visualiser's colour-map names appeared only in source-code results, which were not used, so they are not listed here.

## 2. How should authenticity verdicts be presented to non-experts without hiding nuance?

### Takeaway
Good verdict UIs use a few named tiers (DriveDx: OK/Warning/Failing/Failed; Lighthouse: Poor/Needs improvement/Good). They show each tier with colour plus shape or icon plus text (Carbon, PatternFly, Lighthouse). They give evidence counts rather than a precise-looking score (VirusTotal "N of M"; AccurateRip "confidence N"), use a pass/fail gate that lists the failing conditions (SonarQube), and reveal the "why" on demand (NN/g progressive disclosure; Google PAIR on calibrating trust). Category tiles that filter the list (1Password Watchtower) fit a scan or library summary well.

### Cited Findings
- Lighthouse bands: 0–49 red triangle "Poor", 50–89 orange square "Needs Improvement", 90–100 green circle "Good". The performance score is a weighted average of metrics, and a perfect 100 is described as extremely hard and not expected — [Chrome for Developers](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring), [HubSpot](https://blog.hubspot.com/website/google-lighthouse)
- Carbon's status indicators combine an icon, a shape, a meaningful colour and a descriptive label, in icon, shape, badge and differential variants. A Carbon preview build says at least three of these elements are needed for WCAG compliance (to verify on the live page), and the suggested status names are only guidance — [Carbon status indicator pattern](https://carbondesignsystem.com/patterns/status-indicator-pattern)
- PatternFly: status and severity are communicated best through a combination of text, colour and an icon — [PatternFly](https://patternfly.org/patterns/status-and-severity)
- DriveDx has four tiers (OK, Warning, Failing, Failed). "Warning" appears as "Advanced S.M.A.R.T. Status: OK" with "N issue(s) found". Notifications escalate tier by tier, and a review notes occasional false positives — [DriveDx help](https://binaryfruit.com/drivedx/help), [Macworld review](https://www.macworld.com/article/3391395/drivedx-review.html)
- VirusTotal reports how many vendors flagged a file out of those that scanned it (e.g. 10/68), and the total varies per file. Its community score is signed (red negative = malicious, green positive = harmless), and a larger absolute value means more trust — [VirusTotal docs](https://docs.virustotal.com/docs/results-reports), [TechTarget](https://techtarget.com/searchsecurity/news/252453929/New-VirusTotal-hash-causes-drop-in-antivirus-detection-rates). Engines once flagged a harmless "Hello World" program, which shows why raw counts need context — [CSO](https://www.csoonline.com/article/3216765/heres-why-the-scanners-on-virustotal-flagged-hello-world-as-harmful.html)
- AccurateRip in dBpoweramp reports "Accurate (confidence N)", where N reflects matching submissions. A confidence-1 "Accurate" counts as externally verified, and "Inaccurate" on a secure rip means AccurateRip cannot verify it — [dBpoweramp forum](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/24616-is-this-ripped-accurately)
- SonarQube shows Passed or Failed on the project overview. Clicking opens a summary of the conditions, and a single unmet condition fails the gate — [SonarQube Server 2026.6](https://docs.sonarsource.com/sonarqube-server/2026.6/quality-standards-administration/managing-quality-gates/introduction-to-quality-gates), [SonarQube Cloud](https://docs.sonarsource.com/sonarqube-cloud/improving/quality-gates), [SonarQube 10.6](https://docs.sonarsource.com/sonarqube-server/10.6/user-guide/quality-gates)
- Google's People + AI Guidebook: users should calibrate their trust and avoid both "algorithm aversion" and over-trust. Whether, when and how to show confidence affects decisions — [PAIR, Explainability + Trust](https://pair.withgoogle.com/chapter/explainability-trust/). A comparison of industry guidelines lists PAIR's confidence options: categorical, numeric and N-best alternatives — [Wright et al., arXiv 2010.11761](https://arxiv.org/pdf/2010.11761)
- 1Password Watchtower shows a score and category tiles (weak, reused, vulnerable passwords, compromised websites, expiring items, inactive 2FA and passkeys), each linking to its items. The checks run locally on the device — [1Password support](https://support.1password.com/watchtower/), [Northwestern KB](https://services.northwestern.edu/TDClient/30/Portal/KB/Article/2907/1Password-Use-Watchtower-in-1Password), [1Password blog](https://1password.com/blog/improve-watchtower-score-1password), [Watchtower privacy](https://support.1password.com/watchtower-privacy/)
- NN/g: progressive disclosure moves advanced or rarely used features to a secondary screen and improves learnability, efficiency and error rate — [NN/g](https://nngroup.com/articles/progressive-disclosure/)
- FlacCompagnon today: status tokens map onto Phémios `--success` (#8ccead), `--warning` (#e3c074), `--caution` (#e5a06b) and `--error` (#d47777), so clean = green, upscaled = yellow, upsampled = orange, transcoded = red — [src/theme.css](../../../src/theme.css), [vendor/phemios-ui/tokens.css](../../../vendor/phemios-ui/tokens.css). A "simpler results view (one verdict, details on expand)" is already item 9 on the user's own idea list — [notes/05-pomysly.md](../../05-pomysly.md)

### Inferences
1. **Overall verdict per file, above the detection tags.** For example "Looks genuine", "Check", "Likely not genuine", "Couldn't analyse", plus "Not tested" where a detector does not apply (transcoding above 48 kHz, Vorbis/Opus/WMA sources). These map onto the existing `--ok`/`--warn`/`--bad`/`--mid` tokens, which is what AGENTS.md asks for. Status: PARTIAL (per-detection tags exist, no roll-up). Fit: compatible, after-layout-release. **Update 25.12: partly done** (“Clean” and “To review” filters; the author removed the Verdict column).
2. **Colour plus shape plus text for every tier** (Lighthouse shapes, Carbon, PatternFly). This is required for colour-blind users (see Q7). Status: PARTIAL (tags have text and colour). Fit: compatible. Icons may need adding to Phémios. **Update 25.12: partly done** (icons in the inspector, not in the table).
3. ~~**"OK · N notes"** (DriveDx): informational findings such as spectral cutoff, DC offset, polarity or balance should not turn a genuine file amber. Show them as a count of notes next to a green verdict. Status: GAP. Fit: compatible.~~ **Done (findings and notes are separate, extra ones shown as “+N”).**
4. **Evidence strength in words or counts, not percentages** (PAIR categorical, VirusTotal and AccurateRip counts), e.g. "MP3 lattice found in 3 of 3 analysed segments". Avoid a single 0–100 "authenticity score": Lighthouse itself says 100 is not expected, and FtF was criticised for false precision. Status: unknown whether the detectors expose graded evidence (ask the maintainer). Fit: compatible.
5. **Three-level "Why?" panel:** a plain-language sentence, then the evidence picture (spectrogram crop with the cutoff line, bit-usage histogram, lattice statistic), then raw numbers, method and reference (e.g. Derrien, JAES 2019). Status: PARTIAL (hover tooltips); in-app report PLANNED. Fit: compatible, after-layout-release. **Update 25.12: partly done** (inspector: findings, spectrogram with the cutoff line, “Full analysis results”; no bit-usage histogram).
6. **Album "gate"** (SonarQube): an album passes when every track meets the chosen conditions, and the failing conditions are listed. Presets per persona: an archivist requires FLAC MD5 and EAC-log CRC matches, a DJ cares mainly about transcoding and clipping. EAC log results could read "12/12 tracks match the rip log", like AccurateRip's per-track lines. Status: GAP (log comparison EXISTS, roll-up does not). Fit: compatible.
7. **Scan or library dashboard tiles** (Watchtower), e.g. "Possibly transcoded 3", "Upscaled 5", "MD5 mismatch 1", "Clipping 12", "Matches rip log 48/48". Each tile filters the table. A "92% verified" headline only works if its denominator is explicit (e.g. "of 840 files tested"). Status: GAP. A per-session version is possible now; a library-wide one needs the missing results cache. Fit: compatible, and it matches the offline, no-telemetry stance because Watchtower also checks locally. **Update 25.12: partly done** (live analysis screen and result filters per session; nothing library-wide).

### Gaps
- The full text of PAIR's "Displaying confidence" section and Carbon's live WCAG wording were not retrieved.
- No examples from health or antivirus apps (Apple Health, Malwarebytes, CleanMyMac) were collected (search budget).
- Unknown whether FlacCompagnon's detectors produce a confidence value that could be shown. This is a question for the maintainer.

## 3. Data-dense table UX: density, grouping, sticky columns, mini-visualisations, persona presets, filter chips, saved views

### Takeaway
Design for NN/g's four table tasks: find, compare, view or edit one row, act on many. Offer two or three row densities (Carbon's 24–64 px scale), group by album as an outline with roll-up rows (macOS outline view), keep the identity and verdict columns sticky, embed word-sized graphics (Tufte), and put filter chips under the search box. Saved views separate filters from display options (Linear). FlacCompagnon already has a sticky header, tabular numerals and configurable columns. Its gaps are grouping, density, presets, chips, saved views and zebra striping.

### Cited Findings
- NN/g's four core table tasks: find records that match criteria, compare data, view, edit or add one row, and act on one or many records. Adjacent values are easier to compare in a table than in cards — [NN/g, Data Tables](https://nngroup.com/articles/data-tables)
- Carbon v11 row heights: xs 24 px, sm 32 px, md 40 px, lg 48 px, xl 64 px. xs is for very dense layouts, xl for rows with several lines, and pagination height should match row height. Carbon v10 used compact (24), short (32) and default (48) — [Carbon data table style](https://carbondesignsystem.com/components/data-table/style), [Carbon preview](https://preview.carbondesignsystem.com/building-blocks/core/components/data-table), [Carbon v10](https://v10.carbondesignsystem.com/components/data-table/style)
- Apple HIG: macOS has a bordered table style with alternating row backgrounds that makes large tables easier to scan, and apps such as Mail put a table inside a split view — [HIG, Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables). Use a table rather than an outline view for data that is not hierarchical (and so an outline view for data that is) — [HIG, Outline views](https://developer.apple.com/design/human-interface-guidelines/outline-views)
- Pencil & Paper: a table should be designed together with the "table view" around it, with text left-aligned and numbers right-aligned — [Pencil & Paper](https://www.pencilandpaper.io/articles/ux-pattern-analysis-enterprise-data-tables)
- Put a column's title (and unit) in the header instead of repeating it in every cell. Full grid lines add noise, and resizable columns reveal truncated data — [UX Collective Bootcamp](https://bootcamp.uxdesign.cc/data-table-design-patterns-4e38188a0981), [LogRocket](https://blog.logrocket.com/ux-design/data-table-design-best-practices/)
- Linear: custom views are saved, shareable filtered views, and a favourite view can be the default landing page. Display options (what is shown) are kept apart from filters (what is included). Grouping options include status, project, priority and assignee — [Linear custom views](https://linear.app/docs/custom-views), [Linear display options](https://linear.app/docs/display-options), [Linear filters](https://linear.app/docs/filters), [Linear changelog 2021](https://linear.app/changelog/2021-02-12-issue-grouping)
- Material: filter chips are tags that filter content and replace toggles or checkboxes. They should not offer a single option, may wrap or scroll, and can sit under a search field — [Material 2 chips](https://m2.material.io/components/chips), [Android Compose chips](https://developer.android.com/develop/ui/compose/components/chip). eBay's design system instead says not to wrap chips — [eBay Playbook](https://playbook.ebay.com/design-system/components/filter-chip)
- Tufte defines a sparkline as "a small intense, simple, word-sized graphic with typographic resolution" that fits anywhere a word or number fits, tables included — [Edward Tufte](https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/). Research on "word-scale" visualisations relaxes the strict size limit — [Goffin et al., IEEE TVCG 2014](https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/2291_20tvcg12-goffin-2346435.pdf)
- Example of a user density setting: Compact, Comfort and Condensed grid modes — [Alloy Navigator help](https://docs.alloysoftware.com/alloynavigator/help/webportal/content/common-functions/customizing-grids/customize-grid-density.htm)
- FlacCompagnon today: the header row is sticky (`thead th { position: sticky }`), numerals in result cells are tabular, and there is no zebra striping — [src/components/ResultsTable.css](../../../src/components/ResultsTable.css), [src/components/ResultCells.css](../../../src/components/ResultCells.css). Manual drag order is what CSV/JSON/M3U exports use, a behaviour to preserve — [AGENTS.md](../../../AGENTS.md)

### Inferences
1. **Density switch** (Compact ≈ 24–28 px, Regular ≈ 32 px, Comfortable ≈ 40 px, after Carbon). Status: GAP. Fit: compatible; needs a spacing token in theme.css.
2. **Group by album or folder** as an outline with a roll-up row ("12 tracks · 11 genuine · 1 check · DR 9–12 · −9.8 LUFS"). Status: GAP. Fit: compatible, after-layout-release. Constraint: grouping must not silently change the manual order that exports use. Either exports follow the visible grouping explicitly, or grouping is view-only (maintainer decision).
3. **Sticky left columns** (file or title plus the verdict) while scrolling horizontally through many optional columns. Status: GAP (only the header is sticky). Fit: compatible.
4. **Word-sized graphics in cells** (all compatible, and they should use neutral colours unless they show a verdict, so status colours keep one meaning):
   - a cutoff bar: measured cutoff as a share of Nyquist, with the 20 kHz mark
   - an "effective bits" bar: e.g. 16 of 24 bits used, for upscaling
   - a loudness bullet: integrated LUFS with the LRA range
   - a true-peak or clipping pip
   - an L/R correlation dot
   - a DR micro-bar

   Status: GAP (cells show tags and numbers).
5. **Column presets per persona** (Insight 2 has layout presets per task, Q1):
   - "Quick check": file, verdict, format, bit depth, sample rate
   - "Audiophile": adds upscaling and upsampling, DR, LUFS, true peak, Hi-Res/DSD badge
   - "Archivist / ripper": adds FLAC MD5, file CRC32, EAC-log match
   - "DJ": adds transcoding, LUFS, true peak, clipping
   - "Mastering / loudness": adds LRA, max momentary and short-term, DC offset, phase

   Status: PARTIAL (show, hide and reorder columns EXISTS). Fit: compatible.
6. ~~**Filter chips under the search field**: Needs attention, Upscaled, Upsampled, Transcoded, MD5 mismatch, Log mismatch, Clipping, Hi-Res, DSD. Status: GAP (text search EXISTS). Fit: compatible.~~ **Done (result filters, 22.12, `d590a3d`; log mismatch, clipping and Hi-Res/DSD filters are not included).**
7. **Saved views** (Linear): named combinations of preset, filters, sort and grouping. One could be the startup view. Status: GAP. Fit: compatible.
8. **Zebra rows or row separators** (HIG alternating rows). Status: GAP. Fit: needs-Phémios. The current surface tokens differ by only 1.02:1 (`--surface` vs `--surface-raised`) and 1.09–1.11:1 (vs `--background`) in my own WCAG-formula calculation, so stripes would need a new, slightly lighter token.
9. **A/B compare** (NN/g's compare task): pin a reference row or open two files side by side with their spectrograms and metrics. Status: GAP (listed as not present). Fit: compatible, after-layout-release. **Update 25.12: partly done** (two-file Compare window, PR #37; no spectrograms side by side).

### Gaps
- Microsoft Fluent 2 density guidance and the Material 3 chip spec were not retrieved.
- No audio-specific examples of table density or grouping were found. foobar2000's and Mp3tag's column customisation are known but were not researched as references.
- Whether FlacCompagnon right-aligns numeric columns and keeps column layouts between sessions was not checked.

## 4. Spectrogram and meter visual design: colour maps, axes and legends, annotations, dark-theme contrast

### Takeaway
Use colour maps whose lightness rises steadily and, ideally, evenly (viridis family, cividis for colour vision deficiency, Roseus as used in Audacity). Avoid rainbow and red–green maps (Crameri et al.). Always show a legend and units (RX colour ruler). For loudness, follow EBU "EBU Mode" conventions (M/S/I with LU or LUFS scales) and Youlean-style history graphs for reports. FlacCompagnon's eight palettes all rise monotonically in lightness from near-black to near-white, which is good. They are not perceptually uniform, and the default Green compresses quiet levels. The in-app viewer is the place to add annotations and controls.

### Cited Findings
- Matplotlib recommends perceptually uniform maps, where equal data steps look like equal steps, and notes that monotonically increasing lightness is read better. Its uniform sequential maps are viridis, plasma, inferno, magma and cividis. Viridis was built in CAM02-UCS with a constant change in lightness. Jet is a poor choice because its lightness varies widely — [Matplotlib, Choosing colormaps](https://matplotlib.org/stable/users/explain/colors/colormaps)
- Cividis (Nuñez, Anderton, Renslow, PLOS ONE 2018) is optimised so that viewers with and without red–green colour-blindness read it almost the same way. It runs from blue to yellow with linearly increasing brightness, and its authors lobbied to add it to about a dozen software packages — [PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0199239), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6070163), [PNNL](https://www.pnnl.gov/publications/optimizing-colormaps-consideration-color-vision-deficiency-enable-accurate), [Scientific American](https://www.scientificamerican.com/article/end-of-the-rainbow-new-map-scale-is-more-readable-by-people-who-are-color-blind/)
- Crameri, Shephard and Heron (Nature Communications 2020): rainbow and red–green maps distort data and exclude colour-blind readers. Rainbow treats some small changes as more important than others, and bright yellow draws the eye. Software defaults keep rainbow alive. About 8% of men and 0.5% of women have a colour vision deficiency — [Nature Communications](https://www.nature.com/articles/s41467-020-19160-7)
- Google's Turbo (2019) is a smoother, high-contrast replacement for Jet but is not perceptually uniform. The post still recommends viridis where uniformity matters — [Google Research](https://research.google/blog/turbo-an-improved-rainbow-colormap-for-visualization/)
- Roseus is a perceptually uniform colour map with a full lightness range (black–pink–white), "developed for Audacity spectrogram". Version 2.0 targets CAM16-UCS — [PyPI roseus](https://pypi.org/project/roseus/2.0.0), [waveform-playlist demo](https://naomiaro.github.io/waveform-playlist/examples/mir-spectrogram). An Audacity forum thread says a new scheme was coming in 3.0.3 and that the old default was hard to read, while the manual still describes a five-band default (white, orange, magenta, dark blue, black). Which default current Audacity uses is unresolved — [Audacity forum](https://forum.audacityteam.org/t/new-color-scheme-for-spectrogram/61358), [Audacity manual: Spectrogram view](https://manual.audacityteam.org/man/spectrogram_view.html), [Audacity manual: Spectrograms preferences](https://manual.audacityteam.org/man/spectrograms_preferences.html)
- RX's colour-map ruler and several selectable colour schemes, with "no correct choice" — see Q1 ([RX 9 docs](https://s3.amazonaws.com/izotopedownloads/docs/rx9/en/spectrogram-waveform-display/index.html))
- EBU Tech 3341 (v3.0, 2016) defines "EBU Mode" metering: Momentary (400 ms), Short-term (3 s) and Integrated (start to stop). All three should be available but need not be shown at once. A revision made the "EBU +9" and "EBU +18" scales clearer — [EBU Tech 3341](https://tech.ebu.ch/docs/tech/tech3341.pdf), [EBU changelog](https://tech-qual.ebu.ch/publications/tech3341/changelog). Vendor docs give −18…+9 LU (−41…−14 LUFS) and −36…+18 LU (−59…−5 LUFS), shown in LU or LUFS — [Steinberg Nuendo](https://steinberg.help/nuendo/v8/en/cubase_nuendo/topics/loudness/loudness_loudness_measurement_c.html), [Flux Analyzer](https://doc.flux.audio/analyzer/Metering_Loudness.html)
- Logic Pro shows M/S/I as fields and green bars (Q1). Youlean's histogram and graph exports are the reference for presenting loudness over time (Q1). Insight 2 markets its spectrogram as a 3-D "topographical map" (Q1)
- FlacCompagnon's own palettes (`spectrogram/src/palette.rs`): every ramp starts at near-black (17,18,19) and ends at near-white (241,240,235). Colours are interpolated linearly in sRGB between stops, and the module comment says "Colors encode level, not verdicts". The renderer has configurable lower and upper dBFS/bin bounds, draws a "dBFS / bin" legend and a kHz axis — [spectrogram/src/palette.rs](../../../spectrogram/src/palette.rs), [spectrogram/src/render/mod.rs](../../../spectrogram/src/render/mod.rs), [spectrogram/src/render/axes.rs](../../../spectrogram/src/render/axes.rs)

### Inferences
- **My own measurement of FlacCompagnon's palettes** (CIELAB L*, 101 samples per palette, using the interpolation in `palette.rs`):
  - All eight palettes rise monotonically in lightness (L* 5.4 → 94.7; legacy FFmpeg 0.2 → 99.8). That meets matplotlib's main readability criterion, and none of them is a rainbow.
  - They are not perceptually uniform. The coefficient of variation of CIEDE2000 steps between neighbouring samples is 0.33–0.45.
  - The monochrome ramps (Green default, Blue, Amber, Violet) put the bottom 20% of the dB range into L* 5–13. The default Green then jumps from L* 51 at 60% to L* 92 at 80%. Quiet detail is compressed and loud content stands out, which is useful for seeing a lowpass shelf but hides noise floors and dither.
  - The multi-hue ramps (Blue/Amber, Violet/Amber, Blue/Violet/Amber) are the most even in lightness (about L* 21 → 37 → 50 → 66 → 82 at 10/20/40/60/80%). Blue to amber is the colour-blind-robust axis cividis uses.

  Ideas:
  1. **"Even" or accessible palette option** that is perceptually uniform and safe for colour-blind users (cividis-like, or viridis/Roseus-like). Alternatively, document Blue/Amber as the recommended accessible choice. Status: PARTIAL (eight monotonic palettes EXIST). Fit: compatible (menu option). Keep Green as the Phémios-style default.
  2. **Keep colour for level and status colours for verdicts separate.** EXISTS. When the in-app viewer draws verdict annotations, use outlines or labels rather than recolouring the spectrogram.
  3. **Viewer controls** (RX-like): adjustable dB floor and ceiling, which the renderer already supports, plus a hover read-out of time, frequency and level. Status: GAP in the UI; in-app viewer PLANNED. Fit: compatible. **Update 25.12: partly done** (minimum/maximum dBFS and time/frequency read-out; no level read-out).
  4. **Annotation style for the planned viewer:** a dashed line at the measured cutoff labelled "cutoff ≈ 19.6 kHz (informational)", a Nyquist line, and labels on a dark surface-coloured plate so text never sits directly on bright spectrogram areas. Axis labels with units ("kHz", "dBFS/bin") and tabular numerals already EXIST in the PNG. Fit: compatible. **Update 25.12: partly done** (measured cutoff and 16/20/22 kHz lines; no Nyquist line).
  5. **Meters in the report view:** EBU-style horizontal bars for M/S/I with an explicit LU/LUFS unit and a target band. The scale choice (+9 or +18) is a setting. A Youlean-style short-term loudness history graph per track would also fit. Status: numbers EXIST, visual meters are a GAP. Fit: compatible. Meter fills should use the accent or neutral colours, not status colours, unless a threshold is crossed. **Update 25.12: partly done** (loudness curves over time in the inspector and the PDF; no bar meters).
  6. **Legacy FFmpeg palette** (black → blue → purple → red → yellow → white) is multi-hue but monotonic in lightness, so keeping it for continuity is defensible. EXISTS.

### Gaps
- The colour maps of Spek, Sonic Visualiser and RX could not be viewed, and Spek's new palette names were not found.
- Audacity's current default spectrogram scheme is unresolved.
- No source was found on typography or annotation conventions specific to spectrograms. The EBU scale ranges come from vendor docs, not the EBU PDF text.
- A viridis or cividis reference curve was not computed for a numeric comparison with the CV values above.

## 5. Onboarding, empty states, progress for long scans, completion notifications and shareable report cards

### Takeaway
The empty table should teach: what the app checks, plus direct actions (NN/g, Smashing). Long scans need determinate progress with counts after about 10 s (NN/g, Apple HIG), Dock and taskbar progress (Tauri supports it), and a local notification when the scan finishes in the background. Onboarding should be optional and contextual (Apple HIG). A shareable PNG card plus a text summary, with private details stripped (the thinkbroadband pattern), fits the forum culture around audio authenticity.

### Cited Findings
- NN/g: empty states can communicate system status, increase learnability and give direct paths to key tasks. They are common in complex apps during onboarding. A common failure in dense apps with long processing is showing "no items" while data is still loading — [NN/g, empty states](https://www.nngroup.com/articles/empty-state-interface-design/), [NN/g video](https://www.nngroup.com/videos/empty-states-in-application-design-guidelines/)
- Avoid several empty-state illustrations on one screen and decide which message comes first — [SAP Fiori](https://www.sap.com/design-system/fiori-design-web/v1-136/foundations/best-practices/global-patterns/designing-for-empty-states). Good empty states also say what to do next — [Smashing Magazine](https://smashingmagazine.com/2017/02/user-onboarding-empty-states-mobile-apps)
- Apple HIG on onboarding: make it fast, fun and optional; the best onboarding is often unnecessary; it happens after launch, not during it; teach through interaction and context-specific tips reachable from Help; explain any permission request — [HIG, Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)
- Apple HIG: prefer determinate progress indicators, switch from indeterminate to determinate once the duration can be estimated; macOS also supports an indeterminate bar — [HIG, Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators), [HIG, Loading](https://developer.apple.com/design/human-interface-guidelines/loading)
- NN/g: response-time limits are 0.1, 1 and 10 s. Use a looped spinner for 2–10 s and a percent-done indicator for 10 s or more, because attention drifts after 10 s — [NN/g, Progress indicators](https://nngroup.com/articles/progress-indicators), [NN/g, Response times](https://www.nngroup.com/alertbox/response-times.html)
- Tauri v2 has a window progress-bar API for the Dock or taskbar. On Linux it only works on desktops with libunity — [Tauri API release notes](https://v2.tauri.app/release/@tauri-apps/api/v2.0.0-beta.2/). On macOS there is one app-wide Dock progress bar, while on Windows each window has its own — [Electron docs, general platform behaviour](https://electronjs.org/docs/tutorial/progress-bar)
- The Tauri v2 notification plugin checks permission, requests it and then sends a notification (`isPermissionGranted`, `requestPermission`, `sendNotification`) — [Tauri notification plugin](https://v2.tauri.app/plugin/notification)
- Example share pattern: thinkbroadband result pages give a permanent link, a PNG "result card", a small button version and forum embed code, and the IP address is visible only to its owner — [thinkbroadband example](https://www.thinkbroadband.com/speedtest/1658131895747697855)
- Audio examples of shareable output: Youlean PDF/PNG/SVG graph exports (Q1), MusicScope reports saved next to files (Q1), and the community DR Database, where users upload logs from DR meter tools and albums are listed with DR values, codec and source — [DR Database](https://www.dr.loudness-war.info/). A 2026 article warns that people over-read DR scores — [Headphonesty](https://www.headphonesty.com/2026/03/dynamic-range-database-audiophiles-buying-wrong-pressings/)
- FlacCompagnon today: a dropzone and an in-app progress bar exist (they share one layout slot with the table; the progress shell uses the accent fill) — [AGENTS.md](../../../AGENTS.md), [src/components/Progress.css](../../../src/components/Progress.css). The window starts hidden and is shown on load to avoid a flash of unstyled content — [AGENTS.md](../../../AGENTS.md)

### Inferences
1. **Teaching empty state:** one illustration, one sentence ("Drop albums or folders to check whether they're genuinely lossless"), three actions (Add folder…, Open saved report (.json)…, "What does FlacCompagnon check?") and a compact tag legend. Status: PARTIAL (dropzone EXISTS). Fit: compatible. **Update 25.12: partly done** (click or drop, one-file spectrogram, Help menu).
2. ~~**No false "nothing found" during scans:** while analysing, the table and dashboard say "Analysing 312 of 840 files" rather than showing zero counts. Status: unknown and worth checking. Fit: compatible.~~ **Done (live analysis screen with done/total, 17.12).**
3. ~~**Determinate, staged progress:** files done of total, the current stage (decode, spectral, lattice, loudness), an estimated time once stable (after about 10 s), and rows appearing as they finish. Status: PARTIAL (progress bar EXISTS). Fit: compatible.~~ **Done (live analysis screen with stages and time left, 17.12, PR #14).**
4. ~~**Dock and taskbar progress** through Tauri's progress-bar API. Status: GAP. Fit: compatible (OS-level, no UI change).~~ **Done (22.12, PR #31).**
5. ~~**Completion notification** only when the window is in the background: "840 files analysed · 12 need attention". Clicking opens the filtered view. Status: GAP. Fit: compatible, and fully local, so there is no telemetry conflict.~~ **Done (optional, 22.12, PR #31).**
6. **Optional first-run help:** a dismissible three-step tour or a bundled demo report, plus "?" links next to column headers. HIG says onboarding should be optional and contextual. Status: GAP. Fit: compatible.
7. **Share card:** a PNG in the Phémios dark style with cover art, album and artist, the verdict tiers, key metrics (bit depth and rate, DR, LUFS, log match) and a spectrogram thumbnail, plus a copyable Markdown/BBCode text block for forums and Reddit. Strip full paths and user names by default (thinkbroadband shows the IP only to the owner). Status: GAP. Fit: compatible; a dark card is on-brand. **Update 25.12: partly done** (PDF report, PR #41; no PNG card or Markdown block).
8. **Caution on DR-style community numbers:** if a DR log or text export is added, label the method (Q1 Roon/DR DB mismatch), because the community compares numbers across tools.

### Gaps
- Apple HIG pages on notifications and Dock badges were not retrieved (search budget). The exact Tauri v2 progress-bar call signature was not confirmed.
- No audio app with a well-designed scan-completion flow was found. No real "share card" from an audio-analysis tool was found besides Youlean exports.

## 6. macOS-native expectations for a cross-platform (Tauri) app

### Takeaway
Mac users and reviewers reward apps that follow platform conventions (Mp3tag for Mac, Doppler). The HIG layout expectation is a leading sidebar for sources or collections, content in the middle and an "Inspector" pane on the trailing side, plus a complete menu bar with standard shortcuts. FlacCompagnon has a native menu bar, but only App, File, Spectrograms and Edit menus with no custom shortcuts. Its tag panel is on the left and its conversion panel on the right. Translucency or Liquid Glass would clash with the fixed Phémios background.

### Cited Findings
- HIG split views: a common use is a sidebar for navigation in the leading pane. By default the primary pane takes about a third of the width. A split view gives access to more information without leaving the current context, instead of opening a new window — [HIG, Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)
- HIG sidebars: a sidebar lists top-level app areas and collections in the primary pane. The current HIG says sidebars "float above content in the Liquid Glass layer" on iOS, iPadOS and macOS — [HIG, Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)
- HIG panels: a split-view pane can present an inspector, often titled "Inspector", typically on the trailing side — [HIG, Panels](https://developer.apple.com/design/human-interface-guidelines/panels). AppKit provides sidebar and inspector split-view items and a `toggleInspector:` action — [NSSplitViewItem](https://developer.apple.com/documentation/appkit/nssplitviewitem), [NSSplitViewController](https://developer.apple.com/documentation/appkit/nssplitviewcontroller)
- A designer's third-party summary of sidebar and inspector conventions on the Mac — [Mario Aguzman, Sidebar guidelines](https://marioaguzman.github.io/design/sidebarguidelines), [Inspector guidelines](https://marioaguzman.github.io/design/inspectorguidelines)
- Mac-specific HIG overview — [HIG, Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)
- Native conventions are praised in reviews of Mp3tag for Mac ("looks and works like the standard conventions of macOS applications") and Doppler ("native… rather than a half-baked port") — [App Store](https://apps.apple.com/us/app/mp3tag/id1532597159?mt=12), [iDownloadBlog](https://www.idownloadblog.com/2021/07/29/doppler-for-mac-music-player/)
- FlacCompagnon today:
  - Menus: on macOS the App menu has About, Services, Hide, Hide Others, Show All and Quit. File has Export (M3U, M3U Extended, CSV, JSON), Reset and Close Window. There is a Spectrograms menu (Size, Color) and a standard Edit menu. There is no View, Window or Help menu and no custom accelerators for app actions — [src-tauri/src/menu.rs](../../../src-tauri/src/menu.rs), [src-tauri/src/menu/spectrogram.rs](../../../src-tauri/src/menu/spectrogram.rs)
  - Keyboard: ⌘/Ctrl+A selects all rows, Space toggles playback, ⌘/Ctrl+→ and ⌘/Ctrl+← move to the next or previous track, and media keys work — [src/components/createTableActions.ts](../../../src/components/createTableActions.ts), [src/components/playbackInput.ts](../../../src/components/playbackInput.ts)
  - Window: a standard title bar (no title-bar style set), 1680 × 820 default, 950 × 560 minimum, and no file associations in the bundle config — [src-tauri/tauri.conf.json](../../../src-tauri/tauri.conf.json)
  - The macOS app menu must keep Hide, Hide Others and Show All for ⌘H to work — [AGENTS.md](../../../AGENTS.md#L153)

### Inferences
1. **Three-pane layout:**
   - leading sidebar: Sources (added folders, albums), Saved views (Q3), Recent scans
   - centre: the results table
   - trailing inspector with tabs: Verdict and Why (Q2), Spectrogram (the planned viewer), Tags, Convert

   Today the tag editor is on the left and conversion on the right. HIG puts inspectors on the trailing side, so tags could become an inspector tab. Status: PARTIAL. Fit: after-layout-release; a large layout decision for the maintainer.
2. **Complete menu bar:**
   - View: show or hide the sidebar and inspector, column presets, density, Enter Full Screen
   - Window: Minimize ⌘M, Zoom
   - Help: a searchable help menu with "What do the tags mean?"
   - accelerators for frequent actions, e.g. Add Files/Folder (⌘O), Find (⌘F), Export (⌘E), Remove from List (⌘⌫), Re-analyse

   Status: GAP. Fit: compatible (menu.rs already routes `menu://action` events). The exact key choices should be checked against the HIG keyboard page (see Gaps). **Update 25.12: partly done** (Help and Tools menus; no View or Window menu and only ⌘, as an accelerator).
3. **Unified toolbar or title bar** (traffic lights over a dark sidebar, toolbar items in the title area). Status: GAP. Fit: compatible, but the technical details in Tauri are unverified (see Gaps).
4. **Translucent sidebar, vibrancy or Liquid Glass.** The current HIG expects sidebars on the Liquid Glass layer, but FlacCompagnon has a fixed Phémios background with no OS-dependent appearance. Fit: conflicts; leave it to the maintainer. A middle ground is native vibrancy in the sidebar only, still tinted dark.
5. **Finder integration:** "Open With" via file associations for FLAC, WAV, AIFF, DSF and similar; dropping on the Dock icon; a Services or Quick Action "Check with FlacCompagnon"; and possibly a Quick Look preview (spectrogram plus verdict) for audio files. Status: GAP (no `fileAssociations`). Fit: compatible. Feasibility with Tauri, especially a Quick Look app extension, is unverified.
6. **Finder-like key conventions:** Return to rename (FlacCompagnon has inline rename), ⌘I for the inspector, and possibly a Space-bar preview of the spectrogram. Space currently toggles playback, which is also reasonable in a player-like app. Status: PARTIAL. Fit: compatible (a decision, not a conflict).

### Gaps
Unverified pointers. Searches were not possible, so the report writer should treat these as leads, not facts:
- Tauri window customisation (overlay title bar, hidden title, traffic-light position, window effects): the Tauri v2 docs and the `tauri-apps/window-vibrancy` README on GitHub.
- Apple HIG "The menu bar" and "Keyboards" pages: developer.apple.com/design/human-interface-guidelines/the-menu-bar and …/keyboards.
- Quick Look preview extensions: developer.apple.com/documentation/quicklook.
- Discussions of Tauri or Electron apps praised for feeling native (r/macapps, Hacker News, the "Mac-assed Mac app" essays).
- How Liquid Glass (macOS 26) and whatever macOS 27 brings in late 2026 affect web-rendered apps was not researched.

## 7. Accessibility (contrast, colour-blind-safe status colours, keyboard, screen readers) and localisation

### Takeaway
FlacCompagnon's status colours have strong text contrast on its dark surfaces. Its main accessibility risks are:
- **Upscaled (yellow) and Upsampled (orange)** become hard to tell apart for deuteranopes (CIEDE2000 drops from 14.1 to 5.1 in my simulation), so tags need shapes or icons as well as colour, as Carbon, PatternFly and Lighthouse do.
- **White text on the Phémios blue accent** reaches only 3.65:1 on primary buttons; the app's own background colour as text on the accent would give 5.28:1.
- **No high-contrast mode.** There is no `prefers-contrast` or `forced-colors` handling, and only one reduced-motion rule.

The UI is English-only with no i18n layer. I could not research how comparable apps localise.

### Cited Findings
- Non-colour cues for status: Carbon (icon, shape, colour and label; a preview build mentions at least three elements for WCAG), PatternFly (text, colour and icon) and Lighthouse (triangle, square, circle) — [Carbon](https://carbondesignsystem.com/patterns/status-indicator-pattern), [PatternFly](https://patternfly.org/patterns/status-and-severity), [HubSpot on Lighthouse](https://blog.hubspot.com/website/google-lighthouse)
- Colour vision deficiency affects about 8% of men and 0.5% of women — [Crameri et al. 2020](https://www.nature.com/articles/s41467-020-19160-7). Prevalence figures differ between sources: "more than 4% of the population" in the cividis paper vs 8.5% in PNNL's summary — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6070163), [PNNL](https://www.pnnl.gov/publications/optimizing-colormaps-consideration-color-vision-deficiency-enable-accurate)
- Cividis is designed to read the same with and without red–green colour-blindness (Q4) — [PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0199239)
- The AppleVis community (VoiceOver users) has a page on Swinsian, so Mac audio apps do get accessibility reviews there. The page content was not retrieved — [AppleVis](https://www.applevis.com/apps/mac/music/swinsian)
- FlacCompagnon token values: background #0d0e13, surface #151823, raised #171a24, border #2c3140, text #e6e8ee, muted #aab2c5, accent #4b82f0 with #fff accent text, success #8ccead, warning #e3c074, caution #e5a06b, error #d47777. Primary Phémios buttons use the accent fill with `--accent-text` — [src/theme.css](../../../src/theme.css), [vendor/phemios-ui/tokens.css](../../../vendor/phemios-ui/tokens.css), [vendor/phemios-ui/Button.css](../../../vendor/phemios-ui/Button.css)
- FlacCompagnon markup today (grep counts across `src/`):
  - about 19 `aria-*` attributes, 9 `role=` (status and alert regions), 5 `:focus-visible` rules and 1 `prefers-reduced-motion` rule
  - no `prefers-contrast` or `forced-colors` rules
  - the results table is a native `<table>`
  - `package.json` has no i18n library, so the UI is English-only

  Sources: [src/components/ResultsTable.tsx](../../../src/components/ResultsTable.tsx), [package.json](../../../package.json). Conversations with the maintainer are held in French, and the fork owner's own notes are in Polish — [notes/README.md](../../README.md)

### Inferences
- **My contrast calculation** (WCAG 2.x relative-luminance formula on the tokens above):

  | Colour on surface | Contrast | Verdict |
  | --- | --- | --- |
  | Text #e6e8ee | 14.2–15.7:1 | passes |
  | Muted #aab2c5 | 8.2–9.1:1 | passes |
  | Success (clean) | 9.6–10.6:1 | passes |
  | Warning (upscaled) | 10.0–11.1:1 | passes |
  | Caution (upsampled) | 7.9–8.8:1 | passes |
  | Error (transcoded) | 5.5–6.2:1 | passes |
  | Accent as text | 4.75:1 on raised surface, 5.28:1 on background | passes narrowly |
  | White #fff on accent fill | 3.65:1 | **below 4.5:1 for normal-size text**; passes only the 3:1 large-text and UI-component level |
  | Background #0d0e13 as text on accent | 5.28:1 | passes |
  | Border #2c3140 | 1.34–1.49:1 | fine if decorative; below 3:1 if it is the only outline of an input |

  The AA thresholds (4.5:1 normal text, 3:1 large text and UI components) come from WCAG 2.x and were not re-fetched in this session.
- **My colour-vision simulation** (Machado et al. 2009 matrices at full severity, applied in linear RGB, CIEDE2000 between status colours):

  | Pair | Normal | Protan | Deutan | Tritan |
  | --- | --- | --- | --- | --- |
  | Upscaled (yellow) vs Upsampled (orange) | 14.1 | 7.5 | **5.1** | 9.0 |
  | Clean (green) vs Transcoded (red) | 50.8 | 18.9 | 13.0 | 53.9 |
  | Clean (green) vs Upscaled (yellow) | 27.2 | 13.0 | 16.8 | 41.9 |
  | Upsampled (orange) vs Transcoded (red) | 21.0 | 16.6 | 11.8 | 9.6 |

  The yellow/orange pair is already the closest for normal vision and drops to about a third for deuteranopes. Green vs red keeps some lightness difference (L* 77.7 vs 60.4), which helps. These are model-based estimates, not user tests.

Ideas:
1. **Shape or icon plus text on every detection tag and verdict**, e.g. "↑ Upscaled" with a stair icon and "⇡ Upsampled" with a wave icon, so the yellow/orange pair never relies on hue. Status: PARTIAL (text labels EXIST). Fit: compatible; icons may need to go into Phémios.
2. **Primary-button label contrast:** use the dark background colour for text on the accent (5.28:1), or a darker accent fill. Status: GAP. Fit: needs-Phémios (the maintainer's design system), so raise it upstream rather than override it locally, because AGENTS.md forbids hand-picked colours.
3. **High-contrast variant** for `prefers-contrast: more` (stronger borders and stripes, no muted text below 7:1), keeping the dark theme. Status: GAP. Fit: needs-Phémios but does not conflict with the fixed dark theme. Also check `forced-colors` on Windows.
4. **Screen-reader and keyboard improvements:**
   - `aria-sort` on sortable headers
   - an `aria-live="polite"` progress announcement ("Analysed 300 of 840")
   - verdict text in the accessible name of each row
   - labelled icon buttons
   - arrow-key cell navigation (the WAI-ARIA grid pattern) while keeping native `<table>` semantics

   Status: PARTIAL (status/alert regions, labels and focus-visible styles EXIST). Fit: compatible.
5. **Reduced motion:** extend the single existing rule to spinners, progress animation and panel transitions. Status: PARTIAL. Fit: compatible.
6. **Localisation:** first externalise strings (UI and CLI messages), then add French (the maintainer's language), Polish and German. Dense table headers need short labels with tooltips because German strings run long. Format numbers and units with locale-aware formatting (decimal comma in pl, fr and de), and keep technical terms (LUFS, DR, MD5, CRC32) untranslated. Status: GAP. Fit: compatible with Phémios, but it adds ongoing maintenance, so the maintainer decides.

### Gaps
Unverified pointers, for the same reason as in Q6:
- WCAG 2.2: w3.org/TR/WCAG22, especially Understanding SC 1.4.1 (Use of Color), 1.4.3 (Contrast Minimum) and 1.4.11 (Non-text Contrast).
- WAI-ARIA APG grid pattern: w3.org/WAI/ARIA/apg/patterns/grid.
- Okabe–Ito "Color Universal Design" palette, as an alternative status palette to test.
- Translation platforms with free plans for open-source projects (Weblate, Crowdin) and Mozilla's Project Fluent, which has Rust and JS implementations.

Not researched:
- How Mp3tag, foobar2000, Spek, dBpoweramp, XLD and Fakin' The Funk handle UI languages.
- How VoiceOver behaves with Tauri's WKWebView on macOS.
- No user testing or validated threshold was found for "distinguishable at a glance" CIEDE2000 values, so the CVD table is only indicative.
