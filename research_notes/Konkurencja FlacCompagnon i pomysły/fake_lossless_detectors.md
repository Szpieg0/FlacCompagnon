# Fake-lossless and fake-bitrate detectors (the Fakin' The Funk category): inventory and ideas for FlacCompagnon, as of December 2026

Status tags: **[FC: covered]** means FlacCompagnon v0.11.0 already does it. **[FC: partial]** means it does part of it or does it differently. **[FC: planned]** means the maintainer has announced it. **[FC: gap]** means it is missing. **[FC: n/a]** means it does not apply.
Method note: the official sites fakinthefunk.net and losslessaudiochecker.com were blocked by this session's network allowlist, and the shared web-search budget ran out partway through. Almost every finding below therefore comes from search-engine extracts of the cited pages, not from full reads. See the Gaps sections, especially Q1, for what still needs checking.

## Q1. Which tools exist in this category, and what are their platform, price/licence, source availability and maintenance status?

### Takeaway
The market has five layers:
1. Fakin' The Funk (FtF), a DJ-oriented freemium tool. It is the reference brand.
2. A 2025–2026 wave of Mac-first commercial challengers (Spectro, WaxCheck, Crate Cleaner, Taxonomy DJ). Each publishes an explicit "Fakin' The Funk alternative" page.
3. Free Windows tools (Audio Fake Detector PRO, AudioAuditor, WaveCheck).
4. Dormant or abandoned classics (Lossless Audio Checker 2019, AudioChecker 2013, auCDtect, TAU Analyzer 2005).
5. A burst of open-source CLI and machine-learning projects (FLAC Detective, Losselot, choon, SoundAudit, penthy, FLAD, Lossprint), plus in-browser checkers.

No other free, open-source, native macOS GUI was found that combines codec-lattice transcoding detection, bit-depth and upsampling checks and DSD checks the way FlacCompagnon does.

### Cited Findings

#### Inventory table (details and sources in the bullets below)

| Tool | Kind | Platforms (Mac?) | Price / licence | Source available | Status / last release found |
| --- | --- | --- | --- | --- | --- |
| Fakin' The Funk? (Ulrich Decker Software) | DJ batch checker (GUI) | Windows; **macOS** (back since 2022) | Freemium: free up to 100 detected fakes; full version €15.99 | No | v6.0.0.164 (Softpedia, March 2024); nothing newer found |
| Spectro (getspectro.app) | Batch checker (GUI) | **macOS 13+ only** | $39 one-time; 100-file trial | No | Active (2025–2026 launch posts) |
| WaxCheck (waxcheck.app) | Batch checker (GUI) | **Mac** + Windows 64-bit (per own page) | Conflicting: $24.99 (1 Mac) / $39 (2), or "free" | Not stated | Active 2026 |
| Crate Cleaner (cratecleaner.com) | Serato library cleaner with fake check | **macOS only, Serato only** | Free tier up to $199 lifetime | No (a same-named GitHub project is CC BY-NC 4.0; relation unclear) | Active 2026 |
| Taxonomy DJ (taxonomydj.com) | DJ tool with fake-FLAC checks | **Mac** + Windows | Free, no file limit (own claim) | Not stated | Active 2026 |
| WaveCheck (TAPATCH) | Forensic quality analyzer (GUI) | Windows | Free for personal use, paid for commercial use; proprietary | No | Active (winget package) |
| Audio Fake Detector PRO (A. Comito) | Batch checker (PowerShell GUI) | Windows 10/11 | Freeware; source viewable, not modifiable | Source-available | Active; v7.7 (May/June 2026) |
| AudioAuditor (Angel2mp3) | Forensics toolkit (.NET 8) | Windows (Linux per one source) | Free, Apache-2.0 | Yes | Active; press coverage July 2026 |
| Lossless Audio Checker (Lacroix, Prime et al.) | CLI + Windows GUI | Windows; Linux (AUR); unofficial GUI | Free (licence not verified) | Not verified | Dormant; v2.0.7 (24 May 2019) |
| AudioChecker | Windows GUI (auCDtect-based) | Windows | Free | No | **Discontinued**; last update 2013 |
| auCDtect | CLI | Windows, Linux | Free | Not verified | **Abandoned**; 0.8.2 |
| TAU Analyzer | CD analyzer | Windows | Free | No | **Abandoned**; not updated since its 2005 release |
| fooCDtect | foobar2000 front end for auCDtect | Windows | Free | Not verified | Old |
| MusicScope (XiVero) | Pro hi-res analysis | Not verified | Paid | No | Possibly defunct (unverified 2020 forum claim) |
| FLAC Detective | Python CLI + API | Any (Python) | MIT | Yes | Active; v0.12.0 on PyPI |
| Losselot | CLI | Not verified | Open source (licence not verified) | Yes | Recent (self-described AI-assisted experiment) |
| choon | Rust library + CLI | Any (Rust) | Not verified | Yes (crate) | v0.2.0 on docs.rs |
| SoundAudit | Python CLI (library health) | Any (Python) | Not verified | Yes | Beta |
| penthy / FLAD / Lossprint | ML (CNN) detectors | Any (Python/ONNX) | Not verified | Yes / model on Hugging Face | Research-grade |
| fakeflac-go / FakeFLac | CLI / Python GUI | Any | Not verified | Yes | Hobby projects |
| theaudiostuff / timbrica / bpmscan / SoniqTools | In-browser checkers | Any browser | Free | No | Active |

