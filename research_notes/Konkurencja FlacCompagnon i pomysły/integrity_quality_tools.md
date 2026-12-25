# Audio integrity, rip-verification and technical-quality tools: inventory and gap analysis for FlacCompagnon (state: December 2026)

Legend: **[FC: covered]**, **[FC: partial]** and **[FC: gap]** compare a feature with FlacCompagnon (FC) v0.11.0, as described in the research brief and in FC's own documentation (repo-relative links such as [README](../../../README.md)). "n/v" = not verified in this session.

How these notes were made: facts come from web-search summaries of the cited pages. Direct page fetches were refused for cue.tools, dbpoweramp.com, tmkk.undo.jp and foobar2000.org (session network allowlist). The shared web-search budget ran out before the duplicate-finder, MediaInfo and WavPack/Monkey's Audio searches. Those topics rely on FC's own docs plus clearly flagged **unverified leads** in the Gaps sections. No other project's source code was opened (FC's [AGENTS.md](../../../AGENTS.md) forbids using other projects' implementations as models).

## 1. Rip verification: AccurateRip, CUETools/CTDB, XLD, dBpoweramp PerfectTUNES, log checkers, foobar2000, and the terms for querying AccurateRip/CTDB

### Takeaway
Several tools check already-ripped files against AccurateRip: PerfectTUNES (paid), foobar2000 (free, built into v2), CUETools and small open-source CLIs (ARver, flaccuraterip). On macOS the maintained option is XLD (build 20261212, released 12 Dec 2026). AccurateRip's official terms require **prior agreement for any third-party access**: free for non-commercial use, a licence for commercial use. CTDB adds a whole-disc CRC with "N/M" confidence and parity-based repair, but its third-party terms could not be verified. Community log checkers show a 0–100 score, itemised deductions and a checksum state. That is a ready model for extending FC's EAC-only log parser.

### Cited Findings

