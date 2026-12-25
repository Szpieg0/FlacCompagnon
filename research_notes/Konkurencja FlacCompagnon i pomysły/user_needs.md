# User needs, complaints and wishes around fake-lossless detectors and spectrogram tools (community perspective, as of December 2026)

Method note. Reddit, the DJ TechTools forum, Digital DJ Tips, the Engine DJ and Roon communities and dev.to could not be opened directly from this session (hosts blocked by the session's network settings). GitHub issue trackers were not reachable either. The shared web-search budget ran out after about 35 queries. Items marked "(search summary)" rest on the search engine's summary of the linked page, not on a full read, and any quote in them is as reported there. Items marked "(title only)" use only the thread title as evidence of a need. No other project's source code was opened. FlacCompagnon is abbreviated FC. Coverage tags compare against FC v0.11.0 as described by the coordinator: [FC: covered], [FC: partial], [FC: planned], [FC: gap].

## 1. What jobs are users trying to do?

### Takeaway
Six recurring jobs show up:
1. Screening incoming files (Soulseek, purchases, DJ intake folders) before they enter a library or get converted.
2. Vetting a DJ library before gigs, mostly for "fake 320" MP3s and "fake WAVs".
3. Checking bought or streamed hi-res for upsampling or padded bit depth, often to get a replacement.
4. Validating CD rips and the integrity of a large archive over time.
5. Deciding which copy or mastering to keep (duplicates, DR comparisons, null tests).
6. Professionals checking files that clients supply.

FC already covers jobs 1–3 for lossless files and part of job 4. The DJ-specific check of lossy files, duplicate and version decisions, and AccurateRip/CTDB verification are gaps.

### Cited Findings
**Job A: screening downloads and intake folders**
- A July 2025 blog post describes a Soulseek FLAC labelled 16-bit/44.1 kHz. Spek showed a sharp cutoff around 16 kHz, which the author read as a lossy source. The same source describes checking the spectrogram first and converting only once the file is confirmed lossless (search summary). — [miseryconfusion blog, 2025-07-09](https://miseryconfusion.pages.dev/blog/2025/07/09/dont-get-fooled-by-fake-lossless-files-again)
- Soulseek files come from individual users and may be mislabelled, contain fake audio or hide malware, so users check extension, size and format before downloading (search summary). — [NoteBurner Soulseek review](https://www.noteburner.com/topic-tips/soulseek-review.html)
- The Soulseek community has long asked "How can I ensure I get good quality mp3's when downloading?" (title only, undated). — [soulseek-discussion group](https://groups.google.com/g/soulseek-discussion/c/tUeRwnGQCRA)
- In r/musichoarder (March 2025), a user whose file passed Fakin' The Funk (FtF) asked whether it could still be fake. Passing a check is not felt to be proof (search summary). — [r/musichoarder thread via mirror, 2025-03-31](https://reddit.birdcat.cafe/r/musichoarder/comments/1jod1ib/questions_about_fake_lossless_files/mkqzvxo/?context=3)
- One DJ-oriented guide suggests scanning intake folders with FtF before importing into Rekordbox (search summary). — [The Ghost Production: Fakin' the Funk, check fake 320s](https://theghostproduction.com/fakin-the-funk-fake-320s-dj-set/)

**Job B: vetting a DJ library before gigs**
- DJ TechTools forum thread title: "I stop playing fake WAVs at gigs, here's how to audit your entire library in minutes" (title only). A search summary links a DJ forum post using Spectro-style verdicts ("Lossless, Transcoded, or Lossy") to this context, so it may be promotional (unverified). — [DJ TechTools forum](https://forum.djtechtools.com/t/i-stop-playing-fake-wavs-at-gigs-heres-how-to-audit-your-entire-library-in-minutes/154703)
- DJ forum posters say the most common lossy transcode is a low-bitrate file converted to 320 kbps. They also say software detection of "hidden" low-quality tracks "isn't necessarily going to be accurate" (search summary; exact thread not pinned). — [DJ TechTools forum: Audio Quality Check?](https://forum.djtechtools.com/t/audio-quality-check/70514); [Serato forum discussion](https://serato.com/forum/discussion/2106919)
- The Ghost Production guide makes four points (search summary):
  - A hard stop at 16 kHz means a file is "probably not a real 320 kbps MP3".
  - Re-exporting a bad MP3 as 320 kbps or WAV "does not restore missing audio".
  - Rekordbox imports a fake 320 "without complaint".
  - Borderline files still need human inspection.
  — [The Ghost Production](https://theghostproduction.com/fakin-the-funk-fake-320s-dj-set/)
- A 2018 DJ TechTools review says you could trust your ears, but software is faster for large libraries. FtF colour-codes results as fake, OK, unreadable or corrupted. — [DJ TechTools review, 2018-01-30](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility)
- The Telos Alliance blog says FtF checks up to 1,000 files in 40 seconds on a fast CPU (search summary). — [Telos Alliance: Cleaning up your audio library](https://blogs.telosalliance.com/cleaning-up-your-audio-library)
- Library clean-up is an ongoing DJ chore. Examples are an Engine DJ thread "The great MP3 DJ library tidy up 2024" (title only) and a stream of small hygiene tools: rekordbox-library-fixer, sanitune (lists or deletes tracks below a bitrate rule) and DJ Digger. — [Engine DJ community](https://community.enginedj.com/t/the-great-mp3-dj-library-tidy-up-2024/55179); [rekordbox-library-fixer README](https://github.com/koraysels/rekordbox-library-fixer); [sanitune](https://pypi.org/project/sanitune/); [dj-digger](https://pypi.org/project/dj-digger/)

**Job C: checking bought or streamed hi-res**
- In a Roon Community thread, a buyer found a "mixed bag" among recent 24/192 purchases. Some tracks had a sharp energy drop above 22.05 kHz, which suggests upsampling. The buyer called selling upsampled Redbook as hi-res deceptive, mainly with older material. A reply says Audirvana can flag suspect files (search summary). — [Roon Community](https://community.roonlabs.com/t/tidal-qobuz-hi-res-track-vs-a-44-16-track-upsampled-in-roon/248827)
- Early HDtracks customers flagged many upsampled files, and HDtracks removed and replaced many of them. Complaints backed by evidence lead to action (search summary). — [Headphonesty, June 2025](https://www.headphonesty.com/2025/06/audio-files-upsampled-cds-higher-price-tag/)
- Canonical older case from February 2015: the 24-bit Qobuz edition of Dylan's *Shadows in the Night* measured essentially identical to the 16-bit CD, yet cost a roughly 30% premium (search summary). — [Archimago](https://archimago.blogspot.com/2015/02/measurements-bob-dylans-shadows-in.html)
- On a high-end forum, a poster arguing over whether an ECM 96/24 release was upsampled insisted that "a statement on an internet forum" needs data behind it (search summary). — [WhatsBestForum](https://www.whatsbestforum.com/threads/anuar-brahem.10083/page-2)
- Qobuz says its 24-bit albums come directly from labels and are not re-encoded from SACD. Users still check for themselves (search summary). — [Qobuz 24-bit page](https://www.qobuz.com/dk-en/quality/HD-24-bit/download-streaming-albums/page/48)
- Head-Fi has standing threads on this job: "Official high-res download not high-res" and "How to tell fake FLAC 96/24 vs true 96/24". — [Head-Fi](https://www.head-fi.org/threads/official-high-res-download-not-high-res.733174/page-2); [Head-Fi](https://www.head-fi.org/threads/how-to-tell-fake-flac-96-24-vs-true-96-24-flac.926512/)
- A related job is testing whether streaming "lossless" is real. What Hi-Fi ran a "Tidal is definitely lossless" piece, and r/TIdaL users run DeltaWave null tests (search summary). — [What Hi-Fi](https://www.whathifi.com/features/tidal-is-definitely-lossless-and-my-mate-can-prove-it); [r/TIdaL via mirror](https://libreddit.0x0c.link/r/TIdaL/comments/1fqtt10/the_true_difference_between_cd_quality_and_hires)

**Job D: validating CD rips and keeping an archive intact**
- Verifying existing rips with CUETools has limits (search summary, forum posts, partly older):
  - It needs the whole disc.
  - Hidden Track One Audio is not verified.
  - One user estimates 10–20% of rips won't verify without the original cue because of pregaps.
  - One user says verify mode writes no log file.
  - It reportedly cannot check across pressings with AccurateRip v2, which dBpoweramp and PerfectTUNES can.
  — [dBpoweramp forum: verifying existing rips](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/23165-verifying-existing-rips); [CUETools Database wiki](https://cue.tools/wiki/CTDB)
- Users hit contradictory verifiers ("dBpoweramp says files are accurate, CUETools says they aren't"). They also want to fix legacy archives ("How to fix an old mistake: lots of old inaccurate rips") (titles). — [dBpoweramp forum 38155](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/38155-dbpoweramp-says-files-are-accurate-cuetools-says-they-aren-t); [dBpoweramp forum 43015](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/43015-how-to-fix-an-old-mistake-lots-of-old-inaccurate-rips?p=287059)
- Whole-library integrity checks are a recurring request (search summary):
  - A MetaBrainz forum user asked for "a program to analyze flac, wav and MP3 music files for corruption". The answer was to script `flac -t` over everything.
  - foobar2000's "Verify integrity" and FLAC Frontend are named as GUI options.
  - checkflac (CLI) scans directories in parallel and reports statistics.
  - SnapRAID or ZFS scrubs are recommended for detecting and repairing bit rot.
  — [MetaBrainz forum](https://community.metabrainz.org/t/is-there-a-program-to-analyze-flac-wav-and-mp3-music-files-for-corruption/757661); [checkflac listing](https://awesome.ecosyste.ms/projects/github.com%2Ftbb98%2Fcheckflac); [flac-tools](https://codeberg.org/radupotop/flac-tools); [Audiophile Style: error checker for FLAC library](https://audiophilestyle.com/forums/topic/63054-error-checker-for-flac-library/); [Roon: bit rot](https://community.roonlabs.com/t/beware-of-potential-data-loss-through-bit-rot/5773)
- Library managers advertise corruption testing as a feature, for example bliss in a 2015 post. — [bliss blog, 2015-03-31](https://blisshq.com/music-library-management-blog/2015/03/31/test-flacs-corruption)

**Job E: deciding which copy or mastering to keep**
- Roon users with libraries of more than 10 TB ask for best practice on finding and deleting duplicates. One thread asks for "automatically showing only the best version" (titles; search summary). — [Roon: >10 TB duplicates](https://community.roonlabs.com/t/best-practice-duplicate-finding-deleting-flac-library-10tb/112557); [Roon: best version](https://community.roonlabs.com/t/duplicates-automatically-showing-only-the-best-version/120979)
- Mac users have asked for a "program to find and remove lower quality music" (older MacRumors thread, title only). — [MacRumors forums](https://forums.macrumors.com/threads/program-to-find-and-remove-lower-quality-music.982025)
- Collectors compare masterings with the Dynamic Range Database and cross-check with Steve Hoffman forum threads and listening reviews (search summary). — [Roon: DR confusion and buying music](https://community.roonlabs.com/t/dynamic-range-confusion-and-what-it-means-when-buying-music/75718); [Head-Fi: importance of the DR database](https://head-fi.org/threads/the-importance-of-the-dynamic-range-database-maximum-score.737277)
- The remaster question is still live in 2026. — [elezea, "Do remasters ever win", 2026-08](https://elezea.com/2026/08/do-remasters-ever-win/); [Headphonesty, "6 ways the DR Database is conning audiophiles", 2026-03](https://www.headphonesty.com/2026/03/dynamic-range-database-audiophiles-buying-wrong-pressings/)
- Audiophiles use DeltaWave null tests to see whether two versions differ. Different masterings confound the comparison: one album had five CD masterings (search summary). — [Audiophile Style: DeltaWave thread](https://audiophilestyle.com/forums/topic/55878-deltawave-null-testing-audio-comparator-beta/page/4/); [Audiophile Style: null test 88/24 vs 44/16](https://audiophilestyle.com/forums/topic/49646-null-test-88224-and-44116/)

**Job F: professionals checking client files**
- A broadcast-audio blog says there is no "automatic plugin" to detect that audio was once an MP3, but spectral analysis can reveal it. It suggests comparing against a clean WAV of the same song, for example with Audacity's Plot Spectrum (search summary). — [Telos Alliance: Ask the Omnia Guy](https://blogs.telosalliance.com/ask-omnia-guy-1)
- A mastering-service blog says converting MP3 to WAV does not restore quality and that a mastering chain amplifies the codec artefacts. It advises telling the engineer where the file came from (search summary). — [bchillmix blog](https://bchillmix.com/blogs/news/should-you-upload-wav-or-mp3-to-an-online-mastering-service)
- Gearspace and VideoHelp have threads on an "Audio Fake Detector PRO" (title only; content not read). — [Gearspace](https://gearspace.com/threads/audio-fake-detector-pro.1463708/); [VideoHelp](https://forum.videohelp.com/threads/420390-Audio-Fake-Detector-PRO)

### Inferences
- **Job A, screening downloads:** [FC: covered] for lossless files (Upscaling/Upsampling/Transcoding at 32/44.1/48 kHz). The gap is workflow rather than detection:
  - An "inbox" or watch-folder mode that analyses new files automatically. [FC: gap]
  - A converter option that skips or flags failed files ("convert only verified"). [FC: gap]
- **Job B, DJ vetting:** "fake WAV/AIFF/FLAC from an MP3/AAC" is covered by the lattice test [FC: covered]. The single most-cited DJ job, a fake 320 MP3 (an MP3 re-encoded from a lower bitrate), ~~is not, because lossy files are not checked for their bitrate. [FC: gap]~~ **Done (⚠ on Est. bitrate, 25.12, PR #44; cases such as 256 → 320 are still missed).**
  - ~~FC also has no estimate of the source bitrate, which DJs read as the answer ("this was ~128 kbps"). [FC: gap]~~ **Done (25.12, `b3983dd`, PR #44).**
  - Speed is adequate thanks to parallel analysis, but rescans start from scratch with no cache. [FC: partial]
- **Job C, hi-res:** [FC: covered] (Upsampling, padded or hidden bit depth, PCM-sourced DSD, Hi-Res/DSD badges). The HDtracks case suggests users need shareable evidence for a refund or replacement request. Today that means CSV/JSON plus PNG spectrograms [FC: partial]. An in-app report is planned [FC: planned]. ~~An exportable one-page evidence sheet (PDF/HTML: verdict, explanation, spectrogram) would close the gap.~~ **Done (PDF report, PR #41).**
- **Job D, rips and integrity:**
  - FLAC MD5, whole-file MD5/CRC32 and comparing EAC log CRCs with current files: [FC: covered].
  - AccurateRip/CTDB verification of existing rips: [FC: gap].
  - Monitoring integrity over time ("did anything change since last month?") needs stored baselines, so it depends on a results cache or database. [FC: gap]
- **Job E, which copy to keep:** duplicate finder and A/B comparison [FC: gap]. DR, LUFS and LRA are measured [FC: partial]; ~~a side-by-side comparison of versions is missing.~~ **Done (22.12, PR #37).**
  - Existing de-duplicators rank copies by format and bitrate, not by authenticity (see section 3). FC's verdicts could be the tie-breaker none of them has.
- **Job F, professionals:** measurements (true peak, LUFS, clipping, DC, phase) [FC: covered]. A quick "drag one file, get one report" path and an evidence export would serve them ~~[FC: partial/planned].~~ **Done (one-file spectrogram, PR #28, and PDF report, PR #41).**

### Gaps
- None of the Reddit, DJ TechTools forum or Digital DJ Tips comment threads could be read in full, so the share of each job and typical library sizes are unknown.
- No survey data on how often users run checks (one-off vs every download vs before every gig) was found.
- No evidence was found on record pools (DJ download services) delivering transcodes, a plausible DJ job that is not covered here.

## 2. Which tools or combinations do users rely on today, and why?

### Takeaway
Almost nobody relies on one tool. The common stack pairs a batch "verdict" tool with a manual spectrogram viewer for visual proof:
- Verdict tools: FtF, auCDtect/fooCDtect, Lossless Audio Checker, and since 2025–2026 Spectro, AudioAuditor and others.
- Spectrogram viewers: Spek, Audacity, Audition, Sonic Visualiser.
- Separate tools then handle integrity (`flac -t`, foobar2000), CD verification (CUETools, dBpoweramp), duplicates (Similarity, SongKong, PerfectTUNES), mastering choice (DR Database, DeltaWave) and tags (Mp3tag).

Users combine tools for three reasons: each covers one job, verdicts are not trusted without a picture, and many tools are tied to one platform. FC already bundles more of this stack than any single competitor found.

### Cited Findings
**Fakin' The Funk (FtF):**
- Pricing and platform (search summary):
  - Full version €15.99 with lifetime updates, or $19.95 for one year.
  - The free version is limited to 100 fake files.
  - The Mac build needs macOS 10.15 or later. A third-party review says it runs on Intel and Arm Macs, and on Linux via PlayOnLinux.
  — [fakinthefunk.net](https://fakinthefunk.net/en/)
- Its features include a built-in spectrum analyser showing the frequency cutoff, a built-in player and optional clipping detection. No playlist import from DJ software was found (search summary). — [fakinthefunk.net](https://fakinthefunk.net/en/)
- AlternativeTo lists version 6.0 (March 2024) but labels FtF "Discontinued", which conflicts with other sources and may be stale. — [AlternativeTo: Fakin' The Funk](https://alternativeto.net/software/fakin-the-funk-/about/)
- A June 2022 headline says FtF "returns for Mac" (title only). — [Digital DJ Tips, 2022-06](https://www.digitaldjtips.com/2022/06/fakin-the-funk-returns-for-mac/)
- In 2017 its makers said it uses a "tolerant analysis of the peak frequencies to reduce the number of false positives". — [Digital DJ Tips, 2017](https://www.digitaldjtips.com/exclusive-fakin-the-funk-app-weeds-out-crap-music-files/)
- A rival vendor's comparison page claims two drawbacks of FtF. Treat both with caution:
  - Its Mac build is not notarized, so macOS warns before it opens.
  - It "stops at the verdict" without cleaning up the library.
  — [WaxCheck comparison page](https://waxcheck.app/en/compare/)

**Spek:**
- Spek is a free viewer with no verdicts. The desktop Spek 0.8.5 for Mac is an Intel build and "has not yet been reported to be native to Apple Silicon". — [Does It ARM: Spek](https://doesitarm.com/app/spek)
- AlternativeTo marks Spek as discontinued (search summary). — [AlternativeTo: Spek](https://alternativeto.net/software/spek/about/)

**Classic pairings:**
- A spectrogram is used alongside auCDtect: "a spectogram (spek is a great program) which is a great way to snuff out the obvious transcodes" (search summary). — [VideoHelp: Check for lossless format](https://forum.videohelp.com/threads/400359-Check-for-lossless-format/page2)
- fooCDtect is a foobar2000 front end for auCDtect. One user reported that it leaves a temporary WAV for every file until the program closes (search summary; possibly dated). — [Softpedia: fooCDtect](https://www.softpedia.com/get/Multimedia/Audio/Audio-Plugins/fooCDtect.shtml)
- A newer Windows "Aucdtect Wrapper" GUI adds batch processing and parallel workers (search summary). — [VideoHelp: Aucdtect Wrapper](https://forum.videohelp.com/threads/421344-Aucdtect-Wrapper-GUI-for-auCDtect)

**Lossless Audio Checker (LAC):**
- LAC detects upscaling, upsampling and transcoding. It was presented at AES in 2015 by Lacroix, Prime, Remy and Derrien, the same research line as FC's transcoding method (Derrien). — [AES e-Library 17972](https://www.aes.org/e-lib/browse.cfm?elib=17972); [LAC GUI README](https://www.github.com/emps/Lossless-Audio-Checker-GUI)

**Tagger plus viewer:**
- Mp3tag users launch Spek or Sonic Visualiser from Mp3tag's "Tools" menu to inspect a selected file (search summary). — [Mp3tag community: In Tools run a shortcut](https://community.mp3tag.de/t/18174/1); [Mp3tag community: Feature Request – Frequency Spectrum](https://community.mp3tag.de/t/feature-request-frequency-spectrum/71784)

**General-purpose editors:**
- Transcode guides recommend Adobe Audition, Audacity or SoX. They note you first need another program to learn what bitrate or preset the file claims to be (search summary). — [Losselot audio-analysis guide](https://notactuallytreyanastasio.github.io/losselot/audio-analysis)
- A download-store reviewer used Sequoia and Sound Forge, and another poster preferred Audition (search summary). — [WhatsBestForum: When is Hi-Res not really Hi-Res?](https://whatsbestforum.com/goto/post?id=104349)

**De-duplication tools:**
- Similarity (Windows) computes a "quality score" from bitrate, frequency, "amplitude cut value", amplitude average and maximum. It includes a spectrum and sonogram analyser. — [similarityapp.com](https://similarityapp.com/); [Softpedia: Similarity for Windows](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Similarity.shtml)
- SongKong/Jaikoz, PerfectTUNES and the musicfilter script are also used (search summary). — [Roon: >10 TB duplicates](https://community.roonlabs.com/t/best-practice-duplicate-finding-deleting-flac-library-10tb/112557); [JThink community](https://community.jthink.net/t/duplicates-issues/7871); [PerfectTUNES dedup help](https://dbpoweramp.com/Help/PerfectTUNES/dedup.htm); [musicfilter](https://codeberg.org/eleventy/musicfilter)

**New tools in 2025–2026 (mostly self-descriptions, accuracy unverified):**
- **Spectro (macOS, paid):**
  - Verdicts: LOSSLESS / FAKE / MEDIUM on some pages, LOSSLESS / LOSSY / FAKE on others.
  - Batch analysis and Finder tags.
  - Imports a Rekordbox XML or any M3U/M3U8 playlist; Serato is "coming soon".
  - Works fully offline; free trial of 100 files.
  - Price is inconsistent across sources: $39 one-time, or Personal $24.99 / Duo $39.
  — [getspectro.app](https://www.getspectro.app/); [AlternativeTo: Spectro](https://alternativeto.net/software/spectro--fake-lossless-detector/about/); [Spectro blog: FtF alternative for Mac](https://www.getspectro.app/blog/fakin-the-funk-alternative-mac); [MacUpdate](https://spectro.macupdate.com/)
- **AudioAuditor (Windows 10+ desktop app; CLI for Windows and Linux; free; Apache-2.0):**
  - Detects fake lossless files, MQA and clipping, plus beta detection of AI-generated audio with no published accuracy figure.
  - Full-resolution multi-mode spectrogram with up to 20× zoom.
  - Batch export of spectrograms to PNG.
  - Positions itself against FtF, Similarity and Spek.
  - v2.0.0 is listed as June 2026; press coverage is dated 28 July 2026.
  — [audioauditor.org](https://audioauditor.org/); [Bedroom Producers Blog, 2026-07-28](https://bedroomproducersblog.com/2026/07/28/audioauditor/); [WindowsForum](https://windowsforum.com/windows-news.4/audioauditor-launches-free-windows-audio-analyzer-with-ai-checks.440705/)
- **Other recent tools (search summary):**
  - WaveCheck (Windows, free). — [WaveCheck README](https://github.com/tapatchUSA/WaveCheck)
  - simpleaudiospectral: a self-hosted Docker web app with an HTTP API. It "names the source codec", scans whole albums and measures R128, DR and clipping. — [simpleaudiospectral README](https://github.com/fishingpvalues/simpleaudiospectral)
  - flaccheck: a Rust CLI with a web UI for MP3/AAC/Opus transcodes. Its author publishes a self-reported comparison with other checkers. — [flaccheck README](https://github.com/dasunNimantha/flaccheck)
  - AudioDeck: "a web-based, modern version of the classic Spek". — [Docker Hub: audiodeck](https://hub.docker.com/r/casantosmu/audiodeck)
  - lossless-checker (Rust CLI). — [lossless-checker README](https://github.com/NaughtyDogOfSchrodinger/lossless-checker)
  - penthy: a neural network that classifies spectrogram images. — [penthy README](https://github.com/gioypi/penthy)
  - An iOS on-device detector that shows the spectrum behind each verdict. — [HN Showcase](https://hnshowcase.com/post/49723526/on-device-detector-for-fake-lossless-audio-files-ios)
- **DJ-oriented tools:**
  - Music Library Doctor: a browser-based checker that claims native Rekordbox, Serato and VirtualDJ support. Forum posts about it are promotional. — [musiclibrarydoctor.com](https://musiclibrarydoctor.com/audio-quality-checker.html); [VirtualDJ forum post](https://virtualdj.com/forums/269049/General_Discussion/A_heads-up_for_VDJ_users%3A_a_library_tool_that_handles_Favorite_Folders_natively.html)
  - dRIP for DJs (iOS). — [dRIP for DJs](https://mwm.ai/apps/drip-for-djs/6749106685)
  - "Fakin' The Funk alternative" landing pages from CrateCleaner (Serato, 2026) and TaxonomyDJ. — [CrateCleaner](https://cratecleaner.com/compare/fakin-the-funk-alternative/); [TaxonomyDJ](https://taxonomydj.com/en/blog/fakin-the-funk-alternative/)

**Mastering and integrity tools:** the DR Database, DeltaWave, CUETools/dBpoweramp and `flac -t`/foobar2000 are covered in section 1.

### Inferences
- **Why users combine tools:**
  - Verdict tools are not trusted without visual confirmation, which is why FtF/auCDtect are paired with Spek/Audacity.
  - Each tool covers one job.
  - Many tools are Windows-only: AudioAuditor, WaveCheck, Similarity, fooCDtect and the Aucdtect Wrapper.
- **FC already merges:**
  - detection: several independent tests, not just cutoff
  - spectrogram images
  - MD5 integrity
  - EAC log CRCs
  - tagging with MusicBrainz/Discogs
  - conversion
  - playback
  - measurements (DR/LUFS/true peak)

  That is most of the "verdict + viewer + integrity + tagger" stack. [FC: covered]
- **Still outside FC:**
  - de-duplication [FC: gap]
  - AccurateRip/CTDB [FC: gap]
  - DJ-library import [FC: gap]
  - ~~checking the bitrate of lossy files [FC: gap]~~ **Done (25.12, PR #44).**
  - ~~A/B or null comparison [FC: gap]~~ **Done (two files, 22.12, PR #37).**
- **Differentiation:** the 2025–2026 wave of detectors is crowded and mostly cutoff-based (Spectro, WaveCheck, AudioDeck, lossless-checker). FC's evidence beyond the cutoff (codec quantization lattice, hidden bit-depth grid, upsampling and DSD checks) is a real differentiator, but only if the UI makes it visible and explains it (see section 5).
- **Self-hosting:** Docker web apps with HTTP APIs (simpleaudiospectral, AudioDeck, flaccheck's web UI) point to a NAS/home-server persona. FC's CLI partly serves it [FC: partial]. A headless or server mode with a web UI is a gap but a low priority for a macOS desktop "all-in-one".

### Gaps
- There are no usage numbers or market-share data for any of these tools.
- AudioAuditor's and Spectro's official pages were not read in full; their feature claims come from search summaries and directory listings.
- Status of FtF development since v6.0 (March 2024) is unclear because sources conflict.
- It is unverified in this session whether CUETools and DeltaWave run only on Windows. General knowledge says they do; this needs checking before the final report states it.

## 3. What do users repeatedly complain about?

### Takeaway
The recurring complaints are:
1. False positives on material that is naturally band-limited (old, dark, vinyl, classical or heavily mastered).
2. Low trust in automated verdicts. Lossless Audio Checker and auCDtect have poor community reputations.
3. Results that differ between tools, or between formats of the same audio.
4. Cutoff tests can be fooled, and passing one does not prove authenticity.
5. Mac-specific problems: Spek is Intel-only ahead of the Rosetta phase-out, many tools are Windows-only, and some builds are not notarized.
6. Spectrograms are hard to read (linear frequency scale, colour maps).
7. Verdicts lead to no action (no clean-up).
8. De-duplicators pick the wrong copy, and DR figures disagree between tools.

No meaningful evidence was found of complaints about price.

### Cited Findings
**False positives on naturally band-limited recordings**
- Spectro's developer admits that old recordings, vinyl rips and heavily compressed masters can look like fake lossless. Spectro 1.4.1 fixed "classical and acoustic recordings with natural high-frequency rolloff" being misclassified as Fake (search summary). — [AlternativeTo: Spectro](https://alternativeto.net/software/spectro--fake-lossless-detector/about/); [MacUpdate: Spectro](https://spectro.macupdate.com/)
- Collectors find it hard to judge some songs by spectrogram "because of the recording of that song. The high frequency part is already gone" (search summary; exact thread not pinned). — [Audacity forum: checking for fake FLAC files](https://forum.audacityteam.org/t/checking-for-fake-flac-files/60010); [Head-Fi: how to check if a FLAC file is real](https://www.head-fi.org/threads/how-to-check-if-a-flac-file-is-real.415887/page-3)
- Vinyl rips (search summary; exact thread not pinned):
  - Upper frequencies can roll off around 16 kHz.
  - A 24/192 vinyl rip can show music up to about 20 kHz and only noise above that.
  - One user called a spectrogram "absolutely useless" for working out a vinyl rip's transcode path.
  — [Hydrogenaudio thread](https://hydrogenaud.io/index.php/topic,116487.0.html); [Hydrogenaudio thread](https://hydrogenaudio.org/index.php/topic,124056.0.html)
- The penthy author reports that genuine files misclassified as transcodes are the more common error, especially for songs lacking high frequencies (search summary). — [penthy README](https://github.com/gioypi/penthy)

**Distrust of automated verdict tools**
- Hydrogenaudio reports on Lossless Audio Checker (dates not confirmed):
  - It flagged five Redbook FLACs believed to be genuine CD rips as upsampled.
  - It called MP3s run through lossyFLAC "clean".
  - Its early versions detected only AAC transcodes.
  - Later replies call it "worthless" or say its results are "weird".
  - One counterpoint: it worked "flawlessly" on qaac transcodes up to 512 kbps.
  - In a thread on Spotify-sourced FLAC files, it reported "Upscaled" for files that were not clearly upscaled.
  - Search summary; individual posts are not pinned to a thread.
  — [Hydrogenaudio 112815](https://hydrogenaudio.org/index.php/topic,112815.0.html); [Hydrogenaudio 115787](https://hydrogenaudio.org/index.php/topic,115787.0.html); [Hydrogenaudio 122074](https://hydrogenaudio.org/index.php/topic,122074.0.html)
- A Head-Fi user says LAC produced "more wrong guesses than anything else" (search summary). — [Head-Fi: fake FLAC identification p.2](https://www.head-fi.org/threads/fake-flac-identification.826737/page-2)
- auCDtect:
  - It labelled some CD-sourced FLACs as MPEG.
  - It flagged lossy WavPack as lossless (search summary).
  — [Hydrogenaudio msg 586351](https://hydrogenaudio.org/index.php?msg=586351); [hydrogenaud.io 80602](https://hydrogenaud.io/index.php/topic,80602.0.html)
  - In an older Head-Fi thread (December 2013), an analyser rated a file largely fake and then rated the same audio genuine after it was converted to WAV (search summary; attributing it to this thread is probable, not certain). — [Head-Fi: FLAC analyzer](https://www.head-fi.org/threads/flac-analyzer.697537/post-10116857)
- r/musichoarder, March 2025 (search summary):
  - A reply says these tools are unreliable and "false positives will always occur", but they are useful for batch processing.
  - Another user says a file converted from ALAC to FLAC shows as "corrupted" in both FtF versions.
  — [r/musichoarder via mirror](https://reddit.birdcat.cafe/r/musichoarder/comments/1jod1ib/questions_about_fake_lossless_files/mkqzvxo/?context=3)
- Contradicting verifiers confuse users ("dBpoweramp says files are accurate, CUETools says they aren't"; title). — [dBpoweramp forum 38155](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/38155-dbpoweramp-says-files-are-accurate-cuetools-says-they-aren-t)

**Cutoff checks can be fooled and cannot prove a file is genuine**
- A Head-Fi user says an MP3-like spectrogram can be turned into a FLAC-like "full" one. A Hydrogenaudio poster published a proof of concept and advised never to trust a spectrogram to decide a transcode (search summary). — [Head-Fi: true FLAC vs fake FLAC](https://www.head-fi.org/threads/true-flac-vs-fake-flac.796509/latest); [Hydrogenaudio 86060](https://hydrogenaudio.org/index.php/topic,86060.0.html)
- Hydrogenaudio members say there is "no way to know with certainty if something is a transcode by looking or listening". They also say bitrate cannot be judged from a spectrogram (search summary; one of two threads). — [Hydrogenaudio 106196](https://hydrogenaudio.org/index.php/topic,106196.0.html); [Hydrogenaudio 111888](https://hydrogenaudio.org/index.php/topic,111888.0.html)
- The lossless-checker README admits that cutoff detection "can be deliberately fooled" and targets lazy transcodes only (search summary). — [lossless-checker](https://github.com/NaughtyDogOfSchrodinger/lossless-checker)
- A 2024 study found that lossy-compression detectors scoring near-perfectly on their test sets degraded badly on codec settings they had not seen in training. — [arXiv 2407.21545 (2024)](https://arxiv.org/html/2407.21545v1)

**Mac and platform pain**
- The desktop Spek build for Mac is Intel-only, so it relies on Rosetta. — [Does It ARM: Spek](https://doesitarm.com/app/spek)
- Apple's Rosetta timeline:
  - At WWDC 2025 Apple said macOS 27 is the last release with full Rosetta 2.
  - From macOS 28 (expected autumn 2027), Rosetta is kept only for a limited set of legacy apps such as old games.
  - Since macOS 26.4 (February 2026), the system warns when an app relies on Rosetta.
  — [MacRumors, 2025-06-10](https://www.macrumors.com/2025/06/10/apple-to-phase-out-rosetta-2/); [AppleInsider, 2025-06-10](https://appleinsider.com/articles/25/06/10/macos-27-will-be-the-last-operating-system-to-fully-support-rosetta-2); [9to5Mac, 2026-02-16](https://9to5mac.com/2026/02/16/macos-26-4-will-notify-users-of-rosetta-2-discontinuation/); [MacRumors, 2026](https://www.macrumors.com/2026/06/12/macos-golden-gate-rosetta-support/)
- A Mac user on the Mp3tag forum wrote that Spek "was made for Intel chips" and may stop working on Apple Silicon in 2027. They want a spectrum view inside the tagger instead (search summary). — [Mp3tag community](https://community.mp3tag.de/t/feature-request-frequency-spectrum/71784)
- Many current tools have no Mac version: the AudioAuditor desktop app (Windows 10+), Similarity (Windows), the Aucdtect Wrapper (Windows GUI), fooCDtect (a foobar2000/Windows executable) and WaveCheck (Windows). — [AlternativeTo: AudioAuditor](https://alternativeto.net/software/audioauditor/); [Softpedia: fooCDtect](https://www.softpedia.com/get/Multimedia/Audio/Audio-Plugins/fooCDtect.shtml); [Softpedia: Similarity for Windows](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Similarity.shtml); [VideoHelp: Aucdtect Wrapper](https://forum.videohelp.com/threads/421344-Aucdtect-Wrapper-GUI-for-auCDtect); [WaveCheck](https://github.com/tapatchUSA/WaveCheck)
- A rival vendor claims FtF's Mac build is not notarized, so macOS warns before it opens (rival claim). — [WaxCheck](https://waxcheck.app/en/compare/)

**Spectrograms are hard to read**
- On the Spek mailing list, a user calls the linear frequency scale "quite useless as a full range spectrogram". The request for a logarithmic scale has been open for up to nine years; a maintainer pointed to GitHub issue #11 in 2013 (search summary). — [spek-users: logarithmic display option](https://groups.google.com/g/spek-users/c/FdISKlZ_IG4)
- Audacity users have asked for a new spectrogram colour scheme (title only). — [Audacity forum](https://forum.audacityteam.org/t/new-color-scheme-for-spectrogram/61358)
- Cutoff positions depend on encoder version and settings (search summary):
  - Some LAME builds drop content above 16 kHz, creating a "shelf"; older LAME versions do not.
  - Switching Audition's MP3 export from CBR to VBR changed the 16k/20k cutoff.
  - A 320 kbps Audacity export cut at about 19.7 kHz.

  This makes hard thresholds unreliable for newcomers. — [Hydrogenaudio msg 661749](https://hydrogenaudio.org/index.php?msg=661749); [Hydrogenaudio msg 661780](https://hydrogenaudio.org/index.php?msg=661780); [Adobe community](https://community.adobe.com/t5/audition-discussions/spectral-cut-off-when-converting-to-mp3/m-p/13661874); [Audacity forum](https://forum.audacityteam.org/t/flac-wav-to-mp3-320-kbps-16-khz-cut-off/50352)

**A verdict leads nowhere**
- A rival vendor says FtF "stops at the verdict without cleaning up libraries" (rival claim). Newer tools advertise follow-up actions instead: Spectro's Finder tags and playlist import, and Music Library Doctor's DJ-software integration. — [WaxCheck](https://waxcheck.app/en/compare/); [AlternativeTo: Spectro](https://alternativeto.net/software/spectro--fake-lossless-detector/about/); [musiclibrarydoctor.com](https://musiclibrarydoctor.com/audio-quality-checker.html)
- Rekordbox imports a fake 320 "without complaint", so the check has to happen before or alongside import (search summary). — [The Ghost Production](https://theghostproduction.com/fakin-the-funk-fake-320s-dj-set/)

**De-duplication and DR frustrations**
- SongKong is slow because it fingerprints audio, and it sometimes keeps an unexpected copy. In one case a one-second length difference made it prefer a lower-quality MP3 (search summary). — [JThink community](https://community.jthink.net/t/duplicates-issues/7871)
- PerfectTUNES has "no quality ordering when both copies are FLAC" (search summary). — [PerfectTUNES dedup help](https://dbpoweramp.com/Help/PerfectTUNES/dedup.htm)
- Matching duplicates by tags alone can merge remasters and extended versions that users want to keep (search summary). — [Roon: >10 TB duplicates](https://community.roonlabs.com/t/best-practice-duplicate-finding-deleting-flac-library-10tb/112557)
- Roon reported DR 5 and 6 for an SACD and a CD release where the DR Database showed 12 and 9. Users also warn against comparing vinyl and digital DR values (search summary). — [Roon: Norah Jones DR values](https://community.roonlabs.com/t/norah-jones-the-fall-dynamic-range-values/50056); [Roon: DR confusion](https://community.roonlabs.com/t/dynamic-range-confusion-and-what-it-means-when-buying-music/75718)

**Speed, robustness and price**
- fooCDtect leaves temporary files on large batches (search summary; possibly dated). — [Softpedia: fooCDtect](https://www.softpedia.com/get/Multimedia/Audio/Audio-Plugins/fooCDtect.shtml)
- CUETools verifies only whole discs (search summary). — [dBpoweramp forum](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/23165-verifying-existing-rips)
- `flac -t` can falsely fail on files whose MD5 starts with "00" (a 2020-era Arch bug). — [Arch bug FS#69085](https://bugs.archlinux.org/task/69085.html)
- No specific complaints about FtF's price were found, only a generic note that the full version must be bought (search summary). — [SaaSHub](https://www.saashub.com/compare-fakin-the-funk-vs-similarity)

### Inferences
- **Reputation risk.** FC's Transcoding test descends from the same research line as Lossless Audio Checker (Derrien), whose community reputation is poor: false positives on genuine CDs, misses on lossyFLAC. The first time FC flags a user's own CD rip, it inherits that reputation. Mitigations:
  - Publish validation results on genuine CD rips, classical and vinyl. [FC: gap]
  - Show an explicit "Inconclusive" tier like Spectro's MEDIUM. [FC: partial/unknown; check how FC presents borderline lattice scores]
  - Keep cutoff informational only, as FC already does. [FC: covered]
- **Same audio, same verdict.** auCDtect's FLAC-versus-WAV inconsistency and the FtF "corrupted after ALAC→FLAC" report show that users judge reliability by whether the same audio gets the same verdict in any container. An automated test that FLAC, WAV and ALAC copies of one track get identical authenticity verdicts, plus a documented statement of that, would build trust. [FC: unknown; worth adding to the test corpus]
- **Mac distribution.** FC's own README says the macOS build is Apple Silicon, but not signed with a Developer ID and not notarized. Gatekeeper reports the app as "damaged" and users must run `xattr -dr com.apple.quarantine` (local check of `/home/user/FlacCompagnon/README.md`, section "Installing on macOS (unsigned build)"). A rival uses exactly this point against FtF, so signing and notarization are a concrete Mac trust and polish issue. [FC: gap]
- **Readability.**
  - ~~A log/linear frequency toggle. [FC: planned viewer; feature gap]~~ **Done (0.12.0).**
  - Selectable colour maps, including a colour-blind-safe one. [FC: gap]
  - ~~Labelled reference lines (see section 5). [FC: gap]~~ **Done (21.12, PR #28).**

  These answer long-standing Spek and Audacity complaints.
- **Actions after a verdict:** Finder tags, move or quarantine, a "fakes" playlist, writing the verdict into a comment tag. These turn a report into a library tool. [FC: gap; M3U export exists, so partial]
- **De-duplication.** None of the de-duplicators cited ranks two FLAC copies by authenticity. A duplicate view that sorts copies by FC's verdicts (genuine > suspect), then DR or other measurements, then format, would fill a documented hole. [FC: gap]

### Gaps
- No independent, quantified false-positive or false-negative rates for FtF, Spectro, AudioAuditor or LAC were found.
- Reddit complaint threads (r/DJs, r/flac, r/audiophile, r/macapps) could not be read, so the frequency of each complaint is unknown.
- Complaints about speed on very large libraries (100k+ tracks) were not found directly. The only figure is FtF's 1,000 files in 40 s.

## 4. Which features do users explicitly request?

### Takeaway
Explicit requests are few but consistent:
- a spectrum view inside the tag editor (from a Mac user)
- a logarithmic frequency scale (Spek)
- better spectrogram colours (Audacity)
- automatic "best version only" among duplicates (Roon)
- whole-library corruption scanning (MetaBrainz, Audiophile Style)
- AcoustID in the tagger (Mp3tag)
- Serato support (Spectro roadmap)

The feature sets of tools launched in 2025–2026 act as revealed demand: Finder tags, Rekordbox XML/M3U import, batch PNG export, 20× zoom, a "MEDIUM" verdict, naming the source codec, an HTTP API, and MQA and AI-audio flags.

### Cited Findings
- **Mp3tag, spectrum view in the tag panel.** The poster wants to check whether a file's labelled bitrate matches its real quality without leaving the tagger. Today they drop files into Spek, which they expect to stop working on Apple Silicon in 2027. No reply or implementation was visible (search summary). — [Mp3tag community: Feature Request – Frequency Spectrum](https://community.mp3tag.de/t/feature-request-frequency-spectrum/71784)
- **Spek, logarithmic frequency scale.** Requested for "up to 9 years"; issue #11 was referenced by the maintainer in 2013 (search summary). — [spek-users group](https://groups.google.com/g/spek-users/c/FdISKlZ_IG4); [Spek issues](https://github.com/alexkay/spek/issues)
- **Audacity, new spectrogram colour scheme** (title only). — [Audacity forum](https://forum.audacityteam.org/t/new-color-scheme-for-spectrogram/61358)
- **Roon, duplicates "automatically showing only the best version"** (title). — [Roon Community](https://community.roonlabs.com/t/duplicates-automatically-showing-only-the-best-version/120979)
- **Roon, "make Versions tab a little more useful"** (title only). — [Roon Community](https://community.roonlabs.com/t/please-make-versions-tab-a-little-more-useful/51835)
- **Whole-library corruption scanning across FLAC, WAV and MP3** (MetaBrainz) and an "error checker for FLAC library" (Audiophile Style). — [MetaBrainz forum](https://community.metabrainz.org/t/is-there-a-program-to-analyze-flac-wav-and-mp3-music-files-for-corruption/757661); [Audiophile Style](https://audiophilestyle.com/forums/topic/63054-error-checker-for-flac-library/)
- **Mp3tag, AcoustID fingerprinting** (title only). — [Mp3tag community: AcoustID fingerprinting](https://community.mp3tag.de/t/acoustid-fingerprinting/19084)
- **Mac users, tool to find and remove lower-quality duplicates** (older MacRumors thread, title only). — [MacRumors](https://forums.macrumors.com/threads/program-to-find-and-remove-lower-quality-music.982025)
- **Revealed demand from Spectro:**
  - Rekordbox XML and M3U/M3U8 import, compatible with Traktor and VirtualDJ; Serato "coming soon".
  - Finder tags.
  - A MEDIUM verdict for cutoffs between 16 and 20 kHz, including vinyl, "to avoid false positives on edge cases".
  - Ambiguous 256 kbps CBR versus high-quality VBR cases marked MEDIUM rather than forced to LOSSLESS (search summary).
  — [getspectro.app](https://www.getspectro.app/); [DEV post by the Spectro developer](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46); [PeerPush: Spectro](https://peerpush.com/p/spectro)
- **Revealed demand from AudioAuditor:** 20× spectrogram zoom, batch PNG export, MQA detection and beta AI-generated-audio detection (search summary). — [Bedroom Producers Blog](https://bedroomproducersblog.com/2026/07/28/audioauditor/); [WindowsForum](https://windowsforum.com/windows-news.4/audioauditor-launches-free-windows-audio-analyzer-with-ai-checks.440705/)
- **Revealed demand from simpleaudiospectral:** names the source codec (MP3/AAC/Opus), scans whole albums, measures EBU R128/DR/clipping, offers an HTTP API and Docker (README, search summary). — [simpleaudiospectral](https://github.com/fishingpvalues/simpleaudiospectral)
- **Revealed demand from Losselot:** reads the LAME header's lowpass value to cross-check the measured cutoff (search summary). — [Losselot guide](https://notactuallytreyanastasio.github.io/losselot/audio-analysis)
- **What users praise.** A Trustpilot reviewer of Spectro valued that it "tells you the real bitrate and cutoff frequency". Only two reviews exist, TrustScore 3.8 (search summary). — [Trustpilot: Spectro](https://uk.trustpilot.com/review/getspectro.app)

### Inferences
- ~~**Spectrogram inside the tagger:** [FC: partial]. FC has a tag editor, and spectrograms exist as PNG files. The planned in-app viewer [FC: planned] closes the request if it is reachable from the tag editor or table row, for example with a keyboard shortcut or a quick preview pane.~~ **Done** (inspector opens from the table row).
- ~~**Log scale, colour maps, zoom and excerpt selection:** [FC: gap]. Design them into the planned viewer from the start.~~ **Done** (inspector, 0.12.0).
- **Batch PNG export:** [FC: covered].
- **Estimated source bitrate and codec name** ("likely MP3 ~128 kbps", "likely AAC"): [FC: gap]. Users read these as the answer, and competitors show them. FC's lattice test already distinguishes AAC from MP3, so naming the codec may be closer than estimating the bitrate (needs maintainer validation). **Update 25.12: bitrate done** (PR #44); the codec name is not shown.
- **DJ-software import** (Rekordbox XML, M3U8, Serato crates, Traktor NML) and Finder tags: [FC: gap]. M3U export [FC: covered] is the reverse direction.
- **Best-version duplicates, AcoustID, whole-library integrity with history:** [FC: gap]. MD5 verification exists, but there is no persistent store.
- **MQA and AI-audio flags:** [FC: gap], low priority.
  - MQA's relevance is fading. No usage data was found, so this is an inference.
  - AudioAuditor publishes no accuracy figure for AI detection. An unproven verdict would undercut FC's trust positioning.

### Gaps
- GitHub issue trackers (Spek, AudioAuditor, flaccheck and others) could not be read, so the long tail of explicit requests (exports, CLI flags, formats) is not captured.
- No public feature-request tracker for FtF was found.
- Explicit DJ requests on r/DJs and r/Beatmatch were not reachable.

## 5. What makes users trust or distrust a verdict, and how do guides teach spectrogram reading?

### Takeaway
Users trust a verdict that:
1. shows its evidence: a spectrum, a cutoff frequency, an estimated bitrate;
2. admits uncertainty: MEDIUM or inconclusive tiers, "does not claim perfect accuracy";
3. agrees with an independent second check: a spectrogram plus a detector, AccurateRip, the LAME header, or a known-good reference copy;
4. does not flag files the user knows are genuine.

They distrust black-box percentages, verdicts that change with the container, and tools known for false positives.

Community guides teach a small set of patterns:
- cutoff frequency by bitrate
- the 16 kHz MP3 shelf
- nothing above 22.05 kHz in "hi-res" files
- mirror images in upsampled files
- natural rolloff on tape, vinyl and lo-fi
- always compare with a reference

They also warn that a spectrogram cannot prove a file is genuine. All of this can be built into the app.

### Cited Findings
- **Evidence shown with the verdict:**
  - An iOS detector advertises that it shows the spectrum behind each verdict. — [HN Showcase](https://hnshowcase.com/post/49723526/on-device-detector-for-fake-lossless-audio-files-ios)
  - FtF pairs its verdict with a built-in spectrum analyser showing the cutoff. — [fakinthefunk.net](https://fakinthefunk.net/en/)
  - A Spectro reviewer valued being told the "real bitrate and cutoff frequency". — [Trustpilot](https://uk.trustpilot.com/review/getspectro.app)
- **Honest uncertainty:**
  - Spectro's MEDIUM verdict exists "to avoid false positives on edge cases" (search summary). — [DEV post](https://dev.to/doublelab/i-built-a-macos-app-to-detect-fake-lossless-audio-a46)
  - Its developer says Spectro "does not claim perfect accuracy" (search summary; exact developer page not pinned). — [Spectro on Product Hunt](https://www.producthunt.com/products/spectro); [Indie Hackers: Spectro](https://www.indiehackers.com/product/spectro)
  - DJ guides say borderline files still need human inspection. — [The Ghost Production](https://theghostproduction.com/fakin-the-funk-fake-320s-dj-set/)
- **Second opinions and references:**
  - Compare against a clean WAV of the same song. — [Telos Alliance](https://blogs.telosalliance.com/ask-omnia-guy-1)
  - Look up example spectrograms of MP3 and FLAC and compare. — [Audacity forum](https://forum.audacityteam.org/t/checking-for-fake-flac-files/60010)
  - Ask the ripper for encoder and workflow details, and check AccurateRip matches. — [Head-Fi: fake FLAC identification](https://www.head-fi.org/threads/fake-flac-identification.826737/)
  - "The only way you can be absolutely sure … is if you do the encoding yourself" (search summary; exact thread not pinned). — [Head-Fi](https://www.head-fi.org/threads/how-to-check-if-a-flac-file-is-real.415887/page-3)
  - Losselot cross-checks the LAME header lowpass. — [Losselot](https://notactuallytreyanastasio.github.io/losselot/audio-analysis)
  - A spectrogram viewer is routinely paired with a detector. — [VideoHelp](https://forum.videohelp.com/threads/400359-Check-for-lossless-format/page2)
- **Data over assertions:** "a statement on an internet forum" needs data (search summary). — [WhatsBestForum](https://www.whatsbestforum.com/threads/anuar-brahem.10083/page-2)
- **Why trust breaks:**
  - Known-good CD rips flagged as upsampled (Lossless Audio Checker). — [Hydrogenaudio 112815](https://hydrogenaudio.org/index.php/topic,112815.0.html)
  - The same audio rated "fake" as FLAC and "genuine" as WAV. — [Head-Fi, 2013](https://www.head-fi.org/threads/flac-analyzer.697537/post-10116857)
  - Verifiers that contradict each other (dBpoweramp versus CUETools). — [dBpoweramp forum](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/38155-dbpoweramp-says-files-are-accurate-cuetools-says-they-aren-t)
- **Cutoff heuristics taught by guides:**
  - One guide's table puts the 320 kbps CBR lowpass near 20.5 kHz and V0 near 19.5 kHz, and notes MP3s often show a "shelf" at 16 kHz. — [Losselot guide](https://notactuallytreyanastasio.github.io/losselot/audio-analysis)
  - Head-Fi rule of thumb: a cutoff around 15 kHz "usually means (unless the song was recorded like that) a fake flac". — [Head-Fi](https://www.head-fi.org/threads/how-to-tell-between-a-real-flac-and-a-fake-flac.442888/page-3)
  - A Soulseek case read a 16 kHz cutoff as a lossy source. — [miseryconfusion](https://miseryconfusion.pages.dev/blog/2025/07/09/dont-get-fooled-by-fake-lossless-files-again)
- **Lossy artefacts beyond the cutoff:** lossy coding can leave "holes" in the spectrogram, especially right after loud transients. — [arXiv 2407.21545](https://arxiv.org/html/2407.21545v1)
- **Platform-specific lowpass:** SoundCloud deliberately low-passes its AAC transcodes, so audio taken from SoundCloud looks different. A useful teaching case for DJs. — [SoundCloud developers blog](https://developers.soundcloud.com/blog/less-is-more-why-soundcloud-low-passes-its-aac-transcodings)
- **Hi-res patterns (search summary):**
  - Upsampled CD audio adds no content above the CD Nyquist limit of 22.05 kHz. — [Stereophile comment](https://www.stereophile.com/comment/484986)
  - Upsampled spectra can show an approximate mirror image around half the Nyquist frequency.
  - A slope ending well below Nyquist, for example at 20.5 kHz, suggests filtering.
  — [WhatsBestForum](https://whatsbestforum.com/goto/post?id=104349)
- **Natural rolloff caveat:** tape and lo-fi productions roll off naturally without any lossy encoding (search summary). — [Losselot guide](https://notactuallytreyanastasio.github.io/losselot/audio-analysis)
- **Limits of spectrograms:** they "can't prove a file is genuine", and comparing against a known-lossless copy of the same release is the stronger check (search summary). — [Head-Fi: true vs fake FLAC](https://www.head-fi.org/threads/true-flac-vs-fake-flac.796509/latest); [Hydrogenaudio 86060](https://hydrogenaudio.org/index.php/topic,86060.0.html)
- **Listening tests:** a user-run StereoNet survey of 6,181 selections found that picking hi-res over a CD downconversion was "no better than flipping a coin". This is anecdotal, but casual users often bring it up. — [StereoNet](https://www.stereonet.com/forums/topic/501802-can-you-hear-a-difference-native-high-resolution-versus-red-book/)

### Inferences
These ideas would turn FC's verdicts into something users can check and learn from. The evidence behind each is in the findings above; the specific UI is a proposal.
- **"Why this verdict?" card for each file:** [FC: gap; could live in the planned in-app report] **Update 25.12: partly done** (findings, evidence and reasons in the inspector).
  - Which test fired, in plain language, for example "AAC quantization pattern found at 44.1 kHz" or "only 16 of 24 bits carry signal".
  - The measured evidence: score against threshold, the spectrogram with the relevant region marked, a bit-depth histogram.
  - Known caveats, such as dark or old recordings, vinyl, or tonal material for the lattice test.
  - What to do next: find another source, check the EAC log, compare with a known-good copy.
- **Confidence tiers instead of a binary verdict:** "Genuine / Likely genuine / Inconclusive / Likely transcoded / Transcoded". Users reward honesty about uncertainty, as with Spectro's MEDIUM. [FC: partial/unknown]
- **Agreement summary:** "3 independent checks: transcoding ✓ clean, bit depth ✓ real, FLAC MD5 ✓ OK; EAC log CRCs match". This uses checks FC already runs. [FC: covered data, gap in presentation]
- **Teaching overlays in the planned viewer:** [FC: planned viewer, gap for overlays] **Update 25.12: partly done** (16/20/22 kHz lines and log/linear switch).
  - Toggleable lines at 16, 19, 19.5, 20 and 20.5 kHz with labels such as "typical MP3 128k / V0 / 320k lowpass".
  - A 22.05/24 kHz line for hi-res files.
  - Mirror-axis hint.
  - Log/linear toggle.
- **Reference comparison:**
  - FC can already encode MP3 and Opus. It could render a short excerpt as MP3 128/320 kbps (and Opus) on the fly and show those spectrograms next to the original, which is the "compare with a known reference" method guides teach.
  - Alternatively the user picks a known-good copy, which ties into A/B comparison. [FC: gap]
- **Built-in "Learn" panel:** short illustrated explanations with example images of genuine, transcoded, upsampled, vinyl and dark-recording files. It would include a note that a spectrogram cannot prove a file is genuine, and that most people cannot hear hi-res versus CD. This serves casual users without lecturing them. [FC: gap] **Update 25.12: partly done** (Help window explains results, columns and terms; no example images).
- **Published validation corpus and results:** false positives on genuine CD rips, classical and vinyl. This is the best defence against the Lossless Audio Checker-style reputation. [FC: gap]

### Gaps
- No user research (surveys or usability studies) on which explanations or confidence displays actually raise trust was found.
- The best-known structured community guides on reading spectrograms, from private-tracker wikis, could not be located or read. The heuristics above come from public forums and tool guides.
- Exact cutoff values vary by encoder version and settings. The guide values are approximate and should be shown as "typical", not as thresholds.

## 6. Which personas exist, what do they prioritise, and which is under-served on macOS?

### Takeaway
Six personas emerge:
1. DJ: speed, batch checks, fake 320s and fake WAVs, DJ-software integration, simple verdicts.
2. Hi-res audiophile: upsampling and padded bit depth, refunds, DR, null tests.
3. Archivist or collector: integrity, CD-rip verification, duplicates, big libraries, CLI.
4. Casual listener: "is my FLAC real?", education.
5. Audio engineer: client-file checks, measurements.
6. Self-hoster: NAS scans, web UI or API.

On macOS the least served are the archivist and the hi-res audiophile. Spek is Intel-only ahead of the Rosetta phase-out, and the multi-check, de-duplication and CD-verification tools are mostly Windows-only. Mac DJs have paid, cutoff-based options (FtF, Spectro) but nothing free or open with DJ-software import. FC's native Apple Silicon build fits the gap, but it is unsigned and not notarized.

### Cited Findings
- **DJ:**
  - Checks intake folders before Rekordbox; fake 320s; borderline files need eyes. — [The Ghost Production](https://theghostproduction.com/fakin-the-funk-fake-320s-dj-set/)
  - Fake WAVs at gigs (title). — [DJ TechTools forum](https://forum.djtechtools.com/t/i-stop-playing-fake-wavs-at-gigs-heres-how-to-audit-your-entire-library-in-minutes/154703)
  - Speed for large libraries. — [DJ TechTools review](https://djtechtools.com/2018/01/30/review-fakin-funk-low-bitrate-detection-utility); [Telos Alliance](https://blogs.telosalliance.com/cleaning-up-your-audio-library)
  - Mac options: FtF for macOS 10.15+ (paid, free tier capped at 100 fakes), Spectro (paid, Mac-only, Rekordbox XML/M3U import), Music Library Doctor (web, freemium). — [fakinthefunk.net](https://fakinthefunk.net/en/); [getspectro.app](https://www.getspectro.app/); [musiclibrarydoctor.com](https://musiclibrarydoctor.com/audio-quality-checker.html)
- **Hi-res audiophile:**
  - Checks 24/192 purchases for a wall at 22.05 kHz. — [Roon Community](https://community.roonlabs.com/t/tidal-qobuz-hi-res-track-vs-a-44-16-track-upsampled-in-roon/248827)
  - Gets upsampled files replaced (HDtracks). — [Headphonesty 2025](https://www.headphonesty.com/2025/06/audio-files-upsampled-cds-higher-price-tag/)
  - Compares masterings with DR values. — [Roon: DR confusion](https://community.roonlabs.com/t/dynamic-range-confusion-and-what-it-means-when-buying-music/75718)
  - Runs null tests. — [Audiophile Style](https://audiophilestyle.com/forums/topic/55878-deltawave-null-testing-audio-comparator-beta/page/4/)
- **Archivist or collector:**
  - Libraries over 10 TB and duplicate clean-up. — [Roon](https://community.roonlabs.com/t/best-practice-duplicate-finding-deleting-flac-library-10tb/112557)
  - Bit rot, parity and scrubs. — [Roon: bit rot](https://community.roonlabs.com/t/beware-of-potential-data-loss-through-bit-rot/5773)
  - Re-verifying old rips. — [dBpoweramp forum](https://forum.dbpoweramp.com/forum/dbpoweramp/cd-ripper/43015-how-to-fix-an-old-mistake-lots-of-old-inaccurate-rips?p=287059)
  - Tagging plus spectrum on a Mac. — [Mp3tag community](https://community.mp3tag.de/t/feature-request-frequency-spectrum/71784)
- **Casual listener:**
  - Recurring "is my FLAC real?" threads on Head-Fi and the Audacity forum. — [Head-Fi](https://www.head-fi.org/threads/how-to-check-if-a-flac-file-is-real.415887/page-3); [Audacity forum](https://forum.audacityteam.org/t/checking-for-fake-flac-files/60010)
  - The ABX/blind-test framing. — [StereoNet](https://www.stereonet.com/forums/topic/501802-can-you-hear-a-difference-native-high-resolution-versus-red-book/)
- **Audio engineer:** checks client files and compares with references. — [Telos Alliance](https://blogs.telosalliance.com/ask-omnia-guy-1); [bchillmix](https://bchillmix.com/blogs/news/should-you-upload-wav-or-mp3-to-an-online-mastering-service)
- **Self-hoster:** Docker web apps with APIs for library scans. — [simpleaudiospectral](https://github.com/fishingpvalues/simpleaudiospectral); [AudioDeck](https://hub.docker.com/r/casantosmu/audiodeck); [flaccheck](https://github.com/dasunNimantha/flaccheck)
- **macOS platform facts:**
  - Spek's Mac build is Intel-only. — [Does It ARM](https://doesitarm.com/app/spek)
  - Rosetta 2 is phased out from macOS 28 (autumn 2027), and macOS 26.4 already warns. — [MacRumors](https://www.macrumors.com/2025/06/10/apple-to-phase-out-rosetta-2/); [9to5Mac](https://9to5mac.com/2026/02/16/macos-26-4-will-notify-users-of-rosetta-2-discontinuation/)
  - Several competitors are Windows-only. — [AlternativeTo: AudioAuditor](https://alternativeto.net/software/audioauditor/); [Softpedia: Similarity](https://www.softpedia.com/get/Multimedia/Audio/Other-AUDIO-Tools/Similarity.shtml)
- **FC's own macOS packaging** (local check of FC's README, not a web source): `/home/user/FlacCompagnon/README.md`.
  - The release workflow builds for "macOS (Apple Silicon)".
  - The section "Installing on macOS (unsigned build)" says the builds are not signed or notarized, so Gatekeeper may report the app as "damaged".
  - The documented workaround is `xattr -dr com.apple.quarantine`.

### Inferences
**Persona summary**

| Persona | Top jobs | Today's tools | Main pains | macOS situation | FC fit |
| --- | --- | --- | --- | --- | --- |
| DJ | Fake 320 MP3s, fake WAVs, pre-gig audit, intake screening | FtF + Spek; Spectro; Rekordbox | Speed, false positives, no actions after the verdict, DJ-software gap | Paid options exist (FtF, Spectro); no free or open one; FtF notarization complaint | Fake WAV/AIFF/FLAC [covered]; fake 320 MP3 and source bitrate [gap]; Rekordbox/Serato/Traktor import [gap] |
| Hi-res audiophile | Upsampling, padded bit depth, DSD from PCM, refunds, choosing a mastering | Spek/Audition, Audirvana flags, DR Database, DeltaWave | Cutoff tools miss hi-res-specific fakes; weak evidence for refunds | Spek Intel-only; DeltaWave Windows-only (unverified) | Strong [covered]; evidence report [planned/partial]; A/B and null test [gap] |
| Archivist or collector | Integrity, CD-rip verification, duplicates, huge libraries | `flac -t`/foobar2000, CUETools/dBpoweramp, Similarity/SongKong, Mp3tag | Windows-only tools, slow rescans, wrong duplicate picks, contradictory verifiers | Most under-served | MD5 and EAC log [covered]; cache/database, duplicates, AccurateRip/CTDB [gap] |
| Casual listener | "Is my FLAC real?" | Spek, online guides | Hard-to-read spectrograms, jargon | Spek ageing | Needs a simple verdict, explanations, a Learn panel [gap] |
| Audio engineer | Checking client files, measurements | Audition, Audacity, iZotope-style tools | "No automatic plugin" | Served by DAWs | Measurements [covered]; one-file quick report [planned/partial] |
| Self-hoster (NAS) | Scheduled scans, API | Docker tools | No desktop needed | n/a | CLI [partial]; server mode [gap, low priority] |

**Consolidated opportunity map for an all-in-one FC with good design**

Evidence strength: H = several independent sources, M = one or two sources or revealed demand, L = inference.

1. **Signed and notarized macOS build**, keeping the Apple Silicon build. Removes the "damaged app" Gatekeeper wall. Rivals attack FtF on exactly this. Evidence M. [FC: gap]
2. **"Why this verdict?" card, confidence tiers including Inconclusive, and an agreement summary of FC's independent checks.** Evidence H. [FC: gap in presentation; data covered]
3. **Planned spectrogram viewer done right:** log/linear toggle, zoom, excerpt selection, colour maps (including a colour-blind-safe one), labelled reference lines, opened straight from the table and the tag editor. Evidence H. [FC: planned plus gap] **Update 25.12: mostly done** (inspector 0.12.0, lines PR #28; no palette tested for colour-blind users).
4. **Results cache or library database:** incremental rescans, history, and integrity drift over time (stored MD5s), so the "bit rot" job is covered. Evidence M/H. [FC: gap]
5. ~~**Lossy-file bitrate verification and estimated source codec/bitrate:** the main DJ job and the answer FtF and Spectro users expect. Evidence H. [FC: gap; needs research and validation by the maintainer]~~ **Done (25.12, PR #44, cutoff-based; the codec is not named).**
6. **Actions after the verdict:**
   - macOS Finder tags and colour labels
   - move or quarantine fakes
   - ~~"Reveal in Finder"~~ **Done (PR #30).**
   - write the verdict into a comment or grouping tag so it shows in DJ software
   - export a "fakes" playlist
   - converter option to skip failed files

   Evidence M. [FC: gap; M3U export covered]
7. **DJ-library import:** Rekordbox XML, M3U8, Serato crates, Traktor NML, so DJs can scan exactly what they will play. Evidence M. [FC: gap]
8. **Duplicate finder that ranks by authenticity, then measurements, then format,** with a copy-not-delete default. Evidence H. [FC: gap]
9. **A/B comparison of two versions:** synced spectrograms, DR/LUFS side by side, an optional null or difference view, with a warning that different masterings will not null. Evidence M. [FC: gap] **Update 25.12: partly done** (measurements and audio match, PR #37; no synced spectrograms).
10. ~~**Evidence or report export (PDF/HTML):** for refund requests and sharing. Evidence M. [FC: planned in-app report; export gap]~~ **Done (PDF, 22.12, PR #41).**
11. **AccurateRip/CTDB verification of existing rips**, with or without a cue file. This would complement the EAC log CRC check. Evidence M. [FC: gap; needs online lookups, which conflicts with the fully offline design, so it should be opt-in]
12. **Reference-encode comparison:** render an excerpt as MP3 128/320 and Opus next to the original. Evidence L/M; derived from guide advice. [FC: gap]
13. **"Learn" panel and an example gallery.** Evidence M. [FC: gap] **Update 25.12: partly done** (Help window; no example gallery).
14. **Published validation corpus:** false-positive rates on CD rips, classical and vinyl. Evidence H as a trust driver. [FC: gap]
15. **Watch-folder or inbox mode** for downloads and DJ intake. Evidence M. [FC: gap]
16. **macOS design polish:** follow the system light/dark appearance (FC has a fixed dark theme), localisation (FC is English-only; the user is Polish), and a Quick Look–style spectrogram preview. Evidence L; no direct user evidence found. [FC: gap]
17. **AcoustID fingerprinting** for identification and duplicates. Evidence L/M. [FC: gap]
18. **Low priority or uncertain:** MQA flag, AI-generated audio flag, headless/web server mode, ReplayGain writing. No direct demand found here beyond competitor feature lists. [FC: gap]

- **Timing on macOS.** Spek's Mac build will be stranded by the Rosetta phase-out in 2027, and Mac users are already looking for a replacement. If FC is signed and notarized, it can become the free, native default for "check my file" on macOS. The planned in-app viewer and report are the minimum for that.

### Gaps
- No demographic data was found, for example the share of DJs on macOS or the number of Mac users among collectors. Persona sizes are unknown.
- Whether CUETools and DeltaWave are Windows-only, and how well foobar2000 for Mac supports components such as fooCDtect, was not verified in this session.
- No evidence was found on whether users want localisation or a light theme in this tool category.
- Spek's GitHub issue tracker and Reddit r/macapps threads were not reachable, so Mac-specific feature wishes beyond the Mp3tag thread are not captured.