#### A. Fakin' The Funk? (FtF), the reference product
- Official site title: "Fakin' The Funk? – Detect the true quality of your audio files in one batch" — [fakinthefunk.net](https://fakinthefunk.net/en/) (not reachable from this session).
- Maker: Ulrich Decker Software Entwicklung. FtF "calculates the actual bitrate" and flags upscaled 128 kbps files as well as corrupt files. Price: free, or €15.99 for the full version. The free version is limited to detecting 100 fake files — [heise Download](https://www.heise.de/download/product/fakin_thefunk_).
- An older article says the free version "reveals only the first 100 detected fake files" and lists the unlock as a €9.99 donation — [PCDJ](https://pcdj.com/batch-detect-the-true-quality-of-your-audio-files/). AlternativeTo lists FtF as freemium — [AlternativeTo](https://alternativeto.net/software/fakin-the-funk-/about).
- A competitor's page says FtF is a one-time €15.99 purchase and runs on Windows, macOS (Intel and Apple Silicon) and Linux via PlayOnLinux — [Crate Cleaner comparison](https://cratecleaner.com/compare/fakin-the-funk-alternative/) (vendor of a rival product).
- Latest version found: 6.0.0.164, updated March 2024 — [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml). No release newer than 6.0.x was found for 2024–2026.
- History: in 2017 it was Windows-only, with a Mac version "on the way" — [Digital DJ Tips 2017](https://www.digitaldjtips.com/exclusive-fakin-the-funk-app-weeds-out-crap-music-files/). Mac users on Catalina or later could not use it until it "returned for Mac" (article updated 20 June 2022) — [Digital DJ Tips 2022](https://www.digitaldjtips.com/fakin-the-funk-returns-for-mac/).
- Feature list as reproduced by download listings:
  - automated multi-threaded batch processing
  - "all popular" lossy and lossless formats
  - built-in spectrum analyzer showing the cutoff
  - optional clipping detection
  - detection of corrupted or unreadable files
  - built-in player
  - drag and drop to Mp3Tag or Explorer
  - post-scan rename, copy, move or send to the recycle bin

  Sources: [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml); [PCDJ](https://pcdj.com/batch-detect-the-true-quality-of-your-audio-files/).
- Format coverage includes OGG, Opus, WMA and ALAC — [Crate Cleaner comparison](https://cratecleaner.com/compare/fakin-the-funk-alternative/).

#### B. Mac-first commercial challengers (2025–2026)
- **Spectro** (getspectro.app):
  - macOS app that gives each file a LOSSLESS, FAKE or MEDIUM verdict. You drag in a folder of WAV, FLAC, AIFF or MP3 files — [AlternativeTo](https://alternativeto.net/software/spectro--fake-lossless-detector/about/); [Product Hunt](https://www.producthunt.com/products/spectro).
  - $39 one-time, with a 100-file free trial that needs no account. Works offline with no uploads — [developer post on DEV](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46); [Product Hunt](https://www.producthunt.com/products/spectro).
  - Requires macOS 13 Ventura or later. MacUpdate words the verdicts as LOSSLESS, LOSSY or FAKE — [MacUpdate](https://spectro.macupdate.com/).
  - Supported formats: WAV, AIFF, FLAC, ALAC, MP3, AAC — [DEV](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46).
  - Imports Rekordbox playlists (Rekordbox XML) — [WaxCheck comparison](https://waxcheck.app/en/compare/); [MacUpdate](https://spectro.macupdate.com/).
  - Not a Windows app — [Spectro blog](https://www.getspectro.app/blog/fakin-the-funk-alternative-mac).
- **WaxCheck** (waxcheck.app):
  - Its comparison page covers WaxCheck, FtF, Spectro, Spek, Fabl, VerifAI and Music Library Doctor.
  - Its pricing statements conflict: "$24.99 for one Mac or $39 for two, one-time, free trial with 100 tracks" versus "free, no file limit, no account, on Mac and 64-bit Windows".
  - It says it does not import Rekordbox playlists.
  - Source: [WaxCheck comparison](https://waxcheck.app/en/compare/).
- **Crate Cleaner** (cratecleaner.com):
  - Serato-only and Mac-only. It "checks every track in your Serato library", shows fakes in the library and in crates, and its "Pre-Gig Check" flags them per crate.
  - Supports only the formats Serato plays. Plans range from a free tier to $199 lifetime.
  - Source: [Crate Cleaner comparison](https://cratecleaner.com/compare/fakin-the-funk-alternative/).
  - A GitHub project named cratecleaner (licence CC BY-NC 4.0) lists Rekordbox, Traktor, Apple Music and Lightroom support on its roadmap, plus "moving duplicates instead of deleting" — [awesome.ecosyste.ms entry](https://awesome.ecosyste.ms/projects/github.com%2Fricopella%2Fcratecleaner). Its relation to the commercial product is not confirmed.
  - The vendor also publishes "Best DJ Library Management Software (2026): 16 Apps by Job" — [Crate Cleaner](https://cratecleaner.com/compare/best-dj-library-management-software/).
- **Taxonomy DJ**: its "Fakin' The Funk alternative: free fake FLAC checks" page claims checks with no file limit on Mac and Windows, and contrasts this with FtF's 100-fake cap — [Taxonomy DJ blog](https://taxonomydj.com/en/blog/fakin-the-funk-alternative/).
- A 2026 Serato forum post describes an unnamed tool that combines FFT-based quality scoring (flagging fake-320 MP3s and fake FLACs), duplicate detection and crate repair — [Serato forum](https://serato.com/forum/discussion/2106919).

#### C. Free Windows tools (current)
- **Audio Fake Detector PRO** (Alessandro Comito):
  - Detects lossy-to-lossless transcodes and upscaled files using "spectral analysis and half-or-strict-majority wall voting across multiple segments" — [project page](https://alessandrocomito.github.io/audiofakedetectorpro/).
  - Windows 10/11, needs PowerShell 5+. Freeware; source "available for reference/inspection (not for modification or redistribution)". Shipped as All-In-One, Standard and Portable zips.
  - v7.7 added Hi-Res lossless support. Its release date is given as 2026-05-31 on VideoHelp and 2026-06-22 on Gearspace.
  - Sources: [VideoHelp thread](https://forum.videohelp.com/threads/420390-Audio-Fake-Detector-PRO); [Gearspace](https://gearspace.com/threads/audio-fake-detector-pro.1463708/).
  - v7.7 writes LOG, CSV and HTML reports — [OlderGeeks](https://www.oldergeeks.com/downloads/file.php?id=4938).
- **AudioAuditor** (Angel2mp3):
  - Free, Apache-2.0, built on .NET 8.
  - Fake-lossless detection (frequency cutoffs and encoding artifacts), MQA identification, AcoustID fingerprinting against MusicBrainz, and a beta AI-music detector with no published accuracy.
  - Sources: [Bedroom Producers Blog, 28 Jul 2026](https://bedroomproducersblog.com/2026/07/28/audioauditor/); [OpenSourceForU, Jul 2026](https://www.opensourceforu.com/2026/07/open-toolkit-enhances-audio-analysis-and-playback/); [AIMusicPreneur](https://www.aimusicpreneur.com/ai-tools/audioauditor/).
  - Sources disagree on platforms: Windows only, or Windows and Linux — [WindowsForum](https://windowsforum.com/windows-news.4/audioauditor-launches-free-windows-audio-analyzer-with-ai-checks.440705/).
- **WaveCheck** (TAPATCH): a "forensic audio quality analyzer" for Windows. Runs 100% offline, processes files in parallel and never modifies them. Proprietary; free for personal use, paid licence for commercial use — [AlternativeTo](https://alternativeto.net/software/wavecheck/about/); [winget](https://winget.ragerworks.com/package/TAPATCH.WaveCheck).

#### D. Classic and historical tools
- **Lossless Audio Checker (LAC)**:
  - Paper: J. Lacroix, Y. Prime, A. Remy and O. Derrien, JAES 2015. Detects upsampling, upscaling and transcoding; transcoding detection covered only AAC in that early version — [AES E-Library 17972](https://www.aes.org/e-lib/browse.cfm?elib=17972).
  - Latest package: v2.0.7, updated 24 May 2019 (Windows 32/64-bit) — [Chocolatey](https://community.chocolatey.org/packages/lossless-audio-checker).
  - Third-party wrappers: an AUR package for Linux — [AUR](https://aur.archlinux.org/pkgbase/losslessaudiochecker); an unofficial nw.js GUI — [GitHub emps](https://www.github.com/emps/Lossless-Audio-Checker-GUI); a Rust wrapper crate "lac" that adds per-folder logs and rechecks only changed files — [lib.rs](https://www.lib.rs/crates/lac).
- **AudioChecker**:
  - Windows. Checks APE, FLAC, SHN, WAV and LPAC files for lossy origin. Shows results as probability percentages, with details in a log file. Last update 2013; listed as discontinued — [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Audiochecker.shtml); [AlternativeTo](https://alternativeto.net/software/audiochecker/about).
  - Uses the auCDtect engine — [Hydrogenaudio](https://hydrogenaud.io/index.php/topic,80602.0.html).
- **auCDtect**: free console program that analyzes WAV files — [Softpedia Linux](https://linux.softpedia.com/get/Multimedia/Audio/auCDtect-15701.shtml). Packaged as version 0.8.2 — [Slackware package](https://slackware.uk/slacky/slackware-13.0/multimedia/aucdtect/0.8.2/aucdtect-0.8.2-i686-4as.txt).
- **TAU Analyzer**: Windows. Reads audio CDs and labels each track CDDA (original) or MPEG (lossy origin) — [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Tau-Analyzer.shtml). Not updated since its 2005 release; analyzes CDs only — [gHacks 2009](https://www.ghacks.net/2009/01/09/cd-audio-analyzer/); [Softpedia review](https://www.softpedia.com/reviews/windows/Tau-Analyzer-36746.shtml).
- **fooCDtect**: a foobar2000 plugin that acts as a front end for aucdtect.exe, using foobar2000's converter to decode lossless files first — [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Audio-Plugins/fooCDtect.shtml). No native foobar2000 component for fake-lossless detection was found.

#### E. Hi-res verification
- **MusicScope** (XiVero) accepts 1- to 24-bit audio at 44.1–384 kHz, plus DSD64 and DSD128. Forums often cite it for checking whether hi-res files are genuine — [WhatsBestForum review](https://whatsbestforum.com/goto/post?id=316438); [WhatsBestForum](https://whatsbestforum.com/goto/post?id=306021). A forum commenter claimed in 2020 that XiVero had ceased operations (unverified) — [Roon Community](https://community.roonlabs.com/t/hi-rez-foolishness/125782.md?page=3).
- Demand signal: "Most 24-bit audio files are just upsampled CDs", for example a release sold as 24/176.4 with no content above 22 kHz — [Headphonesty, June 2025](https://www.headphonesty.com/2025/06/audio-files-upsampled-cds-higher-price-tag/).

#### F. Open-source CLI tools, libraries and ML detectors (2022–2026)
- **FLAC Detective**:
  - MIT-licensed Python CLI and API for FLAC only. A rule-based scoring engine (11 rules) plus an optional small ML model that adds a 12th rule on borderline cases.
  - The release notes list a custom 5-block CNN and a ResNet-18 variant, with balanced accuracy 0.834 for the newer one.
  - Sources: [PyPI 0.12.0](https://pypi.org/project/flac-detective/0.12.0/); [technical details](https://guillain-rdcde.github.io/FLAC_Detective/technical-details.html).
- **Losselot**: CLI that scores files 0–100 as CLEAN, SUSPECT or TRANSCODE. Describes itself partly as an experiment in AI-assisted development — [Losselot docs](https://notactuallytreyanastasio.github.io/losselot/audio-analysis); [Losselot](https://notactuallytreyanastasio.github.io/losselot).
- **choon**: Rust library plus CLI that "checks that lossless audio is actually lossless" — [docs.rs choon 0.2.0](https://docs.rs/crate/choon/0.2.0). It is not FlacCompagnon's crate; FC's core is `flaccompagnon-core`.
- **SoundAudit**: Python "music library health scanner and metadata repair tool" (Beta). It includes spectral transcode detection (`soundaudit analyze --transcodes --workers 4`), MusicBrainz lookups and AcoustID — [PyPI](https://pypi.org/project/soundaudit/).
- **penthy**: CNN trained on spectrogram segments of the highest frequencies. Classifies FLAC files as genuine or MP3-transcoded and ships a pretrained model — [GitHub](https://github.com/gioypi/penthy).
- **FLAD** ("Fake Lossless Audio Detector"): classifies the source as lossless, AAC, MP3 or Opus. Ignores content below 2.4 kHz and above 20 kHz. Includes a train/test/export-to-ONNX workflow — [GitHub](https://github.com/Sg4Dylan/FLAD).
- **Lossprint** v0.6: CNN over spectrograms that estimates whether a WAV, FLAC or AIFF file was previously lossy-encoded — [Hugging Face](https://huggingface.co/maxdj/lossprint).
- **fakeflac-go**: Go CLI based on the original fakeflac.py approach — [pkg.go.dev](https://pkg.go.dev/github.com/drichline/fakeflac-go). **FakeFLac**: Python GUI that compares a file's cutoff with known lossy cutoffs — [GitHub](https://github.com/Haki-22/FakeFLac-Lossless-audio-checker).

#### G. Web and in-browser checkers (all claim local processing)
- theaudiostuff.com hi-res checker runs locally with no upload — [theaudiostuff](https://theaudiostuff.com/tools/hires-audio-checker.md).
- Timbrica Audio Inspector: metadata and spectrogram, "no registration, no upload limits, no server processing" — [Timbrica](https://timbrica.com/en/audio-inspector).
- BPMScan lossless checker: "processed on your device, never uploaded" — [BPMScan](https://bpmscan.pages.dev/lossless-audio-checker/).
- SoniqTools: free and browser-based — [SoniqTools](https://soniqtools.pages.dev/blog/how-to-tell-if-flac-is-real).
- "SpectreGram", a hackathon "lossless-audio checker" (Kiroween 2026) — [AWS Builder](https://builder.aws.com/content/3MrTyxwMvW6GR35Bn8vJvZHzfAI/spectregram-haunted-lossless-audio-checker-kiroween-2026).

#### H. Manual spectrogram viewers ("apps like Spek", for context)
- Spek: free, open-source spectrogram viewer for Windows, Mac and Linux. It gives no verdict; you interpret the picture yourself — [WaxCheck comparison](https://waxcheck.app/en/compare/). A DJ guide says a sharp cutoff well below 20 kHz, for example at 16 kHz, suggests a low-bitrate source such as 128 kbps MP3 — [London Sound Academy](https://www.londonsoundacademy.com/blog/upgrade-your-audio-with-spek-a-dj-secret-for-better-sound).
- ocenaudio has a spectrogram view but no automatic fake detection — [Spectro blog](https://www.getspectro.app/blog/fakin-the-funk-alternative-mac). Spectro also publishes "Best Spek Alternatives for Mac in 2026" — [Spectro blog](https://www.getspectro.app/blog/spek-alternatives-mac).

#### I. Research and industry
- Kim & Rafii, "Lossy Audio Compression Identification" (EUSIPCO 2018), estimates the encoding parameters from the audio and so identifies the lossy format — [EURASIP PDF](https://new.eurasip.org/Proceedings/Eusipco/Eusipco2018/papers/1570436395.pdf).
- Koops, Micchi & Quinton (Universal Music Group), "Robust Lossy Audio Compression Identification", ISMIR 2024:
  - Naive detectors look near-perfect on their own test sets but degrade severely on codec settings unseen in training.
  - Random spectrogram masking during training improves robustness.
  - The paper cites Seichter et al.'s CNN for AAC detection and bitrate estimation.
  - Sources: [arXiv 2407.21545](https://arxiv.org/abs/2407.21545); [ISMIR 2024](https://ismir2024program.ismir.net/poster_304.html).
- A 2026 arXiv paper on legacy codec identification reports over 99% accuracy for AAC and Vorbis when the codec is fixed and the bitrate is one of 32, 64, 96 or 128 kbps — [arXiv 2609.14916](https://arxiv.org/pdf/2609.14916).
- Patents exist for "sound file sound quality identification" — [US 10832700](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10832700); [US 11721350](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11721350). Only the titles were seen.

#### J. Adjacent DJ library managers
- Lexicon converts libraries between rekordbox, Serato DJ, Traktor, VirtualDJ and Engine DJ — [We Are Crossfader](https://wearecrossfader.co.uk/?p=223013). No built-in fake-bitrate detection was found in Lexicon or Rekordcloud.

### Inferences
- FtF is still the brand everyone positions against. Four vendors (Spectro, WaxCheck, Crate Cleaner, Taxonomy DJ) publish "FtF alternative" pages. Their pitches converge on four points: Mac-native, no file cap, DJ-library awareness and a simple three-state verdict.
- FlacCompagnon belongs to the same scientific lineage as Lossless Audio Checker. FC's README credits the published principles of Lacroix and Prime and says its transcoding implementation was compared with the authors' MATLAB reference (local `README.md`). LAC has been dormant since 2019 and was mainly a Windows tool; Linux was covered only by an AUR package. FC is therefore a maintained, cross-platform GUI successor to the academic approach, which is a positioning point no competitor can claim.
- For a Mac user, the realistic peers are FtF (Mac since 2022), Spectro ($39), WaxCheck, Crate Cleaner (Serato only), Taxonomy DJ, the CLI/ML projects and the web checkers. All the free Windows GUIs (AFD PRO, AudioAuditor, WaveCheck, AudioChecker, TAU) are unavailable natively on macOS.
- No competitor found offers PCM-sourced fake-DSD detection, FLAC MD5 verification plus EAC log comparison, and codec-lattice transcoding in one tool. FC's breadth is unique; its weakness is the DJ-facing workflow and the simple verdict.

### Gaps
- fakinthefunk.net and losslessaudiochecker.com could not be fetched (DNS blocked by the session allowlist). These hosts need to be allowed in the network settings to verify FtF's official feature list, changelog, current price and any version after 6.0.0.164, and LAC's licence and platforms.
- The web-search budget ran out before checking iOS/iPadOS apps, Microsoft Store apps, Reddit threads (r/DJs, r/musichoarder, r/flac), and the full pages of Spectro, WaxCheck, Taxonomy DJ and Crate Cleaner. An earlier search found no fake-lossless checker in the Mac App Store, but that is weak negative evidence.
- Fabl, VerifAI and Music Library Doctor (named on the WaxCheck comparison page) could not be identified.
- Some projects were found by name only, with no verified description: audiocheckr ([Codeberg](https://codeberg.org/abksh/audiocheckr)), checkflac, auris and drcheck. The same applies to the DJ TechTools forum thread "I stop playing fake WAVs at gigs…" ([link](https://forum.djtechtools.com/t/i-stop-playing-fake-wavs-at-gigs-heres-how-to-audit-your-entire-library-in-minutes/154703)).
- Spek's last release date and licence were not verified in this session. A Spectro-side listing claims Spek has not been updated since 2023.
- Licences of LAC, auCDtect, Losselot, choon, penthy, FLAD and Lossprint were not verified.

## Q2. How does each tool describe its detection, which verdict labels does it show, and how does it express confidence?

### Takeaway
Most commercial tools still rely on spectral-cutoff analysis and differ mainly in how they word the verdict. The designs range from FtF's "real bitrate vs. labelled bitrate" and Spectro's three-state LOSSLESS/MEDIUM/FAKE, to point-scored bands (Losselot, FLAC Detective), auCDtect-style "probability %" and choon's evidence-gated wording. FC's codec-lattice method is the most conservative evidence standard in the field. What FC lacks is a unified, plain-language top-level verdict with a grey zone.

### Cited Findings
- **FtF**:
  - Computes an "actual bitrate" and flags mismatches with the labelled bitrate — [heise](https://www.heise.de/download/product/fakin_thefunk_).
  - Example rule: a file claiming 320 kbps with nothing above 17 kHz is marked as fake. The vendor describes "tolerant analysis of the peak frequencies to reduce the number of false positives" — [Digital DJ Tips 2017](https://www.digitaldjtips.com/exclusive-fakin-the-funk-app-weeds-out-crap-music-files/).
  - The developer says it does not claim to detect the exact bitrate, mainly looks for frequency cutoffs, and calls it a "preselection tool". This is a developer statement reproduced in the [Hydrogenaudio FtF announcement thread](https://hydrogenaudio.org/index.php/topic,113798.0.html) and on download listings such as [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml); the exact page is uncertain.
  - Its own site claims audio "optimizers" such as Platinum Notes cannot fool it — [WaxCheck comparison](https://waxcheck.app/en/compare/).
  - It can reveal a WAV upsampled from a lower-quality source — [Digital DJ Tips 2022](https://www.digitaldjtips.com/fakin-the-funk-returns-for-mac/).
  - ~~[FC: gap] FC gives no estimate of the source bitrate.~~ **Done (Est. bitrate for every file, 25.12, `b3983dd`, PR #44).**
- **Spectro**: cutoff-based ("the frequency cutoff that upconversion can't hide") — [Product Hunt](https://www.producthunt.com/products/spectro). Verdicts and confidence, per the developer's listings and post ([AlternativeTo](https://alternativeto.net/software/spectro--fake-lossless-detector/about/); [DEV](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46)):
  - FAKE means a hard cutoff typical of MP3/AAC in a lossless container.
  - MEDIUM is a grey zone, often 256–320 kbps lossy.
  - Ambiguous cases (256 kbps CBR vs. high-quality VBR) are marked MEDIUM rather than forced to LOSSLESS.

  [FC: partial] FC hedges per detection, but has no single grey-zone verdict.
- **Audio Fake Detector PRO**:
  - Splits each file into segments and decides by majority vote on the spectral "wall" (cutoff) — [project page](https://alessandrocomito.github.io/audiofakedetectorpro/).
  - v5.4 rules: a bitrate below 170 kbps acts as a pre-filter; lossy formats (MP3, M4A, AAC, OGG, Opus, WMA) with a hard cutoff at or below 16.5 kHz are flagged — [VideoHelp](https://forum.videohelp.com/threads/420390-Audio-Fake-Detector-PRO).
  - ~~[FC: gap] for lossy-file checks.~~ **Done (⚠ on Est. bitrate, 25.12, PR #44).** [FC: partial] for segment voting: FC's lattice score pools frames, but no per-segment UI exists.
- **AudioAuditor**: looks for "frequency cutoffs and encoding artifacts", plus an MQA-signature check — [AIMusicPreneur](https://www.aimusicpreneur.com/ai-tools/audioauditor/); [Bedroom Producers Blog](https://bedroomproducersblog.com/2026/07/28/audioauditor/). [FC: gap] MQA.
- **Lossless Audio Checker**: dedicated tests for upsampling, upscaling and transcoding (AAC only in the early version). The authors' validation reported 100% for upscaling and transcoding and 91.3% for upsampling — [AES 17972](https://www.aes.org/e-lib/browse.cfm?elib=17972). Users quote its verdicts as "Clean" and "upsampled" — [Hydrogenaudio](https://hydrogenaudio.org/index.php/topic,112815.0.html). [FC: covered] FC implements the same family of tests, plus MP3.
- **auCDtect / AudioChecker / TAU**:
  - Verdict sentence: "Conclusion: This track looks like MPEG with probability 95%", mirrored by "looks like CDDA" — [Hydrogenaudio](https://hydrogenaudio.org/index.php/topic,70352.0.html).
  - A Hydrogenaudio reply explains the percentage as an estimate of how likely the file is not a lossy transcode — Hydrogenaudio threads [70352](https://hydrogenaudio.org/index.php/topic,70352.0.html) / [82179](https://hydrogenaudio.org/index.php/topic,82179.0.html) (the exact thread is uncertain).
  - TAU shows the status CDDA or MPEG — [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Tau-Analyzer.shtml).
- **Losselot**:
  - Score 0–100, in three bands: CLEAN (0–34, "looks like genuine lossless"), SUSPECT (35–64, "worth investigating") and TRANSCODE (65–100, "almost certainly from a lossy source").
  - Named rules add or subtract points, for example cfcc_cliff +25, decorrelation_spike +15 and lofi_safe_natural_rolloff −15.
  - Also reads LAME encoder metadata such as the lowpass value and runs FFT analysis.
  - Source: [Losselot docs](https://notactuallytreyanastasio.github.io/losselot/audio-analysis).
- **FLAC Detective**:
  - Point rules, for example +50 for an MP3 spectral signature, +15 for a cutoff near 19.5 kHz and −10 as "high-variance protection". Also a multi-segment consistency check and a cassette-detection rule that protects analog sources — [technical details](https://guillain-rdcde.github.io/FLAC_Detective/technical-details.html).
  - Getting-started guide: a score out of 150 with bands 0–30 (passes), 31–54 (borderline, verify manually) and 55–85 (strong signs of a transcode); an example shows "72/150 SUSPICIOUS" — [Getting started](https://guillain-rdcde.github.io/FLAC_Detective/getting-started.html).
  - Another summary gives the bands as AUTHENTIC (≤30), WARNING (31–60), SUSPICIOUS (61–85) and FAKE_CERTAIN (≥86) — [PyPI 0.12.0](https://pypi.org/project/flac-detective/0.12.0/). The bands differ between versions.
  - Lossy inputs are rejected as "not lossless, replace with a FLAC" — [technical details](https://guillain-rdcde.github.io/FLAC_Detective/technical-details.html).
- **choon** (source: [docs.rs choon 0.2.0](https://docs.rs/crate/choon/0.2.0)):
  - A transcode verdict requires a spectral grid: "Only a grid makes a lossless file a likely transcode; a cutoff that reads as lossy without one makes it possibly lossy".
  - Its CLI results include "consistent", "possibly lossy", "inconclusive", "likely transcode" and "mixed sources".
  - Every threshold is data read from a profile file.

  [FC: partial] FC already refuses cutoff-only verdicts, but has no "possibly lossy", "inconclusive" or "mixed sources" vocabulary.
- **ML detectors**:
  - penthy: spectrogram CNN, genuine vs. MP3-transcoded — [GitHub](https://github.com/gioypi/penthy).
  - FLAD: multi-class (lossless, AAC, MP3, Opus), using only the 2.4–20 kHz band — [GitHub](https://github.com/Sg4Dylan/FLAD).
  - Lossprint: probability that the file was previously lossy-encoded — [Hugging Face](https://huggingface.co/maxdj/lossprint).

  [FC: gap] FC has no ML second opinion, and no Opus or Vorbis source identification.
- **Web checkers**: spectrum-based. "Spectrum stops dead at 22.05 kHz … with empty space above" is given as the upsampling signature — [theaudiostuff](https://theaudiostuff.com/tools/hires-audio-checker.md).
- **FC's own wording** (local `README.md`): Upscaling is a binary "Upscaled" verdict with "Real bits ≈16-bit". Upsampling says "Possible upsampling". Transcoding is a lattice score with a verdict; the old "Transcoded?" cutoff verdict was removed. The CLI diagnostic reports the likelihood, the winning alignment and the per-channel MP3 scores.

### Inferences
- There are three ways to express confidence: (a) a numeric probability or score (auCDtect, Losselot, FLAC Detective); (b) discrete grey-zone states (Spectro MEDIUM, choon "inconclusive" or "possibly lossy"); (c) an implicit estimated bitrate (FtF). FC can combine (b) with an expandable "why" (rule- or evidence-level) without inventing false precision.
- choon's evidence-gating ("likely transcode" only with codec-grid evidence; "possibly lossy" for a cutoff alone) is the same philosophy as FC's lattice method. FC could add an informational, non-accusatory "possibly lossy (cutoff only)" flag. That would give DJs FtF-style screening while keeping lattice evidence as the only basis for a real verdict.
- Accusatory labels ("FAKE", "FAKE_CERTAIN", "TRANSCODE") are common in DJ tools. FC's hedged style matches what Hydrogenaudio users say about these tools' limits. A consistent four-level vocabulary across all detections could keep that honesty while reading as simply as Spectro, for example: Clean, Inconclusive, Suspicious, Likely fake.

### Gaps
- FtF's exact on-screen verdict labels, colour coding and columns (for example "Fake", "OK" or estimated kbps) could not be verified without its site or screenshots.
- AFD PRO's and WaxCheck's verdict labels were not found.
- The thresholds and verdict bands of FLAC Detective conflict between versions and sources; check its current README before quoting.

## Q3. How do these tools handle large libraries (speed, multiple cores, resumable scans, caching, incremental rescans, watch folders)?

### Takeaway
Multi-threaded batch scanning is standard. The more advanced library features are rare and scattered: resume after interruption (AFD PRO), rechecking only changed files (the "lac" wrapper), "measure once, re-read under new thresholds" (choon), and library awareness (Crate Cleaner and Serato). No tool was found with watch folders. FC covers parallelism but not persistence.

### Cited Findings
- FtF:
  - Multi-threaded, automated batch processing — [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml).
  - "Quickly and automatically" analyzes music imported from internal or connected drives — [DJ TechTools 2018](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility/).
  - No evidence found of a results database, incremental rescans or watch folders.
- AFD PRO v6.0 "added resume support: on next launch, if an interrupted session is found for the same folder…" — [VideoHelp](https://forum.videohelp.com/threads/420390-Audio-Fake-Detector-PRO). ~~[FC: gap]~~ **Partly done** (adding the folder again analyzes only the remaining files; not across sessions).
- The "lac" Rust wrapper around Lossless Audio Checker adds per-folder logs and rechecks only changed files — [lib.rs](https://www.lib.rs/crates/lac). [FC: gap] FC has no cache or incremental rescan; JSON reload is a manual substitute.
- choon: "measuring is slow and reading is quick: measure once, read under many thresholds", with thresholds kept in a profile file — [docs.rs](https://docs.rs/crate/choon/0.2.0). [FC: partial] FC's thresholds are tunable in `core/` only. Notes `05-pomysly.md` mention a provenance mechanism in `core/src/provenance.rs`.
- SoundAudit runs transcode analysis with a worker pool (`--workers 4`) — [PyPI](https://pypi.org/project/soundaudit/). WaveCheck runs in parallel and offline — [AlternativeTo](https://alternativeto.net/software/wavecheck/about/). [FC: covered] FC also analyzes in parallel.
- Crate Cleaner checks every track in the Serato library and runs a per-crate "Pre-Gig Check" — [Crate Cleaner](https://cratecleaner.com/compare/fakin-the-funk-alternative/). Spectro imports Rekordbox XML as a scan source — [WaxCheck comparison](https://waxcheck.app/en/compare/). [FC: gap] DJ-library integration.
- Scale anecdotes (self-reported):
  - A DJ scanned 3,400 files with Spectro and found 214 transcodes — [Product Hunt](https://www.producthunt.com/products/spectro).
  - FLAC Detective v0.6.7 reports testing on 817,631 files — [PyPI](https://pypi.org/project/flac-detective/0.6.7/).

### Inferences
- A persistent results database with incremental rescans keyed on path, size, mtime and content hash would put FC ahead of every GUI competitor found. Resume would follow naturally from it, and watch folders on top of it would be unique: nothing comparable was found. Instant re-evaluation under a new sensitivity preset without re-decoding (the choon pattern) also fits FC's measurement-vs-verdict split.

### Gaps
- Benchmarks (files per minute) for FtF, Spectro and the others were not found. Whether FtF or Spectro cache results between sessions is unknown.

## Q4. What exports, reports, playlists or file actions does each tool offer?

### Takeaway
FtF's strength is "act on the fakes": rename, copy, move or recycle them, export the list, save the spectrum image and drag files to a tag editor. AFD PRO adds HTML/CSV/LOG reports, and the Mac challengers add DJ-library sources (Rekordbox XML, Serato crates). No tool was confirmed to write the verdict into tags. FC exports well (CSV, JSON, M3U and PNG spectrograms), but always exports the full list and has no bulk file actions on flagged files.

### Cited Findings
- FtF:
  - Plays back flagged files, views and saves the frequency-spectrum graph, exports the list of fakes as a text file, and renames files automatically — [DJ TechTools 2018](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility/).
  - Renames, copies or moves lower-quality files, or sends them to the recycle bin; drag and drop to Mp3Tag or Explorer — [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml); [PCDJ](https://pcdj.com/batch-detect-the-true-quality-of-your-audio-files/).
  - "Can move or delete fake files for you" — [WaxCheck comparison](https://waxcheck.app/en/compare/).
- AFD PRO v7.7 writes LOG, CSV and HTML reports — [OlderGeeks](https://www.oldergeeks.com/downloads/file.php?id=4938). ~~[FC: gap] HTML report; [FC: planned] in-app report view.~~ **Done (PDF report, PR #41, and the in-app view since 0.12.0; no HTML).**
- AudioChecker writes details to a log file — [AlternativeTo](https://alternativeto.net/software/audiochecker/about).
- Crate Cleaner shows the fakes "in your library and crates", with a per-crate Pre-Gig Check — [Crate Cleaner](https://cratecleaner.com/compare/fakin-the-funk-alternative/). The open-source cratecleaner roadmap mentions moving duplicates instead of deleting them — [awesome.ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fricopella%2Fcratecleaner).
- FLAC Detective is read-only by default and exposes a Python API. Its docs recommend confirming critical cases visually with Spek — [PyPI](https://pypi.org/project/flac-detective/0.12.0/).
- choon's CLI returns exit code 1 when at least one file is a likely transcode or has mixed sources, and 0 otherwise — [docs.rs](https://docs.rs/crate/choon/0.2.0). [FC: partial] FC's CLI documents that an authenticity finding does **not** cause exit code 1; only errors do (local `docs/cli.md`).
- AudioAuditor and SoundAudit identify tracks with AcoustID/MusicBrainz, and SoundAudit also repairs metadata — [AIMusicPreneur](https://www.aimusicpreneur.com/ai-tools/audioauditor/); [PyPI](https://pypi.org/project/soundaudit/). [FC: gap] AcoustID; [FC: covered] MusicBrainz and Discogs text lookup.
- FC today (local `README.md`):
  - CSV, JSON and M3U exports follow the table order, but "every export keeps working off the full list, filtered or not". Rows removed with the trash icon are excluded.
  - Spectrogram PNGs are written to disk; the table supports inline rename.
  - [FC: partial] for "export only fakes" and for file actions. **Update 25.12:** PDF for selected tracks (PR #41); CSV and M3U still use the full list.

### Inferences
- Concrete quick wins:
  - "Export filtered/selected rows" (CSV, M3U, text list of fakes). **Update 25.12:** done for PDF only (PR #41).
  - Opt-in bulk actions on flagged rows: reveal in Finder, copy or move to a "Suspicious" folder, move to Trash, rename with a verdict or estimated-bitrate suffix. **Update 25.12:** reveal in Finder is done (PR #30), the rest is open.
  - ~~Drag rows out of the table to Finder or to a tag editor.~~ **Done (22.12, PR #32).**
  - A self-contained HTML report that is easy to share.
- Writing the verdict to an opt-in tag (for example COMMENT or a custom field), which DJ software can show as a column, appears unclaimed by competitors. It modifies files, so it must be explicit and reversible.

### Gaps
- Whether FtF writes results to tags, exports CSV or exports playlists (M3U) of fakes was not confirmed.
- Spectro's and WaxCheck's export options are unknown.

## Q5. Which features make Fakin' The Funk popular with DJs, and what do its users dislike?

### Takeaway
FtF won DJs by answering one DJ question ("is this 320 really a 320?") over whole drives, cheaply, with a built-in player, spectrum view and file actions. It also had early, sustained DJ-press coverage and a claim of robustness against Platinum Notes. Its weak points are the 100-fake cap of the free tier, a Mac gap from 2019 to 2022, no DJ-library awareness, approximate cutoff-based estimates that its own developer calls a "preselection", and no release found after March 2024.

### Cited Findings
- Popularity drivers:
  - DJ-press coverage — [Digital DJ Tips 2017](https://www.digitaldjtips.com/exclusive-fakin-the-funk-app-weeds-out-crap-music-files/); [DJ TechTools 2018](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility/); [Skilz DJ Academy 2018](https://www.skilzdjacademy.com/post/2018/02/15/your-dj-music-collection-may-be-infected-with-tracks-that-lie-about-their-bitrate); [Ghost Production, "Check Fake 320s"](https://theghostproduction.com/fakin-the-funk-fake-320s-dj-set/); [Digital DJ Tips 2022](https://www.digitaldjtips.com/fakin-the-funk-returns-for-mac/).
  - Fast, automatic batch over internal or connected drives, with playback, a spectrum view and an export of fakes — [DJ TechTools 2018](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility/).
  - A simple rule ("320 kbps with nothing above 17 kHz is fake") and a low-false-positive claim — [Digital DJ Tips 2017](https://www.digitaldjtips.com/exclusive-fakin-the-funk-app-weeds-out-crap-music-files/).
  - The claim that Platinum Notes (common among DJs) cannot fool it — [WaxCheck comparison](https://waxcheck.app/en/compare/).
  - A low price: a free tier plus a €15.99 one-time unlock — [heise](https://www.heise.de/download/product/fakin_thefunk_).
- Complaints and limits:
  - Free version capped at 100 detected fakes — [heise](https://www.heise.de/download/product/fakin_thefunk_). Competitors market "no file limit" — [Taxonomy DJ](https://taxonomydj.com/en/blog/fakin-the-funk-alternative/).
  - Not Serato-aware; works only on files and folders you pick (competitor's claim) — [Crate Cleaner](https://cratecleaner.com/compare/fakin-the-funk-alternative/).
  - Unusable on macOS Catalina and later until the 2022 Mac return — [Digital DJ Tips 2022](https://www.digitaldjtips.com/fakin-the-funk-returns-for-mac/).
  - A Hydrogenaudio user: "can't say if a file is uncompressed wav or mp3 320 kbps". The developer notes that Fraunhofer-encoded files often show no clear cutoff and that the tool is a preselection — [Hydrogenaudio](https://hydrogenaudio.org/index.php/topic,113798.0.html).
- DJs still ask in forums how to judge unknown files, and a DJ forum user reported a 256 kbps file in a 320 kbps wrapper being flagged as fake — [VirtualDJ forum](https://www.virtualdj.com/forums/215750/General_Discussion/How_to_judge_the_quality_of_an_unknown_file.html?page=2); [DJ TechTools forum](https://forum.djtechtools.com/t/does-the-bitrate-lie/74786).

### Inferences
- DJs value three things above all: one clear answer per track, scanning the whole collection (ideally straight from Rekordbox, Serato or Traktor), and doing something with the fakes immediately (delete, move, mark, re-buy). FC could serve DJs with a "DJ mode" that combines a summary verdict, library or playlist import, a pre-gig check and bulk actions, without diluting its audiophile depth.
- FtF's apparent slow cadence (6.0 in March 2024, nothing newer found) and the free-tier cap are the openings the 2025–2026 Mac challengers target. FC's free, unlimited, open-source model already beats that pitch on price.

### Gaps
- No Reddit or Hydrogenaudio threads collecting FtF user complaints (UI, speed, crashes on Apple Silicon, false positives) were retrieved; Reddit searches returned nothing relevant before the budget ran out.
- Whether FtF reads Rekordbox, Serato, Traktor, Engine DJ or Apple Music libraries and playlists is unconfirmed. Only a competitor's statement suggests it does not read Serato.

## Q6. Which weaknesses or false-positive patterns are documented for each tool?

### Takeaway
Cutoff-based tools misjudge dark, acoustic, old or lo-fi masters and high-bitrate lossy sources (256–320 kbps, Fraunhofer), and audio "optimizers" or spectral "enhancement" can fool them. The classics miss lossyWAV and WavPack-lossy material and produce false "upsampled" verdicts. ML detectors do not generalise to unseen codec settings. Published accuracy numbers are almost all self-reported. FC documents its own limits openly, which is a credibility asset, but it has no public benchmark either.

### Cited Findings
- Dark and lo-fi masters: tools add protective rules, such as Losselot's lofi_safe_natural_rolloff (−15) — [Losselot](https://notactuallytreyanastasio.github.io/losselot/audio-analysis) — and FLAC Detective's cassette rule and high-variance protection — [FLAC Detective](https://guillain-rdcde.github.io/FLAC_Detective/technical-details.html). [FC: covered by design] FC's README explains why it dropped the cutoff verdict for this exact reason (local `README.md`).
- High-bitrate lossy files: FtF's developer says Fraunhofer files often show no clear cutoff — [Hydrogenaudio](https://hydrogenaudio.org/index.php/topic,113798.0.html). Spectro marks 256 kbps CBR versus VBR cases as MEDIUM — [DEV](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46).
- Audio "optimizers": Spectro admits that Platinum Notes-processed lossless files can be misclassified — [DEV](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46). FtF claims immunity — [WaxCheck](https://waxcheck.app/en/compare/).
- Spectrograms can be manipulated to look "full", so a clean spectrogram is not proof — [Mp3tag Community](https://community.mp3tag.de/t/17591/1); [Head-Fi](https://www.head-fi.org/threads/fake-flac-identification.826737/page-2); [Audacity forum](https://forum.audacityteam.org/t/checking-for-fake-flac-files/60010).
- Lossless Audio Checker:
  - Flagged WAVs made from Red Book FLACs as upsampled.
  - Reported MP3-to-FLAC files processed with lossyFLAC as "clean".
  - Missed MP3 transcodes; replies say MP3 detection was a work in progress and that LAC was not designed for it.
  - Sources: [Hydrogenaudio 112815](https://hydrogenaudio.org/index.php/topic,112815.0.html); [Hydrogenaudio 115787](https://hydrogenaudio.org/index.php/topic,115787.0.html).
- AudioChecker/auCDtect:
  - Saw WavPack-lossy files as pure lossless; the developer blamed the auCDtect engine — [Hydrogenaudio](https://hydrogenaud.io/index.php/topic,80602.0.html).
  - Low high-frequency content can fool auCDtect — [VideoHelp](https://forum.videohelp.com/showthread.php?p=2607906).
  - The author of an auCDtect wrapper GUI treats its results as "an indicator rather than a definitive verdict" — VideoHelp forum ([post](https://forum.videohelp.com/showthread.php?p=2807672); the exact post is uncertain).
- AFD PRO v6.0 was flagged by 2–3 antivirus engines; the count is disputed in the thread — [VideoHelp](https://forum.videohelp.com/threads/420390-Audio-Fake-Detector-PRO).
- ML generalisation: performance degrades severely on codec parameters unseen in training — [arXiv 2407.21545](https://arxiv.org/abs/2407.21545). penthy notes that genuine songs lacking high frequencies are the typical misclassification — [GitHub](https://github.com/gioypi/penthy). FLAC Detective's ML reports a balanced accuracy of 0.834 — [PyPI](https://pypi.org/project/flac-detective/0.12.0/).
- Self-reported accuracy varies by version: FLAC Detective v0.6.2 reports a 79.2% authentic rate with under 0.5% false positives, and v0.6.7 an 89.1% authentic rate on 817,631 files — [PyPI 0.6.2](https://pypi.org/project/flac-detective/0.6.2/); [PyPI 0.6.7](https://pypi.org/project/flac-detective/0.6.7/). LAC reports 100/100/91.3% on its own corpus — [AES](https://www.aes.org/e-lib/browse.cfm?elib=17972).
- Hi-res: a bit-depth test alone is weak, because a 16/44.1 file converted to 96 kHz and back to 24/44.1 is undetectable. Dither and normalisation also blur the evidence. The quote came from a forum discussion; the exact thread is uncertain between [Hydrogenaudio](https://hydrogenaudio.org/index.php?msg=992267) and [Roon Community](https://community.roonlabs.com/t/hi-rez-foolishness/125782.md?page=3).
- FC's own documented limits (local `README.md`):
  - Transcoding calibration is "preliminary", and a pure lossless 24-bit sine can cross the AAC threshold.
  - Low-pass-filtered native hi-res recordings can trigger "Possible upsampling".
  - A negative upscaling result does not prove native resolution.

### Inferences
- An open, reproducible benchmark corpus with published false-positive and false-negative rates per detector would make FC more credible than any competitor, none of which publishes independent numbers. It would also give the maintainer a validation harness for new detectors (bitrate estimation, Opus/Vorbis, ML).
- Test fixtures for known traps would turn competitors' weaknesses into documented FC behaviour: Platinum Notes-processed files, lossyWAV/lossyFLAC, WavPack hybrid lossy, high-bitrate Fraunhofer MP3, 256-in-320 wrappers, and dark analog masters.

### Gaps
- No independent, third-party accuracy comparison of FtF, Spectro, LAC or the ML tools was found.

## Q7. Gap matrix: concrete features and UX ideas that FlacCompagnon lacks or could do better

### Takeaway
FC already leads on detection depth, honesty, breadth of measurements, offline use, price and openness. The gaps are mostly workflow and UX: a single verdict with a grey zone and a "why" panel, acting on the fakes, a results library, DJ-library import, and lossy-file and source-bitrate checks. These are exactly the axes on which FtF and the Mac challengers compete.

### Cited Findings

| # | Idea | Seen in | FC status | Note |
| --- | --- | --- | --- | --- |
| 1 | Estimated source bitrate ("real bitrate ~128 kbps") | FtF [heise](https://www.heise.de/download/product/fakin_thefunk_); research [EUSIPCO 2018](https://new.eurasip.org/Proceedings/Eusipco/Eusipco2018/papers/1570436395.pdf), [arXiv 2609.14916](https://arxiv.org/pdf/2609.14916) | **gap** | FtF's headline feature; needs research and validation |
| 2 | True-bitrate check of lossy files (fake 320 MP3/AAC/OGG/Opus/WMA) | FtF [DDJT 2017](https://www.digitaldjtips.com/exclusive-fakin-the-funk-app-weeds-out-crap-music-files/); AFD PRO [VideoHelp](https://forum.videohelp.com/threads/420390-Audio-Fake-Detector-PRO) | **gap** | Biggest DJ demand |
| 3 | Source-codec identification incl. Opus/Vorbis | FLAD [GitHub](https://github.com/Sg4Dylan/FLAD) | **partial** (AAC + MP3 only) | |
| 4 | One summary verdict with a grey zone | Spectro [AlternativeTo](https://alternativeto.net/software/spectro--fake-lossless-detector/about/); Losselot [docs](https://notactuallytreyanastasio.github.io/losselot/audio-analysis); FLAC Detective [docs](https://guillain-rdcde.github.io/FLAC_Detective/getting-started.html) | **partial** (idea #9 in `05-pomysly.md`) | Needs the maintainer's consent (UI change) |
| 5 | Evidence-gated vocabulary: "possibly lossy" (cutoff only), "inconclusive", "mixed sources" | choon [docs.rs](https://docs.rs/crate/choon/0.2.0) | **partial** | Fits FC's philosophy |
| 6 | Explainable score: per-rule or per-evidence contributions ("Why?" panel) | Losselot; FLAC Detective [tech](https://guillain-rdcde.github.io/FLAC_Detective/technical-details.html) | **partial** (lattice score; CLI diagnostic) | |
| 7 | Calibrated confidence instead of fake-precise % | auCDtect/AudioChecker [HA](https://hydrogenaudio.org/index.php/topic,70352.0.html) | **partial** | Users over-read percentages |
| 8 | Per-segment analysis, majority vote, timeline, "mixed sources" | AFD PRO [project](https://alessandrocomito.github.io/audiofakedetectorpro/); FLAC Detective; choon | **gap** (as UI) | Also album-level consistency |
| 9 | False-positive guards for dark, lo-fi and cassette masters | Losselot; FLAC Detective | **covered** (cutoff is informational) | Strength worth showing in the UI |
| 10 | Encoder-metadata forensics (LAME tag/lowpass, leftover lossy-encoder strings) | Losselot [docs](https://notactuallytreyanastasio.github.io/losselot/audio-analysis) | **partial** (Encoder column) | Flag lossless files that carry lossy-encoder remnants |
| 11 | Optional ML "second opinion" | FLAC Detective [PyPI](https://pypi.org/project/flac-detective/0.12.0/); penthy; FLAD (ONNX); Lossprint | **gap** | Generalisation caveat: [ISMIR 2024](https://arxiv.org/abs/2407.21545) |
| 12 | MQA detection | AudioAuditor [BPB](https://bedroomproducersblog.com/2026/07/28/audioauditor/) | **gap** | |
| 13 | AcoustID fingerprint identification | AudioAuditor; SoundAudit [PyPI](https://pypi.org/project/soundaudit/) | **gap** | |
| 14 | AI-generated-music flag | AudioAuditor (beta, no accuracy published) | **gap** | Low priority, unreliable |
| 15 | Corrupt or unreadable detection across formats | FtF [heise](https://www.heise.de/download/product/fakin_thefunk_) | **partial** (FLAC MD5, decode errors) | Add MP3/AAC frame-integrity checks |
| 16 | Clipping detection | FtF [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml) | **covered** | |
| 17 | Sensitivity presets; instant re-verdict from cached measurements; thresholds in a profile file | choon [docs.rs](https://docs.rs/crate/choon/0.2.0) | **partial** (thresholds tunable in `core/` only) | |
| 18 | Results database plus incremental rescan of changed files | lac wrapper [lib.rs](https://www.lib.rs/crates/lac) | **gap** (idea #7) | |
| 19 | Resume an interrupted scan | AFD PRO v6.0 [VideoHelp](https://forum.videohelp.com/threads/420390-Audio-Fake-Detector-PRO) | **gap** | |
| 20 | Watch folders (auto-check new downloads) | not found anywhere | **gap** | Would be unique |
| 21 | DJ-library sources: Rekordbox XML, Serato crates (Traktor NML, Engine DJ) | Spectro [WaxCheck page](https://waxcheck.app/en/compare/); Crate Cleaner [page](https://cratecleaner.com/compare/fakin-the-funk-alternative/) | **gap** (idea #8) | |
| 22 | "Pre-gig check" of a crate or playlist with a summary card | Crate Cleaner | **gap** | Could start with M3U import |
| 23 | Bulk actions on flagged files: move, copy, Trash, rename with a suffix | FtF [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml); [WaxCheck](https://waxcheck.app/en/compare/) | **partial** (inline rename; row removal only) | Opt-in and reversible |
| 24 | Export only filtered or flagged rows (list or M3U of fakes) | FtF [DJTT](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility/) | **partial** (exports always the full list) | Quick win |
| 25 | Shareable HTML report | AFD PRO [OlderGeeks](https://www.oldergeeks.com/downloads/file.php?id=4938) | **gap** / in-app report **planned** | |
| 26 | Save spectrum image | FtF [DJTT](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility/) | **covered** (PNG) | |
| 27 | Spectrum view next to the verdict, in the app | FtF [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml) | **planned** | |
| 28 | Drag rows out to a tag editor or file manager | FtF (Mp3Tag/Explorer) [Softpedia](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Fakin-The-Funk.shtml) | **gap** (not documented) | |
| 29 | Opt-in tag with the verdict (COMMENT or a custom field) for DJ software | not found in any tool | **gap** | Unclaimed niche |
| 30 | CLI non-zero exit on findings | choon [docs.rs](https://docs.rs/crate/choon/0.2.0) | **partial** (exit 1 only on errors) | Add an opt-in flag, e.g. `--fail-on` |
| 31 | Explicit "read-only, never modifies files" promise | FLAC Detective; WaveCheck [AlternativeTo](https://alternativeto.net/software/wavecheck/about/) | **covered** in practice | State it in the UI and on the site |
| 32 | Free and unlimited | Taxonomy DJ [blog](https://taxonomydj.com/en/blog/fakin-the-funk-alternative/) vs FtF 100-fake cap, Spectro 100-file trial | **covered** | Marketing point |
| 33 | Offline, no uploads | Spectro [DEV](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46); WaveCheck; web checkers | **covered** | |
| 34 | In-browser demo with local processing | theaudiostuff; Timbrica; BPMScan; SoniqTools | **gap** | E.g. a WebAssembly (WASM) build of `core` on the project site |
| 35 | Signed and notarized macOS build | (paid Mac competitors; their distribution channel was not verified) | **gap** (FC builds are unsigned, Gatekeeper warns) | Matters for a "beautiful Mac app" |
| 36 | Hi-res purchase verification | MusicScope [WBF](https://whatsbestforum.com/goto/post?id=316438); [Headphonesty](https://www.headphonesty.com/2025/06/audio-files-upsampled-cds-higher-price-tag/) | **covered** (Upscaling, Upsampling, badges) | Make it a guided flow |
| 37 | PCM-sourced fake-DSD detection | no competitor found | **covered**, unique | |
| 38 | Honest comparison page ("FlacCompagnon vs FtF/Spectro/Spek") | Spectro, WaxCheck, Taxonomy DJ, Crate Cleaner all publish one | **gap** (site) | |
| 39 | Public benchmark corpus with FP/FN rates | none independent ([AES](https://www.aes.org/e-lib/browse.cfm?elib=17972) self-validation only) | **gap** | Trust differentiator |

### Inferences
- **Quick wins.** These are UI or workflow work, with no new detection science:
  - export of filtered or flagged rows (#24)
  - drag-out to Finder (#28)
  - opt-in bulk move/copy/Trash/rename (#23)
  - a "why" panel built on existing scores (#6)
  - consistent hedged verdict vocabulary (#5)
  - a CLI `--fail-on` flag (#30)
  - stating the read-only guarantee (#31)
  - a comparison page (#38)
  - Platinum Notes, lossyWAV and WavPack-hybrid test fixtures (from Q6)
- **Medium.**
  - results database with incremental rescan and resume (#18, #19), then watch folders (#20)
  - sensitivity presets with instant re-verdict (#17)
  - M3U, Rekordbox XML and Serato crate import with a "pre-gig check" summary (#21, #22)
  - album-level consistency card (#8)
  - encoder-metadata forensics (#10)
  - MP3/AAC integrity (#15)
  - HTML report (#25)
  - notarized macOS build (#35)
- **Big bets** (research, needing the maintainer's decision):
  - estimated source bitrate (#1)
  - lossy-file true-bitrate check (#2)
  - Opus/Vorbis/WMA sources (#3)
  - optional ML second opinion (#11)
  - MQA (#12)
  - AcoustID (#13)
  - an in-browser WASM demo (#34)
  - a public benchmark (#39)
- **Design direction:**
  - Default to Spectro's "drop a folder, get one badge per track" simplicity.
  - Expand to FC's full evidence (spectrogram, lattice score, bit-depth grid, MD5) on demand.
  - Keep FC's honest grey-zone wording.
  - This combines FtF's speed with the credibility of the academic LAC lineage. Several items overlap with ideas already in `05-pomysly.md` (#4, #5, #7, #8, #9), and the in-app spectrogram and report are already planned by the maintainer.

### Gaps
- Visual design (colour schemes, layout, verdict badges) of FtF, Spectro and WaxCheck could not be compared, because screenshots and official pages were not accessible in this session.
- Feasibility of #1, #2 and #3 inside FC's lattice method is a research question for the maintainer, not something the sources answer.