#### AccurateRip: third-party access terms
- The official third-party access page says access to the AccurateRip database from third-party applications, **including open-source access routines, requires prior agreement**. The reasons given are server capacity, compatibility checks and protecting the database's quality and reputation. The page also says the database is copyrighted and access is restricted to approved programs. Source: [AccurateRip: 3rd-party access](https://www.accuraterip.com/3rdparty-access.htm)
- The homepage says access is **free for non-commercial usage**, while commercial usage is restricted to prior agreement. The third-party page adds that commercial use needs an **AccurateRip commercial licence**, with details by e-mail through dBpoweramp's contact page. Sources: [AccurateRip home](https://www.accuraterip.com/); [3rd-party access](https://www.accuraterip.com/3rdparty-access.htm)
- **Submissions** (secondhand, not official): according to a whipper GitHub discussion, only dBpoweramp and EAC submit results, through a DLL licensed from Illustrate. Other rippers can look up drive offsets and check rips but cannot submit. Source: [whipper issue #36](https://github.com/whipper-team/whipper/issues/36)
- Precedent for an open-source verifier: ARver ("Application for verifying CD rips using AccurateRip database") says it uses the database with permission. Sources: [ARver (GitHub)](https://github.com/arcctgx/ARver); [ARver LICENSE (GitLab)](https://gitlab.com/arcctgx/ARver/-/blob/master/LICENSE)
- A developer of a free, non-commercial media-library app asked Illustrate for permission and protocol details on the dBpoweramp developers' forum. No reply was visible in the search results. Source: [dBpoweramp forum, "AccurateRip integration request for a freeware media library app"](https://forum.dbpoweramp.com/forum/other-topics/developers-corner/340238-accuraterip-integration-request-for-a-freeware-media-library-app)
- The Rubyripper project's AccurateRip research page suggests asking the AccurateRip developer for a use licence. Source: [Rubyripper wiki: AccurateRip research](https://github-wiki-see.page/m/bleskodev/rubyripper/wiki/AccurateRip_Research.wiki)
- Forum views conflict with the official page. One Hydrogenaudio commenter called AccurateRip free with no restrictions. Another thread says AccurateRip is not available under a GPL-compatible licence (an issue raised for CDex). The official pages take precedence. The search summary did not say which of the two threads holds which statement. Sources: [Hydrogenaudio topic 37945](https://hydrogenaudio.org/index.php/topic,37945.0.html); [Hydrogenaudio topic 125826](https://hydrogenaudio.org/index.php/topic,125826.0.html)

#### CUETools Database (CTDB) and CUETools
- **How it identifies a rip:** CTDB uses a CRC32 of the whole disc image, which also serves as the rip ID (CTDBID). Each entry stores:
  - a 16-byte offset-finding checksum, which detects offset differences even in damaged rips;
  - a separate recovery record of about 180 KB, downloaded only for verification or repair.

  Sources: [CUETools wiki: CUETools Database](http://cue.tools/wiki/CUETools_Database); [Hydrogenaudio: How "sure" is the CUETools repair result?](https://hydrogenaudio.org/index.php/topic,126590.0.html)
- **Repair** uses the recovery record, which is parity data likened to Parchive. The record is uploaded together with the offset-finding checksum and CRC32 of the first unique rip submitted with sufficient quality. Source: [Hydrogenaudio topic 126590](https://hydrogenaudio.org/index.php/topic,126590.0.html)
- **How confidence is shown:** results are shown as "N/M" confidence. Community advice, all from the same thread:
  - 2/M or higher means the stored rip is probably undamaged.
  - Repairing from a 1/M record is discouraged.
  - EAC 1.0 beta 2–4 could report 100% quality for worse rips, so a bad recovery record can enter CTDB.

  Source: [Hydrogenaudio topic 126590](https://hydrogenaudio.org/index.php/topic,126590.0.html)
- **Limits:** CTDB works at disc level, so if one track is damaged beyond repair it cannot say which one. Repair needs enough matching samples; if no choice window appears, there are 0–1 usable records. Sources: [Hydrogenaudio topic 126590](https://hydrogenaudio.org/index.php/topic,126590.0.html); [CUETools wiki](http://cue.tools/wiki/CUETools_Database)
- **How repair is run:** a user guide describes running repair through CUETools' Encode action with repair enabled, writing new files to another folder. Source: [StorageForum guide on recovering a damaged CD](https://www.storageforum.net/forum/threads/my-experience-ripping-a-damaged-bad-cd-how-to-possibly-recover-it-v-guide.11322/)
- **Related tools and docs:**
  - CUETools can write a verification log. Source: [third-party how-to](https://captainrookie.com/how-to-use-cuetools-verification-log-feature/)
  - EAC gets CTDB support through a plugin. Source: [CUETools wiki: CTDB EAC Plugin](http://cue.tools/wiki/CTDB_EAC_Plugin)
  - A third-party Python client documents the CTDB lookup API. Source: [python-cuetoolsdb api.org](https://github.com/bmwalters/python-cuetoolsdb/blob/main/api.org)
  - CUETools is developed in a public GitHub repository (gchudov/cuetools.net). Source: [cuetools.net issue #389](https://github.com/gchudov/cuetools.net/issues/389)
  - dBpoweramp users have requested CTDB support on its wish-list forum. Source: [dBpoweramp forum: CUETools DB Support](https://forum.dbpoweramp.com/forum/other-topics/wishlist/20323-cuetools-db-support)

#### dBpoweramp PerfectTUNES: AccurateRip for existing rips, Album Art, ID Tags, De-Dup, Fix Albums
- **Modules:** AccurateRip, Album Art ("add missing covers"), ID Tags ("effortlessly edit metadata") and De-Dup. The search summary also mentioned ReplayGain on the same page; this is n/v. The feature called "Art Fixer" in older material appears under the name "Album Art" here. Sources: [PerfectTUNES](https://www.dbpoweramp.com/perfecttunes); [PerfectTUNES help](https://www.dbpoweramp.com/Help/PerfectTUNES/)
- **AccurateRip module:** checks already-ripped lossless tracks, which helps when the ripper could not check them. It states: "Albums cannot be checked if they are: lossy (mp3, aac), or incomplete (missing tracks)". Matches are scored by confidence. Source: [PerfectTUNES help: AccurateRip](https://www.dbpoweramp.com/Help/perfecttunes/accuraterip)
- **De-Dup:** lists duplicate tracks. Later versions added mass delete and a rule for keeping the better copy: "Lossless preserves the higher quality original (first on bit depth, then sample rate)". Source: [PerfectTUNES version changes (Windows)](https://forum.dbpoweramp.com/forum/read-only/news-updates-read-only/29325-perfecttunes-version-changes-windows)
- **Fix Albums:** the page where fixes are applied. A version note mentions an "Album Art" option on it, and recent changes improved internet art search and added a multi-disc box-set setting. Sources: [PerfectTUNES version changes](https://forum.dbpoweramp.com/forum/read-only/news-updates-read-only/29325-perfecttunes-version-changes-windows); [PerfectTUNES](https://www.dbpoweramp.com/perfecttunes)
- **Free mode and trial:** "Album Art: displays possible matches, but will not save art · ID Tags: does not write ID Tags, but does allow browsing and shows recommendations · De-Dup: shows duplicates but does not enable deletion". A fully functional 21-day trial is also offered. Source: [PerfectTUNES](https://www.dbpoweramp.com/perfecttunes)
- **Version:** a third-party portable-software site lists R2026.09.25; reliability is low. The official version history is at versions.dbpoweramp.com (not opened). The official changelog thread is labelled "[Windows]". Sources: [FC Portables listing](https://www.fcportables.com/perfecttunes-portable/); [Illustrate versions](https://versions.dbpoweramp.com/?appid=8); [changelog thread](https://forum.dbpoweramp.com/forum/read-only/news-updates-read-only/29325-perfecttunes-version-changes-windows)

#### XLD (X Lossless Decoder), the macOS ripper and converter
- **Release status:** the latest build is xld-20261212, a SourceForge file dated 12 Dec 2026. MacUpdate's notes for it mention multi-drive ripping and a Discogs access-token option. Sources: [XLD home](https://tmkk.undo.jp/xld/index_e.html); [SourceForge files](https://sourceforge.net/projects/xld/files/); [MacUpdate](https://x-lossless-decoder.macupdate.com/)
- **Homebrew:** the cask still points to 20250302 and is marked **disabled**, so Homebrew is not a reliable install route. Source: [Homebrew cask xld](https://formulae.brew.sh/cask/xld)
- **AccurateRip features:** XLD's version history includes AccurateRip support, checking **files already on disk** against AccurateRip, and showing alternate offset candidates. The Hydrogenaudio wiki notes that XLD uses the AccurateRip database to match checksums between many rips. Sources: [XLD home](https://tmkk.undo.jp/xld/index_e.html); [Hydrogenaudio wiki: XLD](https://wiki.hydrogenaudio.org/index.php?title=XLD)
- **Price and databases:** an unofficial XLD information site calls it free and lists AccurateRip, MusicBrainz and freedb/gnudb as its database sources. It does not mention CTDB. Source: [xlosslessdecoder.com (unofficial)](https://xlosslessdecoder.com/)

#### foobar2000: foo_verifier, now built into v2
- **What it checks:**
  - It checks media files for decoding errors, but for most formats it only catches errors that **abort decoding**.
  - It checks and displays MD5 and CRC32 for some formats.
  - It is run from Utilities › Verify integrity.

  Source: [Hydrogenaudio wiki: File Integrity Verifier (foo_verifier)](https://wiki.hydrogenaudio.org/index.php?title=Foobar2000%3AComponents%2FFile_Integrity_Verifier_%28foo_verifier%29)
- **AccurateRip:** it verifies complete disc rips against AccurateRip with a per-track line such as "Accurately ripped, confidence: 6" (2009 forum example). The feature was rewritten in v1.4 to follow the AccurateRip v2 specification, and the verbose AccurateRip output option was removed in v1.4.3 (17 Apr 2023). Sources: [Hydrogenaudio topic 75253](https://hydrogenaudio.org/index.php/topic,75253.0.html); [foo_verifier releases](https://www.foobar2000.org/components/view/foo_verifier/releases)
- **Status:** the component is **obsolete in foobar2000 v2.0+ because the functionality is built in.** Source: [Hydrogenaudio wiki](https://wiki.hydrogenaudio.org/index.php?title=Foobar2000%3AComponents%2FFile_Integrity_Verifier_%28foo_verifier%29)
- **Audio-only MD5:** for an MD5 of the audio alone (any format), forum users point to the separate component foo_audiomd5. They warn that retagging can occasionally change the file length that ffmpeg reports, which causes false MD5 changes. Source: [Hydrogenaudio: Verify lossy file integrity?](https://hydrogenaudio.org/index.php/topic,124296.0.html)

#### Ripping-log checkers
- **OPSnet Logchecker** ("Logchecker for parsing and scoring logs coming from CD ripping programs") scores EAC and XLD logs.
  - The rippers' own log checkers are closed source, so it validates EAC and XLD log checksums through external methods: OPS's own `eac_logchecker.py` and `xld_logchecker.py`.
  - Its output lists ripper, version, language, score, a checksum state (e.g. `checksum_ok`) and **itemised deductions with point values**.

  Sources: [OPSnet/Logchecker](https://github.com/OPSnet/Logchecker); [Logchecker README](https://github.com/OPSnet/Logchecker/blob/master/README.md)
- A Logchecker fork commit adds "checksum states, to differentiate between a missing or invalid checksum". Source: [commit 6290c25](https://github.com/tongyifan/Logchecker/commit/6290c25de7e787f3f088567aaca86950751ba40c)
- **Example EAC deductions** (third-party guide; check against current OPS rules):
  - missing log checksum on EAC ≥ 1.0: −15;
  - ripping with EAC ≤ 0.95: −30;
  - null samples not used in CRC calculations: −1;
  - AccurateRip not used: −5.

  Source: [grey.fail: Spotting critical mistakes in EAC logs](https://wiki.grey.fail/books/the-grey-audio-reference/page/spotting-critical-mistakes-in-eac-logs)
- **djl/logchecker**, a Rust port of Logchecker:
  - it checks log checksums natively since upstream 0.14.4;
  - a multi-entry EAC log gets the verdict of its worst entry, so its scores can differ from older OPS output.

  Source: [djl/logchecker](https://github.com/djl/logchecker)
- **Cambia** describes itself as a "compact disc ripper log checking utility". It supports **EAC, XLD, whipper and CUERipper** logs and scores them based on the OPS log checker. Source: [arg274/cambia](https://github.com/arg274/cambia)
- The **Music Hoarders community guide** recommends Cambia. By the project's own claim, Cambia supports more log types and parses logs more accurately, with multiple scoring systems planned; the OPS checker is offered as an alternative. The guide says to recheck the ripper configuration if a log scores below 100%. It lists EAC (Windows), **XLD (macOS)** and whipper (Linux) as the rippers. Sources: [musichoarders.xyz: Ripping CDs](https://musichoarders.xyz/guides/ripping-cds); [wiki page source](https://notabug.org/musichoarders/wiki/src/master/docs/guides/ripping-cds/index.md)
- **CD-Log-Checker-GUI** is a portable **Windows** GUI for hbcl, an EAC/XLD log checker. Source: [AgiLityOps/CD-Log-Checker-GUI](https://github.com/AgiLityOps/CD-Log-Checker-GUI)
- **whipper** is a Linux "CD ripping utility focusing on accuracy over speed". Source: [whipper man page (Debian)](https://manpages.debian.org/bookworm/whipper/whipper.1)
- **flaccuraterip** is a Haskell CLI: "Verify FLAC files ripped form CD using AccurateRip". Source: [Hackage: flaccuraterip](https://hackage.haskell.org/package/flaccuraterip)

#### What FlacCompagnon does today in this area
- **EAC log parser [FC: partial]:**
  - It reads English and French EAC track blocks (UTF-8, UTF-16 with BOM, Windows-1252).
  - It keeps the AccurateRip/CTDB lines from the log, with their version and confidence text, **without a fresh database lookup** [FC: gap for an online lookup].
  - An EAC log checksum is reported as **"present but unvalidated"** [FC: gap for checksum validation].
  - Other languages and whole-image/range rips cannot be compared automatically.

  Source: [docs/eac.md](../../../docs/eac.md)
- **Comparing current files with the log [FC: covered for EAC]:**
  - FC recomputes IEEE CRC32 over the original 44.1 kHz/16-bit PCM, using the null-sample policy from the log.
  - Lossy files, changed rate or precision, ambiguous filenames and incomplete sessions stay "non-comparable".
  - The docs state that matching CRCs show agreement with the supplied log, "not an independently authenticated original CD".

  Source: [docs/eac.md](../../../docs/eac.md)
- **Whole-file hashes [FC: covered]:** whole-file MD5, CRC32 and SHA-256 are computed in one read. A `reference_digest` is kept separately so repeated checks cannot silently adopt a changed file. Source: [docs/eac.md](../../../docs/eac.md)
- **Online lookups:** FC already has online tag-lookup providers in `src-tauri/src/lookup/` ("one file per provider"). Source: [AGENTS.md](../../../AGENTS.md)

### Inferences
- FC already does the hard part of AccurateRip-style verification: it decodes exactly to PCM and computes per-track CRC32s against a reference (the log). An AccurateRip check would add:
  - AccurateRip v1/v2 per-track checksums computed from the same decode;
  - the disc table of contents (TOC), taken from the retained EAC TOC, a CUE sheet or track lengths;
  - an **opt-in** HTTP lookup, so the "offline by default, no telemetry" promise still holds.

  Like PerfectTUNES, it should show explicit "not checkable" states for lossy files, incomplete albums and non-CD formats, which matches FC's existing "non-comparable" wording.
- **Permission:** even as a free, MIT/MPL project, FC would need **prior agreement from Illustrate** before querying AccurateRip. ARver's "used with permission" shows that agreement is obtainable. This is a step for the maintainer (e-mail), not an engineering question. Submitting results is effectively closed to non-licensed rippers and is not needed for verification.
- **How to present results**, following the tools above:
  - per track: "Accurately ripped (AR v2, confidence N)", with "not in database" kept distinct from "mismatch";
  - per album: a summary line;
  - CTDB: "N/M" with the ≥2 rule of thumb explained.
- **XLD log support** (then whipper and CUERipper) is the most Mac-relevant rip-verification item. XLD is the maintained macOS secure ripper and the macOS ripper named by the community guide, but FC's parser accepts only English and French EAC logs. A Mac user's rips are therefore mostly outside FC's current log comparison.
- **A score with itemised deductions and a checksum state** (OPS/Cambia style) needs no database and fits FC's "evidence, not verdict" style. Validating EAC/XLD log checksums is another matter: the community relies on reverse-engineered algorithms because the rippers' checkers are closed source. Under AGENTS.md (implement from specifications, not other projects' code), FC should keep "present but unvalidated" unless the maintainer accepts a documented specification.
- **CTDB:** verification (whole-disc CRC plus confidence) is a natural opt-in companion to AccurateRip. CTDB **repair** downloads parity data and writes new audio files, which is scope creep for an analysis-first, non-destructive app.
- **Naming:** AGENTS.md requires checking that a new feature name is not already in use. Names such as "Logchecker", "PerfectTUNES", "De-Dup" and "Perfect Meta" are taken.

### Gaps
- **CTDB terms of use** for third-party lookups were not found; cue.tools could not be fetched. Unverified lead: CTDB is already used by several third-party programs (CUERipper, the EAC plugin, possibly XLD), but no public licence or terms text was seen.
- **XLD:** CTDB support, licence and source availability, and the exact log format (including its "AccurateRip summary") are n/v. Unverified lead from background knowledge: XLD's logs include AccurateRip and CTDB result lines.
- **PerfectTUNES / dBpoweramp:**
  - price is n/v;
  - macOS availability is n/v; the "[Windows]" changelog label hints at a platform split;
  - the current dBpoweramp release number is n/v;
  - whether "Fix Albums" covers tag fixing beyond art is n/v.
- **CUETools/CUERipper** latest version and platforms are n/v. Unverified lead: a Windows .NET application, open source, 2.2.x series.
- **foobar2000 for Mac:** whether the Mac build includes Verify Integrity and AccurateRip checking is n/v.
- **AccurateRip protocol:** no official public specification was found; known implementations rely on community research (e.g. the Rubyripper wiki). Whether that counts as "protocol documentation" under AGENTS.md is for the maintainer to decide.
- **Unverified leads not researched:** cyanrip (a cross-platform CLI ripper with AccurateRip) and EAC's own log-check utility.

## 2. File-integrity checkers: flac -t, foo_verifier, mp3val, MP3 Diags, mpck/mp3check, WavPack/Monkey's Audio

### Takeaway
Integrity tools fall into two families:
- **Decoder-based checks**, which ask "does it decode cleanly, and does the stored checksum match?": flac -t, foo_verifier / foobar2000 v2, and ffmpeg decode-to-null.
- **MP3 stream validators** (mp3val, MP3 Diags, mpck, mp3check). They parse frames and side headers and report sync loss, truncation, junk data, CRC errors and missing or inconsistent Xing/VBRI/LAME headers. Several of them also offer in-place "repair".

FC matches flac -t for FLAC, but has no stream-level validation for MP3/AAC and no native checksum check for formats such as WavPack or APE.

### Cited Findings
- **flac -t messages:**
  - A missing checksum gives "WARNING, cannot check MD5 signature since it was unset in the STREAMINFO". Source: [xiph/flac #155](https://github.com/xiph/flac/issues/155)
  - In flac 1.3.0 the same warning wrongly appeared when the MD5 began with two zero bytes; this was not seen in 1.3.1. Source: [xiph/flac #192](https://github.com/xiph/flac/issues/192)
  - A corrupt file produced repeated LOST_SYNC and bad-header errors, then a final "MD5 signature mismatch". Source: [xiph/flac #464](https://github.com/xiph/flac/issues/464)
- **Missing MD5 in practice** (secondary blog): some encoders (certain rippers, some streaming rips, early hardware) leave the MD5 unset. FLAC frame CRCs still catch damage, and re-encoding (`flac -8 --verify`) adds an MD5. Source: [FlaccidPlayer blog: Bit rot is real](https://flaccidplayer.com/blog/verify-flac-integrity)
- **FC today [FC: covered for FLAC only]:**
  - FLAC statuses: `MD5 OK`, `MD5 MISMATCH`, `No MD5 signature`, `MD5 present (unverified)` and `MD5 check error`.
  - The docs state: "The check applies only to FLAC."
  - "A zero reference still requires complete decoding and is reported as absent, never as a match."

  Sources: [docs/flac-md5.md](../../../docs/flac-md5.md); [README](../../../README.md)
- **FC CLI:** `-a flac-md5` uses `flac -t` when the optional `flac` executable is on PATH, and the internal verifier otherwise. Source: [README](../../../README.md)
- **foo_verifier / foobar2000 v2:** checks for decoding errors (for most formats only errors that abort decoding), and checks and displays MD5/CRC32 where the format stores them; see section 1. Source: [Hydrogenaudio wiki](https://wiki.hydrogenaudio.org/index.php?title=Foobar2000%3AComponents%2FFile_Integrity_Verifier_%28foo_verifier%29)
- **mp3val 0.1.8**
  - **Warnings it describes:**
    - "VBR detected, but no VBR header is present". Files encoded with VBR should have a Xing or VBRI header, otherwise seeking can break; the manual says fixing this is planned for "future versions".
    - Truncated files, or garbage at the end of the file.
    - CRC-protected frames whose checksum is wrong. Only a minority of files are CRC-protected.

    Source: [MP3val 0.1.8 manual](https://mp3val.sourceforge.net/docs/manual.html)
  - **The missing VBR header cannot be fixed by mp3val:** several users report it. A Winamp forum reply explains that mp3val "only repairs things which it has detected as wrong" and suggests VBRFix instead. Sources: [Ray Woodcock (2012)](http://raywoodcockslatest.blogspot.com/2012/02/windows-7-verify-or-validate-mp3s.html); [dBpoweramp forum](https://forum.dbpoweramp.com/printthread.php?page=1&pp=15&t=40505); [Winamp forums](https://forums.winamp.com/forum/winamp/winamp-discussion/291746-strange-issue-bad-broken-file); [mp3val feature request #7](https://sourceforge.net/p/mp3val/feature-requests/7/)
  - **Workaround:** foobar2000's "Fix VBR MP3 header" utility fixed a wrong-duration case for one user. Attribution between the two linked threads is uncertain. Sources: [MusicBee forum](https://getmusicbee.com/forum/index.php?topic=29438.0); [dBpoweramp forum](https://forum.dbpoweramp.com/printthread.php?page=1&pp=15&t=40505)
- **MP3 Diags**
  - **Fixes ("transformations"):**
    - "Repair VBR data" adds a Xing header to VBR files that lack one, removes VBRI headers and replaces a Xing header it judges wrong.
    - "Rebuild VBR data" creates a fresh Xing header.
    - "Remove all non-audio streams" also strips Xing and LAME headers.

    Source: [MP3 Diags: transformations](https://mp3diags.sourceforge.net/145_transformations_list.html)
  - **Header policy:** it treats LAME headers like Xing headers, recommends adding a Xing header where it is missing, and prefers Xing over VBRI. Source: [MP3 Diags: MP3 introduction](https://mp3diags.sourceforge.net/020_mp3_introduction.html)
  - **How results are presented:**
    - Per-file "notes" with short codes, for example `bg` (VBR audio without a Xing header), `bh` (Xing header counted in the audio frame count) and `bc` (frame-count mismatch between Xing and the stream).
    - A user-configurable **Ignored Notes** list.
    - Warnings are shown in black and errors in red.

    Sources: [Ray Woodcock: MP3 Diags codes](https://raywoodcockslatest.wordpress.com/2017/01/21/mp3-diags-codes/); [Ray Woodcock: Using MP3 Diags](https://raywoodcockslatest.wordpress.com/2014/12/06/mp3-diags/)
  - **Latest release found:** 1.5.03 (9 Jan 2024). It fixed a crash with network and USB drives, and "Repair VBR data" no longer deletes self-counting headers because they may hold gapless-playback data. Source: [MP3 Diags blog](https://mp3diags.blogspot.com/)
- **mpck / Checkmate MP3 Checker**
  - Licence and platforms: GPL; Checkmate is a **Windows** GUI and `mpck` is a multi-platform CLI. Sources: [Sjord/checkmate](https://www.github.com/Sjord/checkmate); [AlternativeTo](https://alternativeto.net/software/checkmate-mp3-checker/about)
  - What it checks: whether frames are where they should be, whether frame headers are correct, and whether they are consistent across the file. Source: [DragonFly dports README (checkmate-0.21)](https://grok.dragonflybsd.org/xref/dports/audio/checkmate/checkmate-0.21/README.md)
  - Output: a per-file summary of frames, bitrate, duration, "unidentified" bytes, errors and a final result such as "Ok". Source: [Sjord/checkmate](https://www.github.com/Sjord/checkmate)
- **mp3check 0.8.7** (Debian/Ubuntu): checks Layer 3 CRCs and has options to ignore truncated last frames. Source: [Ubuntu man page mp3check](https://manpages.ubuntu.com/manpages/jammy/man1/mp3check.1.html)
- **ffmpeg as a checker:** a repair-guide site describes checking MP3 files with mp3val and FFmpeg. It advises leaving files that play correctly but show a wrong duration as they are, or rebuilding the VBR header with a tool that supports it. Source: [mp3.repair: How to check MP3 files for errors](https://mp3.repair/articles/check-mp3-files-for-errors)
- **Integrity checks in uploader tooling:** the smoked-salmon uploader added "Integrity checks: MQA on every file, re-check after sanitizing, mp3val damage". Uploader tools chain integrity, MQA and validator checks before sharing. Source: [smoked-salmon PR #525](https://github.com/smokin-salmon/smoked-salmon/pull/525)

### Inferences
- **An "Integrity" verdict for every format** is the gap that best fits FC. Possible states:
  - OK;
  - decode errors (count and first timestamp);
  - truncated;
  - trailing junk;
  - header inconsistency (VBR without Xing, Xing frame count ≠ stream);
  - checksum mismatch;
  - no checksum.

  It can reuse FC's fixed status colours (`--ok/--warn/--bad`, AGENTS.md) and sit next to the existing FLAC MD5 column.
- **Severity levels and a per-note "ignore" list** (MP3 Diags) would prevent alarm fatigue. Many MP3 "errors" are cosmetic; a missing VBR header only affects seeking and duration display.
- **Repair in place** (mp3val fixes, MP3 Diags transformations) conflicts with FC's non-destructive design: conversion "never touches your original files" ([README](../../../README.md)). FC should at most explain the problem or write a fixed copy.
- **Bit-rot detection over time** needs stored reference hashes. FC already keeps a `reference_digest` ([docs/eac.md](../../../docs/eac.md)), and the CLI reuses measurements from earlier JSON reports when size and modification time match ([docs/cli.md](../../../docs/cli.md)). A "re-verify library against last report" action is therefore a small step, and it is also the natural first use of a future results cache.
- **An audio-only hash for non-FLAC formats** (the foo_audiomd5 idea) would help integrity (detect audio changes after retagging) and duplicate finding. FC's native decoders avoid the ffmpeg duration-drift problem reported for that component.
- **MQA flagging** appears in uploader integrity pipelines; FC's status for it is not stated in the brief (possible gap, n/v).

### Gaps
- **WavPack, Monkey's Audio, TAK and OptimFROG** verification modes were not researched; the search budget was exhausted. Unverified lead: WavPack stores per-block checksums and an optional MD5 (verified with `wvunpack -v`), and Monkey's Audio stores an MD5 checked by its "verify" mode. Checking these natively would extend FC's FLAC-MD5 idea to every lossless format that has a checksum.
- **mp3val:** the last release date, licence and macOS build are n/v. Unverified lead: 0.1.8 (around 2009) is the final version, under the GPL.
- **MP3 Diags:** macOS availability and any release after 1.5.03 are n/v.
- **mpck:** which conditions turn the result from "Ok" into an error (truncation, CRC) is n/v.
- **Community workflows:** Reddit threads (r/musichoarder, r/datahoarder) on integrity workflows could not be reached.

## 3. Encoder identification (EncSpot, mp3guessenc and successors) and its value for fake-lossless and lossy-bitrate checks

### Takeaway
EncSpot is long abandoned and was unreliable even when active. mp3guessenc (0.27.5 documented, maintained by Elio Blanca) is the reference tool:
- it reads Xing/Info/LAME/VBRI headers and every tag type;
- it can verify the LAME tag's music CRC;
- it always prints a guessed encoder name.

The LAME Info-tag specification is public. For FC this is cheap, specification-based metadata that sharpens lossy-file checks: the declared preset, bitrate and lowpass can be compared with the measured cutoff. It cannot reveal the lossy ancestry of a FLAC, because no encoder header survives a transcode to FLAC.

### Cited Findings
- **EncSpot status:**
  - It stopped being maintained "ages ago", and by 2004 its website survived only as an archived copy. Source: [Hydrogenaudio: MP3 Encoder Identification](https://hydrogenaudio.org/index.php/topic,11785.0.html)
  - Users found it unreliable: it misidentified several encoders, and one user said it "cannot reliably identify" the MP3 encoder. Source: [Hydrogenaudio: EncSpot accuracy and alternatives?](https://hydrogenaudio.org/index.php?topic=98284.0)
  - It was based on Naoki Shibata's mp3guessenc. A 2024 post lists EncSpot as deprecated abandonware and recommends mp3guessenc; the search summary did not say which thread holds that post. Sources: [Hydrogenaudio topic 11785](https://hydrogenaudio.org/index.php/topic,11785.0.html); [Hydrogenaudio topic 98284](https://hydrogenaudio.org/index.php?topic=98284.0)
- **mp3guessenc**
  - Detects Xing, LAME and VBRI tags, plus ID3v1/v2, APEv1/v2, Lyrics3 v1/v2 and MusicMatch tags. Maintained by Elio Blanca since 2011. Source: [mp3guessenc home](https://mp3guessenc.sourceforge.io/)
  - The SourceForge listing advertises "verify integrity of lame tag" and credits the original project by Naoki Shibata. Source: [SourceForge: mp3guessenc](https://sourceforge.net/projects/mp3guessenc/)
  - The man page for **0.27.5** lists `-v` (show the VBR info tag) and `-r` (verify the music CRC when a LAME tag is found; described as expensive), and says the guessed encoder name is always printed. Source: [Ubuntu man page mp3guessenc-0.27.5](https://manpages.ubuntu.com/manpages/jammy/man1/mp3guessenc.1.html)
  - It analyses MPEG audio files. Source: [audio-file.org](https://audio-file.org/2018/11/16/mp3guessenc-analyze-audio-mpeg-files/)
- **LAME Info tag specification:** the "Xing" identification string is replaced by "Info" in a CBR file. Source: [Mp3 Info Tag revision 1 specification](http://gabriel.mp3-tech.org/mp3infotag.html)
- **encspect** (smares, GitHub) appears to be a newer MP3 analysis project.
  - Its pull requests cover "Xing, Info, LAME and VBRI headers, encoder detection, and finding severities" and "LAME alpha, beta and release names".
  - One PR notes that a LAME tag needs a real prefix (`LAME`, `L<digit>.<digits>`, `Lavc` or `Lavf`), "as mp3guessenc and ffmpeg require".

  Sources: [encspect PR #8](https://github.com/smares/encspect/pull/8); [encspect PR #31](https://github.com/smares/encspect/pull/31)
- **FC today [FC: partial]:**
  - an **Encoder** column, read from tags only (a FLAC's Vorbis vendor string or an MP3's ID3v2 `TSSE` frame);
  - a **Bitrate** column showing the overall average (size × 8 ÷ duration, "the same figure a tool like MediaInfo calls the 'overall bit rate'");
  - a **Codec** column for multi-codec containers.

  Source: [README](../../../README.md)
- **FC transcode detection:** calibration of the AAC/MP3 lattice detector is labelled "preliminary", and "The score is not proof of provenance". Source: [README](../../../README.md)

### Inferences
- **Parse LAME/Xing/Info/VBRI headers** from the public specification. AGENTS.md treats format specifications as fair game. The result would be a line like "LAME 3.100 · VBR · preset/quality · lowpass · Info/Xing · tag CRC OK/BAD", where:
  - "Info" vs "Xing" shows CBR vs VBR directly;
  - a bad tag CRC hints at a damaged or edited stream.

  This is low effort and certain, unlike encoder *guessing*.
- **"Real bitrate" sanity check for lossy files** (the brief lists bitrate verification of lossy files as missing): combine the header facts with FC's existing (informational) spectral cutoff. Example: a "320 kbps CBR" whose cutoff sits near 16 kHz, or a LAME lowpass far above the measured cutoff, suggests an upconverted file. It must be labelled a heuristic: EncSpot's history shows how easily encoder or bitrate attribution goes wrong.
- **Guessing encoders of headerless MP3s** (FhG, Xing, Blade signatures) is lower value and historically unreliable, so it is a low priority.
- **For fake-lossless verdicts** encoder identification adds little: a lossy-to-FLAC transcode carries no encoder header. Only leftover tags help (e.g. a copied `TSSE`), which FC already shows. The main payoff is in lossy-file QA and "which copy is better" decisions (see section 5).
- **Presentation:** FC already has Codec, Bitrate and Encoder columns, so the new facts belong in an expandable "technical details" block or the planned in-app report rather than in more columns.

### Gaps
- **AAC encoder identification** (Apple/iTunes, Nero, FhG, FAAC signatures or metadata) was not researched; no tool comparable to mp3guessenc was found for AAC.
- **mp3guessenc:** licence and newest release are n/v.
- **EncSpot:** final release date and platform are n/v. Unverified lead: Windows, early 2000s.
- **encspect:** licence, platform and purpose are n/v.
- **MediaInfo:** unverified lead that it shows "Writing library" and LAME "Encoding settings" for MP3s.

## 4. Loudness and dynamics: TT DR / foo_dr_meter / Dynamic Range Database, rsgain/loudgain, MasVis, Loudness Penalty, DROffline MkII

### Takeaway
- **DR culture among collectors** centres on:
  - the Pleasurize Music Foundation (TT) DR formula;
  - foo_dr_meter (1.0.8, June 2026, whose algorithm was aligned with MAAT DROffline MkII in 1.0.6);
  - the shareable `foo_dr.txt` album log, a format kept compatible with the Dynamic Range Database (dr.loudness-war.info).
- **ReplayGain 2.0 tagging** is dominated by rsgain (cross-platform, including macOS); loudgain has had no release since 2019.
- **Producer tools** show per-service streaming penalties (Loudness Penalty), PSR/DRi (DROffline MkII) and per-album HTML plots (MasVis).

FC already measures per-file DR, LUFS, LRA, true peak and max momentary/short-term loudness, plus album LUFS. Its gaps here are interoperability and presentation, not measurement.

### Cited Findings
- **foo_dr_meter** (by Case) is a "simple Dynamic Range meter based on DR estimation formula published by Pleasurize Music Foundation". Source: [foobar.hyv.fi: DR Meter](https://foobar.hyv.fi/?view=foo_dr_meter)
  - Version **1.0.8** was released on 14 Jun 2026.
  - Version **1.0.6** (17 Feb 2026) "adjusted DR calculation to closer match DROffline MkII".
  - Version **1.0.4** fixed use of an incorrect second-highest peak value, which could make DR read lower than expected.
  - The older foo_dynamic_range component is deprecated.
  - Older releases are also listed in the foobar2000 repository. Source: [foobar2000 repository](https://www.foobar2000.org/components/view/foo_dr_meter/release/1.0.3)
- **Audio Lens** (a foobar2000 seekbar) shows DR using the TT DR Offline Meter algorithm, matching foo_dr_meter. Source: [foo_audiolens](https://www.foobar2000.org/components/view/foo_audiolens)
- **fooyin-drmeter** is an offline TT DR14 meter plugin for the fooyin player. It writes **80-column `foo_dr.txt` logs** that follow foo_dr_meter v1.0.8 "for compatibility with dr.loudness-war.info". Source: [husubtw/fooyin-drmeter](https://github.com/husubtw/fooyin-drmeter)
- **Older DR guidance** (2016–17, Steve Hoffman forums): the database still accepted DR values calculated with the old algorithm. Treat this as historical, given the algorithm changes in 2026. Sources: [TT DR Meter thread](https://forums.stevehoffman.tv/threads/tt-dr-meter.635055/); [How to check the DR of a CD/FLAC](https://forums.stevehoffman.tv/threads/how-to-check-the-dynamic-range-of-a-cd-flac-file.1076869/)
- **rsgain**
  - Modes:
    - **Easy Mode** scans directories recursively with recommended presets, multithreaded, including directories that mix file types; `-S` skips files that already have tags.
    - **Custom Mode** offers scan-only, write or delete tags, a target loudness from −30 to −5 LUFS, and clipping protection (off by default).

    Sources: [complexlogic/rsgain](https://github.com/complexlogic/rsgain); [rsgain man page](https://www.mankier.com/1/rsgain); [CHANGELOG](https://github.com/complexlogic/rsgain/blob/master/CHANGELOG)
  - Opus has four tagging options, including writing R128 gain tags (with a −23 LUFS target). Sources: [rsgain man page](https://www.mankier.com/1/rsgain); [Hydrogenaudio wiki: rsgain](https://wiki.hydrogenaudio.org/index.php?title=Rsgain)
  - It writes tags to AIFF, APE, FLAC, MP2, MP3, MP4/M4A and Musepack, among others. Source: [rsgain man page](https://www.mankier.com/1/rsgain)
  - It runs on Windows, **macOS**, Linux, BSD and Android. Source: [complexlogic/rsgain](https://github.com/complexlogic/rsgain)
- **loudgain**
  - Visible releases run through 2019 (v0.6.x). Source: [Moonbase59/loudgain](https://github.com/Moonbase59/loudgain)
  - A MacPorts ticket calls it dormant and recommends rsgain, a "heavily modified fork… actively maintained". Source: [MacPorts ticket #60503](https://trac.macports.org/ticket/60503)
  - Debian's man page still says it is maintained on GitHub. Source: [Debian man page](https://dyn.manpages.debian.org/trixie/loudgain/loudgain.1)
- **mp3rgain** is a Rust tool for lossless MP3/AAC volume normalisation in the mp3gain/aacgain niche (docs.rs lists versions up to 3.4.0). Its README says the original mp3gain has been unmaintained since about 2015. Sources: [mp3rgain README v3.3.0](https://raw.githubusercontent.com/M-Igashi/mp3rgain/v3.3.0/README.md); [docs.rs mp3rgain 3.4.0](https://docs.rs/crate/mp3rgain/3.4.0)
- **MasVis**
  - A "free tool for analysis of mastering processing of audio files", downloaded from lts.a.se.
  - Users publish its output as **per-album HTML analysis pages** ("MasWeb").
  - Feature details such as crest factor and histograms could not be confirmed.

  Sources: [MasVis analysis example (ABBA, The Visitors)](https://www.lts.a.se/explorer/files/MasVis/Abba/TheVisitors/index.html); [tolvan.com MasWeb example](http://www.tolvan.com/masweb/Lompers/); [user-hosted example](https://user.faktiskt.io/svante/MasWeb/Soundtrack/Fifth%20Element/index.html)
- **Loudness Penalty (MeterPlugs)**
  - **Studio 1.5** (Jan 2026) is a standalone app that previews loudness normalisation on Apple Music, Spotify and YouTube. It has a new **report summarising measurements and predicted penalties**, and can **loudness-match albums and playlists**. Sources: [MeterPlugs press release](https://www.meterplugs.com/pr/library/2026/01/18MeterPlugs-Release-Loudness-Penalty-Studio-1-5); [KVR news](https://www.kvraudio.com/news/meterplugs-updates-loudness-penalty-studio-to-v1-5---30-off-65925)
  - The **original plugin** estimates how much YouTube, Spotify, TIDAL, Pandora and iTunes (Sound Check) will turn a track down or up. Source: [Rekkerd](https://rekkerd.org/meterplugs-launches-loudness-penalty-plugin-preview-loudness-normalization-in-your-daw/)
  - **Loudness Penalty 2** (June 2026):
    - It comes as AAX, AU and VST plugins (AU implies macOS) and adds Apple Music, Amazon, Deezer and Pandora.
    - It adds penalty scores for "Spotify Quiet (−19 LUFS)" and "Spotify Loud (−11 LUFS)", plus YouTube Music. The search summary gave −7 LUFS for YouTube Music, which looks implausible; verify before use.
    - A **block view shows whether peaks will clip after normalisation**.
    - It emulates Spotify Loud's limiter.

    Sources: [LP2 product page](https://www.meterplugs.com/loudness-penalty); [LP2 release blog](https://www.meterplugs.com/blog/2026/06/22/loudness-penalty-2-release.html)
  - **Targets in the user guides:** the plugin guide suggests a YouTube score of 0 to −2 with peaks at or below −1 dBTP; the Studio guide gives 0 to −3. Sources: [plugin guide (PDF)](https://www.meterplugs.com/files/loudness-penalty-guide.pdf); [Studio guide (PDF)](https://www.meterplugs.com/files/loudness-penalty-studio-guide.pdf)
- **MAAT DROffline MkII** (commercial)
  - **Measurements:** 24 in total, including **PSR** (sample peak to short-term loudness ratio) and integrated **DRi**. An older review counted 20 measurements and "six informative facets of each file or folder". Sources: [MAAT DROffline MkII](https://www.maat.digital/dro2/); [Fast and Wide review](https://www.fast-and-wide.com/equipment-releases/test-a-measurement/11455-maat-incorporated-droffline-mkii)
  - **Loudness and level metrics:** R128 metrics, maximum true peak, momentary and short-term loudness, sample peak (SPPM) and per-channel RMS. Thomann also lists loudness range and per-channel LUFS. Sources: [MAAT](https://www.maat.digital/dro2/); [Thomann](https://www.thomann.co.uk/maat_droffline_mkii.htm)
  - **Workflow:** batch measurement of a file or a whole directory in the background. Source: [MAAT](https://www.maat.digital/dro2/)
  - **Formats:** WAV, AIFF, BWF, FLAC and ALAC (ALAC on macOS only). Source: [Thomann](https://www.thomann.co.uk/maat_droffline_mkii.htm)
  - **Platform:** macOS 10.9+, Universal Binary 2. It pairs with the DRMeter MkII plugin, which can drag and drop files into the batch app. Sources: [MAAT](https://www.maat.digital/dro2/); [Plugin Boutique](https://www.pluginboutique.com/product/3-Studio-Tools/79-Metering/4111-DRMeter-MkII-)
  - **Retail listings:** [B&H](https://www.bhphotovideo.com/c/product/1564265-REG/surcode_3001_00324_000_maat_droffline_mkii.html)
- **FC today**
  - **Per-file measurements [FC: covered]:**
    - "Dynamics (DR)" estimates peak level against the RMS of the loudest 20% of sustained blocks. It is FC's own description, with no TT/foo_dr_meter compatibility claim [FC: partial for TT compatibility].
    - Integrated LUFS and LRA (EBU R128-style).
    - LUFS-M max and LUFS-S max.

    Source: [README](../../../README.md)
  - **Album-level [FC: partial]:**
    - Full analyses keep whole-album loudness evidence in JSON, plus an optional `album_integrated_lufs` CSV column.
    - The album-normalised preview applies one common gain to the album.
    - "ReplayGain scanning" is listed as an "easy future addition".
    - ReplayGain tags can be viewed and edited by hand in Extended tags.

    Source: [README](../../../README.md)

### Inferences
- **TT-compatible DR mode:** FC's DR follows the same idea (peak vs RMS of the loudest 20%) but makes no compatibility claim. A "DR (TT)" mode with an album **"Official DR"** value and a `foo_dr.txt`-style export would let users compare their files with dr.loudness-war.info entries and forum posts. The algorithm version should be printed in the log, because foo_dr_meter itself changed its calculation in 2026 (1.0.4 and 1.0.6). The implementation should come from the published PMF description, not from any meter's code (AGENTS.md).
- **ReplayGain 2.0 tag writing** is mostly plumbing. FC already has per-file integrated LUFS, true peak and album integrated LUFS, plus a tag-writing service. Useful additions modelled on rsgain:
  - an "Easy mode" that treats a folder as an album;
  - skip already tagged files;
  - optional clipping protection;
  - R128 tags for Opus.

  FC's own README calls this an easy addition.
- **A "streaming penalty" column** is almost free to compute from integrated LUFS and true peak: "Spotify −x dB, Apple Music −y dB, YouTube −z dB", plus a flag when a quiet audiophile master would be *raised* and then limited or clipped (the LP2 block view idea). The service targets must be sourced and maintained, so this belongs in the "nice-to-have, low effort" tier.
- **Comparing masters:** the DR Database lists several masters per album; a collector's real question is "which of my two versions is the better master?". An offline **side-by-side comparison** of two files or albums (DR, LUFS, LRA, true peak, clipping, cutoff and authenticity verdicts) meets the brief's missing "A/B comparison" and keeps FC offline.
- **PSR and PLR:** PSR (peak to short-term loudness) and PLR (true peak to integrated loudness) are trivial to derive from data FC already has. They give the "dynamics" area a modern metric next to DR.
- **Report format:** a MasVis-style static **HTML album report** is a natural export format for FC's planned in-app report view (summary, plots, per-track table).
- **Gain changes inside MP3/AAC frames** (the mp3gain/mp3rgain approach) are destructive edits and scope creep for FC; ReplayGain *tags* are enough.

### Gaps
- **TT DR Offline Meter** (the original Pleasurize Music Foundation tool): current status, platforms and download availability are n/v.
- **dr.loudness-war.info** (the Dynamic Range Database) was not fetched: how it presents albums, its submission rules and whether it has a public API are n/v.
- **MasVis:** feature list, platform and licence are n/v.
- **loudnesspenalty.com:** status of the free web analyser is n/v. Unverified lead: a free browser upload tool existed alongside the paid plugins.
- **DROffline MkII:** price and Windows availability are n/v.
- **rsgain:** licence and latest version are n/v.
- **Not researched:** Youlean Loudness Meter, Mastering The Mix EXPOSE, iZotope Insight, and Roon's DR/loudness display, which would be a good reference for how a library app presents DR.

## 5. Technical-metadata viewers and duplicate finders for music

### Takeaway
This area could only partly be verified, because the search budget ran out. Verified:
- PerfectTUNES De-Dup's "keep the better copy" rule (lossless first, then bit depth, then sample rate) and its mass delete;
- foo_audiomd5's audio-only MD5;
- FC's own building blocks: whole-file MD5/CRC32/SHA-256 (byte duplicates) and the FLAC STREAMINFO MD5 (audio duplicates among FLACs, unaffected by retagging).

FC has no grouping or best-copy logic. MediaInfo-style detail is partly present through the Codec, Bitrate and Encoder columns.

### Cited Findings
- **PerfectTUNES De-Dup** lists duplicate tracks, offers mass delete, and keeps "the higher quality original (first on bit depth, then sample rate)". In the free mode it "shows duplicates but does not enable deletion". Sources: [PerfectTUNES version changes](https://forum.dbpoweramp.com/forum/read-only/news-updates-read-only/29325-perfecttunes-version-changes-windows); [PerfectTUNES](https://www.dbpoweramp.com/perfecttunes)
- **foo_audiomd5** computes an MD5 of audio content only. Retagging can occasionally change what ffmpeg reads as the file length and so cause false changes. Source: [Hydrogenaudio: Verify lossy file integrity?](https://hydrogenaudio.org/index.php/topic,124296.0.html)
- **FC file fingerprints:**
  - Whole-file MD5 and CRC32 "identif[y] the _file as an object_ (checksum comparison, duplicate hunting, verifying a download)". Both are searchable, so a CRC32 pasted from an `.sfv` finds its file.
  - The FLAC MD5 column instead verifies the audio and "is unaffected by retagging".

  Source: [README](../../../README.md)
- **FC technical columns:**
  - **Codec** (inside multi-codec containers);
  - **Bitrate** ("the same figure a tool like MediaInfo calls the 'overall bit rate'");
  - **Encoder** (vendor string or `TSSE`);
  - **Modified**;
  - Hi-Res/DSD quality badges.

  Source: [README](../../../README.md)

### Inferences
Duplicates come in three levels:
1. **Byte-identical**: FC already computes file hashes, so it only needs grouping.
2. **Audio-identical despite different tags**: the FLAC MD5, or a decoded-PCM hash for other formats. Retagging does not affect it, and FC can compute it in its existing decode pass.
3. **Same recording, different encodes or masters**: needs acoustic fingerprinting (Chromaprint/AcoustID-like). It is heavier, and it must not merge genuinely different masters. The DR/LUFS comparison above helps tell them apart.

Other points:
- **Quality-aware choice of the copy to keep** would be FC's unique advantage over generic duplicate finders. PerfectTUNES ranks by "lossless, then bit depth, then sample rate", which would *prefer a fake 24/96 over a genuine 16/44.1*. FC can rank by **verified** quality, in this order:
  1. authentic lossless over upscaled or upsampled over transcoded;
  2. MD5 OK over MD5 mismatch;
  3. log- or AccurateRip-verified over unverified;
  4. then bit depth and sample rate.
- **Non-destructive rule:** never delete automatically. Mark the copies, move them to a chosen folder, or export a list, following FC's existing behaviour.
- **Results cache first:** a duplicate finder across sessions needs the missing results cache or library database. FC's JSON reuse and `reference_digest` are partial building blocks.
- **A MediaInfo-like "technical details" panel** could show:
  - container and codec profile;
  - encoder and settings (LAME header, see section 3);
  - channel layout;
  - which tag formats are present (ID3v1/v2/APE, as mp3guessenc lists them);
  - embedded cue sheet, padding, seek table;
  - FLAC STREAMINFO.

  This fits the planned in-app report better than more table columns.

### Gaps
All of the following are **unverified leads from background knowledge, not checked in this session**:
- **dupeGuru:** open source (GPL-3.0), Windows/macOS/Linux. Its Music mode compares filenames, tags or audio content. The last release may be 4.3.1 (2022), with maintenance slowing.
- **Czkawka / Krokiet:** Rust, MIT licence, cross-platform including macOS. A "Similar music" tool matches by tags or audio fingerprint; Krokiet is the newer GUI. This is a relevant Rust precedent at feature level only (do not read its code, per AGENTS.md).
- **Similarity:** Windows, free with a premium tier. It combines acoustic fingerprints and tag comparison, and has an experimental audio-quality analysis. Maintenance status unknown.
- **"AudioDupes":** could not be identified. It may be confused with "Audio Dedupe" (MindGems, Windows, paid) or Bolide Audio Comparer.
- **macOS-specific duplicate tools:** Tune Sweeper (Apple Music library) and Gemini 2 (general-purpose).
- **beets plugins:** `duplicates`, `chroma` (AcoustID), `badfiles` (runs external checkers such as mp3val and flac) and `replaygain`; also the third-party `beets-check`, which stores checksums to detect corruption over time.
- **MediaInfo** (MediaArea): BSD-2-Clause licence, Windows/macOS/Linux, with a Mac App Store edition. For LAME-encoded MP3s it shows "Writing library" and "Encoding settings".
- **Community demand:** Reddit (r/musichoarder, r/datahoarder) on de-duplication preferences was not reached.

## 6. Which features fit FlacCompagnon's scope, and which would be scope creep

### Takeaway
The best fits reuse FC's existing decode-and-measure pipeline and stay offline:
- XLD (then whipper/CUERipper) log support with OPS-style scoring;
- LAME/Xing header facts and a lossy "real bitrate" sanity check;
- an integrity verdict for every format;
- TT-compatible album DR logs;
- ReplayGain 2.0 writing;
- a streaming-penalty view;
- side-by-side comparison of masters;
- a quality-aware duplicate finder built on a results cache.

AccurateRip and CTDB verification fit the mission but need Illustrate's agreement (for AccurateRip) and an opt-in network mode. Ripping, CTDB or MP3 repair, fingerprint de-duplication at library scale and mastering-grade metering suites are scope creep.

### Cited Findings
- **FC architecture and rules** (all from [AGENTS.md](../../../AGENTS.md)):
  - `core` "must not depend on Tauri, and must not do I/O beyond reading the audio files it is given", so network lookups would live in the app layer, like the existing `src-tauri/src/lookup/` tag providers.
  - "Do not fetch, clone, or read another project's source… Reading a _format specification_ or _protocol documentation_ is fair game."
  - New user-facing names must be checked for clashes.
  - A comparison pass against overlapping tools is recommended before each release.
  - Status colours `--ok/--bad/--warn/--mid` each mean one specific thing.
- **FC's non-destructive design:** "Converting never touches your original files", and existing destination files are never replaced. Source: [README](../../../README.md)
- **Existing building blocks:**
  - The CLI reuses measurements from existing JSON reports when size and modification time match. Source: [docs/cli.md](../../../docs/cli.md)
  - `album_integrated_lufs` and whole-album loudness evidence are kept. Source: [README](../../../README.md)
  - The README lists "ReplayGain scanning" as an easy future addition. Source: [README](../../../README.md)
- **External constraints:**
  - AccurateRip requires prior agreement and a licence for commercial use. Source: [AccurateRip 3rd-party access](https://www.accuraterip.com/3rdparty-access.htm)
  - PerfectTUNES cannot check lossy or incomplete albums. Source: [PerfectTUNES help](https://www.dbpoweramp.com/Help/perfecttunes/accuraterip)
  - CTDB repair writes new files from parity data. Source: [StorageForum guide](https://www.storageforum.net/forum/threads/my-experience-ripping-a-damaged-bad-cd-how-to-possibly-recover-it-v-guide.11322/)
  - mp3val and MP3 Diags repair MP3 files in place. Sources: [MP3val manual](https://mp3val.sourceforge.net/docs/manual.html); [MP3 Diags transformations](https://mp3diags.sourceforge.net/145_transformations_list.html)

### Inferences
**Prioritised feature list.** Effort (S/M/L) and fit are my estimates.

| # | Feature for FC | Inspired by | FC today | Fit | Effort | Notes / risks |
|---|---|---|---|---|---|---|
| 1 | Parse **XLD** logs (then whipper, CUERipper; dBpoweramp if its logs are usable) and compare current files with them | XLD, Cambia, OPS Logchecker | gap (EAC EN/FR only) | Core | M | Most relevant for Mac users; reuses the existing CRC32 comparison **Update 22.12: partly done** (XLD parser in `core`, PR #34; whipper, CUERipper and dBpoweramp open). |
| 2 | **Rip-log score** with itemised deductions and a checksum state ("missing / present-unvalidated / valid") | OPS Logchecker, Cambia, djl/logchecker | partial | Core | S–M | Validating checksums needs a specification (AGENTS.md); otherwise keep "unvalidated" |
| 3 | **Integrity verdict for every format** (decode errors with positions, truncation, junk, header consistency, native checksums of WavPack/APE) | foo_verifier, mp3val, mpck, MP3 Diags, flac -t | partial (FLAC only) | Core | M | Report only, no in-place repair; severity levels plus an ignore list |
| 4 | **LAME/Xing/Info/VBRI header facts** (encoder version, CBR/VBR/ABR, quality, lowpass, tag CRC) | mp3guessenc, LAME Info-tag specification | partial (Encoder from tags) | Core | S | Specification is public; certain facts, unlike encoder guessing |
| ~~5~~ | ~~**"Real bitrate" sanity check for lossy files** (declared bitrate/lowpass vs measured cutoff)~~ | ~~mp3guessenc, FtF (another researcher's topic)~~ | ~~gap~~ | ~~Core/adjacent~~ | ~~M~~ | ~~Must be labelled heuristic; needs corpus validation~~ **Done (Est. bitrate with ⚠, 25.12, `b3983dd`, PR #44; cutoff-based).** |
| 6 | **TT-compatible DR**, album "Official DR", `foo_dr.txt`-style export | foo_dr_meter, TT DR, DR Database | partial | Adjacent | S–M | Print the algorithm version; implement from the PMF description |
| 7 | **ReplayGain 2.0 tag writing** (track/album gain and peak, R128 for Opus, skip existing) | rsgain | gap (measurements exist) | Adjacent | S–M | README already calls it easy; write tags only, never audio |
| 8 | **Streaming-penalty view** (Spotify/Apple/YouTube/Tidal; "raised and clipped" flag) | Loudness Penalty | gap | Adjacent | S | Service targets need a sourced, maintained table |
| 9 | **Side-by-side comparison** of two files or albums (masters) | DR Database, MasVis | gap | Adjacent | M | Covers the brief's A/B gap; offline **Update 22.12: partly done** (two files, PR #37; albums open). |
| 10 | **Results cache / library and "re-verify against last report"** (bit-rot detection) | foo_verifier workflows, beets-check (n/v) | partial (JSON reuse, `reference_digest`) | Enabler | M–L | Prerequisite for 11 and for history across sessions |
| 11 | **Quality-aware duplicate finder** (byte → audio → fingerprint levels; choose the best *authentic* copy) | PerfectTUNES De-Dup; dupeGuru/Czkawka (n/v) | partial (hashes, MD5 column) | Adjacent | M (L with fingerprints) | Never auto-delete; must not merge different masters |
| 12 | **AccurateRip verification** of existing rips (opt-in online) | PerfectTUNES, foo_verifier, XLD, ARver | gap | Core mission | M | Needs prior agreement from Illustrate; complete lossless CD-format albums only |
| 13 | **CTDB verification** (opt-in online) | CUETools, CTDB EAC plugin | gap | Adjacent | M | Terms of use unknown |
| 14 | **MediaInfo-style "technical details" panel** | MediaInfo (n/v), mp3guessenc | partial | Adjacent | S | Belongs in the planned in-app report view **Update 25.12: partly done** (“Full analysis results” in the inspector; no LAME/Xing header facts). |
| 15 | **Scope creep:** CD ripping; CTDB repair; in-place MP3 repair; acoustic-fingerprint de-duplication at library scale; mastering suites (24-metric DROffline, MasVis plots, limiter emulation); submissions to AccurateRip or the DR Database; online cover-art "fixing" beyond the current tag editor | EAC/XLD/dBpoweramp, CUETools, mp3val/MP3 Diags, Similarity, DROffline/MasVis/LP2, PerfectTUNES Album Art | — | Out of scope | L | Destructive, hardware-bound, licensing-bound or aimed at producers rather than collectors |

**Presentation lessons from these tools** (relevant to the "beautiful design" goal):
1. A **verdict plus itemised evidence** (log checkers' score and deductions).
2. **Explicit confidence numbers** with the threshold explained (AccurateRip "confidence N", CTDB "N/M").
3. **Severity colours with a user "ignore" list** (MP3 Diags).
4. **Plain-language consequences** ("Spotify will turn this down by 3.1 dB", Loudness Penalty).
5. **Shareable album text logs** (`foo_dr.txt`) and **static HTML album reports** (MasVis), useful for forums and the DR Database.
6. **"Not checkable" states kept distinct from failures** (PerfectTUNES lossy/incomplete).

**The Mac angle:** many verification utilities found here are Windows-only or Windows-first:
- foobar2000 components;
- the Checkmate GUI;
- CD-Log-Checker-GUI;
- PerfectTUNES, whose changelog is labelled "[Windows]" (Mac availability n/v).

On macOS the verified options are mostly separate single-purpose tools: XLD (ripping and AccurateRip), rsgain (CLI), DROffline MkII (paid) and LP2 (AU plugin). A free, cross-platform app that combines these checks has a real niche among Mac collectors. This is an inference; several platform facts are n/v.

### Gaps
- **The maintainer's view** is unknown on: network features beyond tag lookup (AccurateRip, CTDB), asking Illustrate for AccurateRip permission, and whether third-party write-ups of the AccurateRip/CTDB protocols count as "protocol documentation" under AGENTS.md.
- **Corpus validation:** no evidence was gathered on the false-positive rates of encoder or "real bitrate" heuristics; FC's rules require ground-truth tests for any new detector.
- **User demand:** evidence from r/musichoarder, r/audiophile or r/datahoarder was not reached (search budget and network limits). A follow-up session with search budget and access to cue.tools, dbpoweramp.com, tmkk.undo.jp, foobar2000.org, github.com and reddit.com would close most gaps in sections 1, 2 and 5.
