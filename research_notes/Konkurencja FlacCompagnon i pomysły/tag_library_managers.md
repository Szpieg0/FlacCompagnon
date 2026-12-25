# Tag editors and library managers as "all-in-one" collector tools: what FlacCompagnon could adopt (state: December 2026)

Legend used throughout: **[FC: covered]** = FlacCompagnon v0.11.0 already does it (per the coordinator's context), **[FC: partial]** = some of it exists, **[FC: gap]** = not present. Feature-level research only; no other project's source code was opened.

## Q1. Which tools matter? Inventory (platforms, price/licence, open source, last release, status)

### Takeaway
On macOS the tag editors still updated in December 2026 are Mp3tag for Mac (paid, version 1.14.x), MusicBrainz Picard 3.0 (free and open source, final release 4 Oct 2026, native on Apple Silicon), Kid3 3.10.x, Meta and Yate (both paid and Mac-only) and the beets CLI (2.14/2.15). foobar2000 2.26 also runs natively on macOS. Several of the most feature-rich tools (Mp3tag for Windows, TagScanner, MusicBee, MediaMonkey) run only on Windows, so they are useful as feature references rather than as Mac competitors.

### Cited Findings

**Inventory table.** Dates are as found. Conflicts between sources are marked. "n/v" means not verified in this session (see Gaps).

| Tool | Platforms (macOS?) | Price / licence / open source | Latest release found | Status notes | Sources |
|---|---|---|---|---|---|
| Mp3tag (Windows edition) | Windows | Closed source; price model n/v | v3.36.1 (2026-08-29); dev build 3.37.1-beta.5 (2026-12-05) | Very active: 3.33 (Jan 2026), 3.34 (Apr), 3.35 (Jun), 3.36 (Aug) | [Mp3tag release notes](https://www.docs.mp3tag.de/getting-started/release-notes); [Dev build thread](https://community.mp3tag.de/t/455); [Deskmodder on 3.36](https://www.deskmodder.de/blog/2026/08/29/mp3tag-3-36-mit-neuen-funktionen-und-aenderungen/) |
| Mp3tag for Mac | macOS | US$24.99 / €24.99 one-time (Mac App Store or direct from the developer), 1-week free trial; launched at US$19.99 | 1.14.1 (2026-09-23 per the mp3tag.app changelog); 1.12 (~1 Apr 2026) adapted to macOS 26 Tahoe / Liquid Glass | Active (1.11 → 1.14 in 2026) | [ifun.de](https://www.ifun.de/mp3tag-neue-coversuche-und-an-macos-26-angepasst-277377/); [App Store](https://apps.apple.com/us/app/mp3tag/id1532597159?mt=12); [9to5Mac (launch price)](https://9to5mac.com/?p=698034); [mp3tag.app changelog](https://mp3tag.app/changelog_short/changelog.html); [Forum: Mac v1.12](https://community.mp3tag.de/t/mp3tag-for-mac-v1-12-released/70982) |
| MusicBrainz Picard | Windows (Windows Store build announced "shortly" after 3.0), macOS (native ARM64 since 3.0); Linux n/v | Free, open source (exact licence n/v) | 3.0 final announced 2026-10-04; maintenance releases 3.0.1 and 3.0.2 on the blog; download sites list 3.0.5 and 3.0.6 | Active. 3.0 breaks v2 plugins. 14 pre-releases since 2.13.3; at least one more Picard 2 bug-fix release planned | [MetaBrainz blog: Picard 3.0 released](https://blog.metabrainz.org/2026/10/04/picard-3-0-released/); [AlternativeTo news](https://alternativeto.net/news/2026/10/musicbrainz-picard-3-0-brings-new-plugin-system-apple-silicon-support-and-ui-enhancements/); [MusicBrainz blog, Picard category](https://blog.musicbrainz.org/category/picard/); [Neowin](https://www.neowin.net/software/musicbrainz-picard/) |
| Kid3 | KDE app; macOS builds exist (Softpedia Mac listing) | Free (licence n/v) | 3.10.2 (2026-10-08 per KDE; 2026-10-26 per Softpedia); 3.10.1 (2026-07-24); 3.10.0 (2026-06-06) | Active | [KDE announce 3.10.1](https://mail.kde.org/pipermail/kde-announce-apps/2026-July/005928.html); [kid3.kde.org](https://kid3.kde.org); [Softpedia Mac changelog](https://mac.softpedia.com/progChangelog/Kid3-Changelog-66217.html) |
| puddletag | Linux packaging only seen (Debian, SUSE, AppImage); macOS n/v | Free, open source (licence n/v) | 2.5.0 is the newest version seen (PyPI / Debian 2.5.0-1); date unconfirmed | Active (online docs are newer than 2.5.0) | [PyPI](https://pypi.org/project/puddletag/); [Debian NEWS](https://sources.debian.org/src/puddletag/2.5.0-1/NEWS); [puddletag news](https://docs.puddletag.net/news.html) |
| TagScanner (xdlab) | Windows (64-bit zip/setup) | Freeware | 6.1.21 (2026-05-20); previous 6.1.20 (2025-05-11) | Active, about one release a year | [xdlab.ru](https://www.xdlab.ru/en/); [VideoHelp](https://www.videohelp.com/software/TagScanner); [Neowin](https://www.neowin.net/software/tagscanner-6121/) |
| Yate (2manyrobots) | macOS only | About US$20; closed source | 9.1 (date not found) | Active (8.x and 9.x lines) | [MusicBrainz wiki: Yate](https://musicbrainz.org/doc/Yate_Music_Tagger); [MacUpdate](https://macupdate.com/app/mac/44972); [Softpedia Yate changelog](https://mac.softpedia.com/progChangelog/2manyrobots-Yate-Changelog-123139.html); [ifun.de on v8](https://www.ifun.de/mp3-tag-editor-yate-mac-app-fuer-profis-erreicht-version-8-0-249283/) |
| Meta | macOS only | US$22.99 (App Store) or a Setapp subscription; closed source | 2.6.7 (Nov 2026 per Softpedia; Setapp lists macOS 12+). The App Store and Setapp pages give conflicting versions and requirements | Active | [App Store](https://apps.apple.com/app/meta-music-tag-editor/id558317092); [Setapp](https://setapp.com/apps/Meta); [Softpedia tag list](https://mac.softpedia.com/downloadTag/Tag+Editor) |
| beets | Python CLI (Python ≥ 3.10 since 2.6.0, Feb 2026) | Free, open source (licence n/v) | 2.14.1 on PyPI (signed 2026-09-17); upstream 2.15.0 flagged by the Debian tracker on 2026-12-09 | Very active (2.6 to 2.15 within 2026) | [beets changelog](https://docs.beets.io/en/latest/changelog.html); [PyPI](https://pypi.org/p/beets); [Debian tracker](https://tracker.debian.org/pkg/beets) |
| foobar2000 | Windows; macOS (Universal binary, macOS 11+ since 2.24); mobile | Free of charge; closed source n/v | 2.26.3 (2026-11-18 per Softpedia; the Softpedia Mac download page still shows 2.26.2) | Active | [Softpedia foobar2000 changelog](https://mac.softpedia.com/progChangelog/foobar2000-Changelog-143623.html); [foobar2000 Mac changelog](https://foobar2000.org/changelog-mac); [Mac 2.24 release notes](https://www.foobar2000.org/releasenotes-mac-2.24); [Softpedia Mac](https://mac.softpedia.com/get/Audio/foobar2000.shtml) |
| MusicBee | Windows (no macOS build found; n/v) | Freeware n/v | Conflicting: Wikipedia lists 3.7.9796 (2026-10-29); VideoHelp and MajorGeeks list 3.6.x builds (June 2026); the official release-notes page still shows 3.6.9202 (2025-03-17) as current | Active, but its official release page is not kept up to date | [Wikipedia](https://en.wikipedia.org/wiki/MusicBee); [VideoHelp](https://www.videohelp.com/software/MusicBee/version-history); [MajorGeeks](https://www.majorgeeks.com/files/details/musicbee_portable.html); [MusicBee release notes](https://wiki.getmusicbee.com/help/release-note) |
| MediaMonkey | Windows (no macOS build found; n/v) | Free base plus paid "Gold". Third-party price listings conflict: US$24.95 one-time vs US$39.95 lifetime or subscription | 2024.2.2.3222 (MajorGeeks); no official 2025/2026 notes found | Release cadence unclear | [Wikiwand](https://wikiwand.com/en/articles/MediaMonkey); [MajorGeeks](https://www.majorgeeks.com/files/details/mediamonkey.html); [anymp4 review](https://www.anymp4.com/player/mediamonkey-review.html); [software-pc.us.com](https://software-pc.us.com/article/mediamonkey-gold/) |
| Swinsian | macOS | US$34.95 for v3 (40% upgrade discount for v2 owners); closed source | 3.0 (Aug 2025). Point releases 3.0.3 to 3.0.8 are listed inconsistently; SourceForge shows a "latest update" of 2025-12-28 | Slow cadence (a MacUpdate user says it "hasn't had an official update in a while") | [x-cmd blog](https://www.x-cmd.com/blog/250822); [ifun.de](https://www.ifun.de/swinsian-3-0-renaissance-der-mp3-player-auf-dem-mac-263613/); [MacUpdate](https://macupdate.com/app/mac/38791); [Rosettacheck](https://rosettacheck.com/apps/com.swinsian.Swinsian); [SourceForge](https://sourceforge.net/app/swinsian/mac/) |
| Strawberry | Linux; Windows and macOS builds are given to sponsors (Patreon, GitHub Sponsors, Ko-fi, PayPal) | Open source (licence n/v) | 1.2.19 (2026-04-17 per LWN); 1.2.21 with a Mac download (2026-05-29 per MajorGeeks); Arch packages 1.2.28 | Active | [LWN](https://lwn.net/Articles/1069368/); [MajorGeeks](https://www.majorgeeks.com/files/details/strawberry_music_player.html); [Arch](https://archlinux.org/packages/extra/x86_64/strawberry/); [Strawberry forum, 1.2.8](https://forum.strawberrymusicplayer.org/post/8531) |
| SongKong (JThink) | macOS, Windows, Linux | Proprietary, "pay once" | Not found | Active community forum | [AlternativeTo](https://alternativeto.net/software/songkong/about); [Appmus](https://appmus.com/software/songkong); [JThink summary](https://www.jthink.net/songkong/summary4.jsp) |
| OneTagger | Linux, macOS, Windows (Rust + Vue.js/Quasar) | Free, GPL-3.0 | Newest entry seen is 1.7.0 (Aug 2023); probably a stale listing | Status unclear | [OneTagger README](https://www.github.com/Marekkon5/onetagger); [AlternativeTo](https://alternativeto.net/software/onetagger/about); [Softpedia](https://www.softpedia.com/progChangelog/OneTagger-Changelog-267178.html) |
| Jaikoz (JThink) | n/v | n/v | A Softpedia changelog for 11.8 exists (date n/v) | Status unclear | [Softpedia](https://www.softpedia.com/progChangelog/Jaikoz-for-Windows-Changelog-19395.html); [Wikipedia](https://en.wikipedia.org/wiki/Jaikoz) |
| Roon, JRiver Media Center, Plexamp, Lidarr | Library-quality or collection-management references; see Q2 and Q4 | n/v | n/v | n/v | See Q2 and Q4 |

**Per-tool highlights relevant to a collector "kombajn"**
- Mp3tag (Windows) in 2026: 3.33 added square and crop options for covers plus new resizing options. 3.34 added a customisable toolbar and modern icons. 3.35 added Wine support for folder renaming. 3.36 improved Tag Sources and fixed a crash when writing tags to malformed or truncated FLAC files. 3.36.1 fixed a regression when adding covers to several files that had different covers. [FC: partial, see Q2 covers] — [Mp3tag release notes](https://www.docs.mp3tag.de/getting-started/release-notes)
- Mp3tag for Mac 1.12 has "a UI updated for macOS 26 Tahoe". Before that, the developer had kept the app in a Sequoia-style compatibility mode because of macOS bugs. Cover-only search via Tag Sources is listed under 1.12 in the App Store notes but is the headline of the forum's 1.11 post, so the sources conflict. A later changelog adds "Manage Covers… (⇧⌘C)" — [Forum: Mac v1.12](https://community.mp3tag.de/t/mp3tag-for-mac-v1-12-released/70982); [Forum: Mac 1.11](https://community.mp3tag.de/t/mp3tag-for-mac-1-11-released/70784); [mp3tag.app changelog](https://mp3tag.app/changelog/)
- Picard 3.0: "an upgrade to Qt6, a completely new plugin system, several improvements to the user interface, cover art processing, ISRC submission and many more". It adds the script variables `%_genres%` and `%_folksonomy_tags%` — [MetaBrainz blog](https://blog.metabrainz.org/2026/10/04/picard-3-0-released/). The new plugin system has a defined API, trust levels and a central registry, and Qt6 improves dark mode and screen scaling — [zeli.app](https://zeli.app/story/49965047). Plugins from v2 are incompatible; about 30 plugins were available at launch — [zeli.app (JP)](https://zeli.app/ja/story/49965047). The first Picard 3 alpha was announced on 2026-01-27 — [MetaBrainz blog: Picard 3 alpha](https://blog.metabrainz.org/2026/01/27/picard-3-alpha-release/)
- Kid3 3.10.0 added Matroska/WebM and BEXT/iXML chunks in WAV. 3.10.2 fixed Discogs import, removed the id3lib plugin and supports large Apple Music catalog IDs — [KDE announce](https://mail.kde.org/pipermail/kde-announce-apps/2026-July/005928.html); [Softpedia Mac changelog](https://mac.softpedia.com/progChangelog/Kid3-Changelog-66217.html)
- TagScanner 6.1.21 added Apple tag support and an improved folder-renaming wizard — [xdlab.ru](https://www.xdlab.ru/en/)
- Yate reads and writes aiff, dff, dsf, flac, m4a, m4b, mp2, mp3, mp4, stem.mp4 and wav (plus m4v/mp4 video). Other features: "actions" scripting, album databases, iTunes integration, and lookups via MusicBrainz, Beatport, Discogs, AcoustID, AcousticBrainz and TMDb — [MusicBrainz wiki: Yate](https://musicbrainz.org/doc/Yate_Music_Tagger). Version 9.1 added presets for read-only and hidden attributes in export sets and a multiline display option. A Metadata Archive feature (.yatearchive files) works through actions — [Softpedia Yate changelog](https://mac.softpedia.com/progChangelog/2manyrobots-Yate-Changelog-123139.html)
- Meta offers batch editing of tags and cover art, batch scaling, cropping and compression of cover art, batch string transformations, batch track-number composition, and online lookup for tags and "high-quality album covers" — [App Store](https://apps.apple.com/app/meta-music-tag-editor/id558317092). It syncs with the Apple Music, iTunes and Doppler libraries, uses Discogs for tags and art, and has CSV import/export and playlist tools — [itechguides review](https://www.itechguides.com/products/meta/review/)
- beets 2.10.0 (2026-04-19) stores item and album-art paths relative to the library root, which makes the library portable — [beets changelog](https://docs.beets.io/en/latest/changelog.html)
- foobar2000 2.26.3 fixed a crash in its "bitcompare" tool. Mac-specific items in the 2.26.3 previews include a cleaned-up Advanced Preferences section and an auto-update UI for components — [Softpedia changelog](https://mac.softpedia.com/progChangelog/foobar2000-Changelog-143623.html); [foobar2000 Mac changelog](https://foobar2000.org/changelog-mac)
- Swinsian 3 added native Apple Silicon support and XML library export for DJ software. It handles FLAC, ALAC and DSF, and has regex find-and-replace and a Duplicate Finder — [x-cmd blog](https://www.x-cmd.com/blog/250822)
- OneTagger: auto-tagging from Beatport, Traxsource, Juno, Discogs, iTunes, MusicBrainz, Beatsource and Spotify (or identification with Shazam). It also has a keyboard-driven "Quick Tag" (energy, mood, genre), template-based "Auto rename" and custom metadata platforms in Python or Rust. Formats: MP3, AIFF, FLAC, M4A — [OneTagger README](https://www.github.com/Marekkon5/onetagger); [LinuxLinks](https://linuxlinks.com/one-tagger-cross-platform-music-tagger)
- Other Mac App Store taggers exist but were not evaluated: Evertag, Tag Editor 2, Music Tag Editor Pro, "MP3 Tag Editor: Batch Rename", SoundTag Mp3 — [Evertag](https://apps.apple.com/us/app/evertag/id1594027661?l=en); [Tag Editor 2](https://apps.apple.com/us/app/tag-editor-2/id984278082?mt=12); [Music Tag Editor Pro](https://apps.apple.com/us/app/music-tag-editor-pro/id1229106549?mt=12&uo=4); [MP3 Tag Editor: Batch Rename](https://apps.apple.com/us/app/id1631260641); [SoundTag Mp3](https://apps.apple.com/us/app/soundtag-mp3/id6756705084?mt=12)

### Inferences
- The Mac tools fall into two groups. (a) Paid, closed, Mac-native: Mp3tag for Mac, Meta, Yate, Swinsian. (b) Free, open, cross-platform Qt tools: Picard, Kid3, Strawberry, plus the beets CLI. No tool in either group combines tagging and library features with authenticity analysis. A free, open-source, Mac-friendly, quality-first app would therefore not compete head-on with any of them.
- Release cadence is visible to users. Mp3tag ships about every 2–3 months on both platforms. Swinsian's long gaps and MusicBee's stale release page draw comments. A visible changelog and a "what's new" screen help users trust the app.
- Picard 3.0 shows what a public extension API costs: the v2 → v3 plugin break. If FlacCompagnon ever adds scripting or plugins, the API needs to be designed for stability from day one, or not offered at all.
- OneTagger shows that a cross-platform tagger with a Rust core and a web UI is a proven product shape, close to FlacCompagnon's Tauri stack. It is useful only as a UX and feature reference: the contributor rules forbid looking at its code.

### Gaps
- **Method limits.** WebFetch of official pages was blocked by the session's network policy (acoustid.org, docs.mp3tag.de, mp3tag.app, docs.beets.io). GitHub API access was not enabled. The shared web-search budget ran out mid-research. All facts therefore come from search-engine result snippets and summaries, not full pages. A few attributions to a specific URL may be imprecise; these are flagged inline.
- Not verified: exact licences of Picard, Kid3, puddletag, beets and Strawberry (commonly believed GPL/MIT, unconfirmed here); the Windows Mp3tag price model (believed free); MusicBee and MediaMonkey platforms and prices from official sites; the date of Yate 9.1; Roon, JRiver and Plexamp pricing; whether puddletag officially supports macOS; the latest OneTagger and Jaikoz releases; whether mp3tag.app is officially the Mac edition's site (the version line matches, but this was not confirmed independently).
- Not researched because the budget ran out: XLD, dBpoweramp, CUETools, Lexicon DJ, Audirvana, Doppler, dupeGuru, bliss, Similarity.

## Q2. Which features define an all-in-one collector tool, and which fit FlacCompagnon's quality-first scope?

### Takeaway
The features that keep recurring in "kombajn" tools are:
- identification by text lookup and AcoustID fingerprinting;
- cover-art fetching with size and ratio rules;
- renaming and folder organisation from format strings, with a preview;
- scripted batch actions;
- ReplayGain/R128 tag writing;
- duplicate and missing-track reports;
- a persistent library with smart lists.

The best fits for FlacCompagnon are the features that reuse its measurements or protect the user's files: a results cache with quality smart filters, ReplayGain 2.0 tag writing, a duplicate finder that ranks copies by quality, album completeness, cover-art quality checks and fetching, and preview/undo for tag writes. Full scripting, folder auto-organisers, watch folders and Apple Music library sync are closer to scope creep.

### Cited Findings

#### Acoustic fingerprinting (AcoustID / Chromaprint): [FC: gap] (FlacCompagnon only has MusicBrainz/Discogs text lookup)
- AcoustID is free for non-commercial use, and you "only need to register your application" to start. Commercial use goes through AcoustID OÜ — [acoustid.org](https://acoustid.org); [acoustid.biz](https://acoustid.biz/)
- There are two kinds of API key. Each new application needs an application key (the `client` parameter), which you get by registering the application. User keys are separate and are used for submissions — [AcoustID FAQ](https://acoustid.org/faq)
- Rate limit: "Do not make more than 3 requests per second per user, and slow down when asked to." The service can also throttle all traffic at busy times. Requests over the limit get HTTP 429 with error code 14 — [AcoustID Web Service](https://acoustid.org/webservice)
- Clients enforce the limit themselves. pyacoustid does so internally, and Strawberry added a 400 ms delay between queued AcoustID requests — [pyacoustid](https://github.com/beetbox/pyacoustid); [Strawberry PR #2544](https://github.com/strawberrymusicplayer/strawberry/pull/2544)
- Users report "invalid API key" errors with newly issued keys — [MetaBrainz community](https://community.metabrainz.org/t/new-api-key-not-working/757363)
- Tools that use AcoustID:
  - beets `chroma` plugin, an autotagger extension that identifies files whose metadata is missing or wrong — [beets plugin index](https://docs.beets.io/en/stable/plugins/index.html)
  - puddletag's AcoustID tag source. It needs the user's AcoustID key in preferences, returns the same data as the MusicBrainz source and offers "Submit Tags" — [puddletag Tag Sources](https://docs.puddletag.net/source/tagsources.html)
  - Yate, for all file types except .dsf — [MusicBrainz wiki: Yate](https://musicbrainz.org/doc/Yate_Music_Tagger)
  - SongKong, for duplicate detection — [JThink](https://www.jthink.net/songkong/summary4.jsp)
- Mp3tag users discuss filling `ACOUSTID_ID` with an external script — [Mp3tag community](https://community.mp3tag.de/t/fill-acoustid-id-field-with-acoustic-fingerprint-using-an-ai-generated-script/70422)
- Picard 3.0 can submit ISRCs back to MusicBrainz — [MetaBrainz blog](https://blog.metabrainz.org/2026/10/04/picard-3-0-released/)

#### Cover art sources and art-quality checks: [FC: partial] (roles, extract and drop-to-replace exist; no online fetch, no resize/crop, no quality rules)
- beets `fetchart`:
  - Default sources are `filesystem coverart itunes amazon albumart`. `wikipedia`, `google`, `fanarttv` (needs a key) and `lastfm` are opt-in.
  - The source order is configurable, and `*` means all sources. The `coverart` source can match on the MusicBrainz release and release group — [fetchart docs](https://docs.beets.io/en/latest/plugins/fetchart.html)
- fetchart quality rules:
  - `minwidth` rejects images narrower than the value (default 0 = off).
  - `maxwidth` downscales larger images.
  - `enforce_ratio` accepts only roughly 1:1 images, with an optional tolerance in px or %.
  - These need ImageMagick or Pillow — [fetchart docs](https://docs.beets.io/en/latest/plugins/fetchart.html)
- Mp3tag 3.33 added square/crop and resizing options for covers. 3.36.1 fixed adding covers to several files that had different covers — [Mp3tag release notes](https://www.docs.mp3tag.de/getting-started/release-notes)
- Mp3tag for Mac has cover-only search via Tag Sources and a "Manage Covers… (⇧⌘C)" command — [Forum: Mac 1.11](https://community.mp3tag.de/t/mp3tag-for-mac-1-11-released/70784); [mp3tag.app changelog](https://mp3tag.app/changelog/)
- Meta can scale, crop and compress cover art in batch and look up "high-quality album covers" online — [App Store](https://apps.apple.com/app/meta-music-tag-editor/id558317092)
- Picard 3.0 lists "cover art processing" among its changes. Image processing options were added in 3.0.0a1, and 3.0.0b3 fixed "No stable sort order for cover art saved to ID3" (PICARD-1696) — [MetaBrainz blog](https://blog.metabrainz.org/2026/10/04/picard-3-0-released/); [3.0.0a1](https://github.com/metabrainz/picard/releases/tag/release-3.0.0a1); [3.0.0b3](https://github.com/metabrainz/picard/releases/tag/release-3.0.0b3)

#### Rename from tags, tags from filename, folder organisation: [FC: gap] (FlacCompagnon has inline rename, and folder mirroring only in conversion)
- Mp3tag's "Tag - Filename" converter renames the selected files from tag and file information. Holding Shift when running a converter shows a preview instead of renaming, and the dialog's preview label shows the target filename — [Mp3tag Convert menu](https://www.docs.mp3tag.de/menus/convert); [Mp3tag First Steps](https://docs.mp3tag.de/getting-started/first-steps)
- A community bug report: "Convert Tag -> Tag creates folders already when entering the format string for _FILENAME". In other words, the live preview wrote to disk — [Mp3tag community](https://community.mp3tag.de/t/convert-tag-tag-creates-folders-already-when-entering-the-format-string-for-filename/70199/5)
- TagScanner 6.1.21 improved its folder-renaming wizard — [xdlab.ru](https://www.xdlab.ru/en/)
- OneTagger's "Auto rename" uses a template string that "defines the format scheme of the new filename" — [OneTagger README](https://www.github.com/Marekkon5/onetagger)
- In puddletag, File→Tag patterns can contain functions (#210) — [puddletag news](https://docs.puddletag.net/news.html)
- MediaMonkey Gold auto-organises: it renames and sorts files into folder structures based on tags (third-party descriptions) — [FileHorse](https://www.filehorse.com/download-mediamonkey/); [Wikiwand](https://wikiwand.com/en/articles/MediaMonkey)
- Meta promises to "customize metadata formats, streamline track numbering, and organize files consistently" — [Setapp](https://setapp.com/apps/Meta) [FC: covered for track renumbering]

#### Actions, macros, scripting, plugins: [FC: gap]
- Yate "actions" are scripts that run in batch or in the foreground and can update all of an album's tags in one operation. Yate ships built-in actions and users can write their own. Databases can be loaded and queried inside actions — [MusicBrainz wiki: Yate](https://musicbrainz.org/doc/Yate_Music_Tagger)
- puddletag has "Functions" (replace, trim, case conversion and similar) and "Actions" that automate repetitive tasks — [puddletag README](https://github.com/marianrh/puddletag)
- Picard 3.0 has a new plugin system with an API, trust levels and a central registry; v2 plugins do not work in 3.0 — [zeli.app](https://zeli.app/story/49965047); [zeli.app (JP)](https://zeli.app/ja/story/49965047)
- OneTagger lets users add custom metadata platforms in Python or Rust — [OneTagger README](https://www.github.com/Marekkon5/onetagger)

#### ReplayGain / EBU R128 writing: [FC: gap] for writing tags (FlacCompagnon already measures integrated LUFS, true peak and LRA, and has album-normalised preview)
- foobar2000 (since 1.1.6) and loudgain use the BS.1770 / EBU R128 loudness method. The ReplayGain 2.0 reference level is −18 LUFS; EBU R128 recommends −23 LUFS — [Wikipedia: ReplayGain](https://en.wikipedia.com/wiki/ReplayGain)
- foobar2000's foo_truepeak component is an ITU-R BS.1770-5 true-peak scanner. It "can also scan ReplayGain, Loudness Range (LRA), Dynamic Range (DR) and show the amount of clipping samples". Version 0.7.10 experimentally uses libebur128 — [foo_truepeak](https://www.foobar2000.org/components/view/foo_truepeak); [0.7.10](https://www.foobar2000.org/components/view/foo_truepeak/release/0.7.10)
- foobar2000 also has an EBU R128 normalising DSP component, foo_r128norm — [foo_r128norm](https://foobar2000.org/components/view/foo_r128norm)
- beets' `replaygain` plugin writes the results to tags with `-w -f` — [Arch Wiki: Beets](https://wiki.archlinux.org/title/Beets); [beets plugin index](https://docs.beets.io/en/stable/plugins/index.html)
- Strawberry does loudness analysis and EBU R128 normalisation with libebur128. Its 1.2.8 notes say "Support arbitrarily large EBU R 128 loudness normalization" — [Strawberry README (Debian copy)](https://sources.debian.org/src/strawberry/1.2.18-1/README.md); [Strawberry 1.2.8](https://newreleases.io/project/github/strawberrymusicplayer/strawberry/release/1.2.8)
- Standalone taggers exist: loudgain, r128gain, and a Rust crate `mp3rgain` on docs.rs — [loudgain](https://github.com/Moonbase59/loudgain); [r128gain](https://pypi.python.org/pypi/r128gain/); [mp3rgain](https://docs.rs/crate/mp3rgain/3.4.0)

#### CUE sheets: [FC: gap]
- The Lidarr wiki advises tightening the FLAC quality definition to filter out single-file CUE+FLAC rips. Collectors therefore treat image+CUE rips as a separate case — [Servarr wiki: Lidarr tips](https://wiki.servarr.com/lidarr/tips-and-tricks) (per search snippet)

#### Album completeness ("missing tracks"): [FC: gap]
- beets `missing` reports, for every album, which tracks or how many are missing. Listing them needs one MusicBrainz call; counting them needs none — [beets plugin index](https://docs.beets.io/en/stable/plugins/index.html)
- Lidarr's "Wanted" section has two tabs, "Missing" and "Cutoff Unmet":
  - An album is "cutoff unmet" when the file on disk is below the quality profile's cutoff (for example, MP3 when the cutoff is FLAC). It leaves the list once a file at or above the cutoff is imported.
  - The default metadata profile includes only studio albums.
  - [Servarr wiki: Wanted](https://wiki.servarr.com/lidarr/wanted); [Lidarr FAQ](https://wiki.servarr.com/lidarr/faq)

#### Duplicate detection: [FC: gap]
- beets: `beet duplicates [QUERY]`, with configurable keys such as title, albumartist and album — [beets plugin index](https://docs.beets.io/en/stable/plugins/index.html)
- SongKong:
  - It finds duplicates by AcoustID fingerprint, so filenames, formats and tags do not matter. It also compares metadata to catch near-identical recordings such as remasters.
  - It can delete lower-quality copies automatically or move duplicates to a quarantine folder, and it reports on every run — [JThink](https://www.jthink.net/songkong/summary4.jsp)
  - The matching rule is configurable, for example "same AcoustId" — [JThink tutorial](https://community.jthink.net/t/tutorial-delete-duplicates-song-is-a-duplicate-if-has-same-option/11685)
- Swinsian 3 has a Duplicate Finder with "flexible criteria" — [x-cmd blog](https://www.x-cmd.com/blog/250822). MediaMonkey "identifies duplicates" — [FileHorse](https://www.filehorse.com/download-mediamonkey/)

#### Library database, smart lists, watch folders: [FC: gap] (FlacCompagnon has a search filter and configurable columns; results persist between sessions only by reloading JSON)
- JRiver has a default smartlist "Needs audio analysis" (Playlists > Smartlists > Audio > Task), and its Reporter shows how much of the library has been analysed — [JRiver wiki: Analyze Audio](https://wiki.jriver.com/index.php/Analyze_Audio); [JRiver forum](https://yabb.jriver.com/interact/index.php/topic,120294.0.html)
- MediaMonkey Gold supports multiple collections and automatic organisation. Its file monitor updates the library when files change on disk — [Wikiwand](https://wikiwand.com/en/articles/MediaMonkey); [FileHorse](https://www.filehorse.com/download-mediamonkey/)
- beets can import with `-W`, which keeps the new metadata in its database without writing it to the files. Its database is portable since 2.10 — [Ubuntu man page](https://manpages.ubuntu.com/manpages/jammy/man1/beet.1.html); [beets changelog](https://docs.beets.io/en/latest/changelog.html)
- Yate keeps album databases. A CSV/TSV database can be edited away from the Mac and applied to the files later, and m3u files can be created from track databases — [MusicBrainz wiki: Yate](https://musicbrainz.org/doc/Yate_Music_Tagger) [FC: covered for M3U and CSV export; gap for applying an edited CSV back to files]
- Meta has CSV import/export — [itechguides](https://www.itechguides.com/products/meta/review/). Swinsian 3 exports an XML library for DJ software — [x-cmd blog](https://www.x-cmd.com/blog/250822)

#### Undo and history: [FC: gap]
- Jaikoz's help has a "Reverting Changes" section with "Revert To Saved" and "Undo" — [Jaikoz Help](https://jthink.net/jaikoz/jsp/help/windows/index.html)
- AudioRanger has multi-level undo and redo — [MusicBrainz wiki mirror: AudioRanger](https://music.kde.cs.tsukuba.ac.jp/doc/AudioRanger)
- Yate has Metadata Archive files (.yatearchive) — [Softpedia Yate changelog](https://mac.softpedia.com/progChangelog/2manyrobots-Yate-Changelog-123139.html)
- Mp3tag forum users report that undo did not work after a Filename→Tag conversion. A 2014 report describes a crash when undoing a directory rename. Users advise making backups — [Mp3tag community (2014 crash report)](https://community.mp3tag.de/t/f-undo-after-last-action-changes-directory-names/15439); [Mp3tag community](https://community.mp3tag.de/t/how-do-i-convert-file-name-to-title/53769) (the undo-not-working report is attributed to this thread per search snippet; not confirmed)
- A MetaBrainz community answer: "MB doesn't know what it added. So there is no simple 'undo'" — [MetaBrainz community](https://community.metabrainz.org/t/clean-file-settings/525791)

#### Other batch and verification tools
- foobar2000 ships a bit-compare tool; 2.26.3 fixed a "bitcompare crash" — [Softpedia changelog](https://mac.softpedia.com/progChangelog/foobar2000-Changelog-143623.html) ~~[FC: gap, no A/B comparison of two files]~~ **Done (Compare window with an audio match check, 22.12, PR #37).**
- beets `badfiles` checks audio file integrity — [beets plugin index](https://docs.beets.io/en/stable/plugins/index.html) [FC: partial, FLAC MD5 verification only]
- Mp3tag 3.36 fixed a crash when writing tags to malformed or truncated FLAC. Robust tag writing on damaged files matters — [Mp3tag release notes](https://www.docs.mp3tag.de/getting-started/release-notes)

### Inferences
**How each candidate feature fits FlacCompagnon's quality-first scope.** This table is my judgement, based on the cited patterns above.

| Idea for FlacCompagnon | FC status | Fit | Why, and which pattern it follows |
|---|---|---|---|
| Results cache / library database with an "analysed / needs analysis / stale" state per file | gap (already idea #7 in `05-pomysly.md`) | **Core fit** | Avoids re-analysis. Follows JRiver's "Needs audio analysis" smartlist and beets' portable relative-path DB |
| Smart filters and saved views on quality: "suspected transcode", "fake 24-bit", "upsampled", "MD5 mismatch", "DR ≤ 7", "clipping > N", "true peak > 0 dBTP" | partial (text search filter only) | **Core fit** | Roon users ask for DR filters and work around the lack with column sorting and DR tags. FlacCompagnon has far richer metrics to filter on **Update 22.12: partly done** (result filters, `d590a3d`; no saved views or numeric limits). |
| ReplayGain 2.0 / R128 tag writing (track and album gain and peak) | gap | **Strong fit, probably low cost** | FlacCompagnon already measures integrated LUFS and true peak. Track gain would follow from the −18 LUFS reference. Album gain needs album-level loudness, which the album-normalised preview suggests exists (check in code) |
| Duplicate finder that ranks copies by quality and keeps the best (authentic over transcoded, bit depth and rate, DR, MD5 OK), and moves the rest to quarantine instead of deleting | gap | **Fit, with a unique angle** | SongKong keeps the "higher quality" copy and offers quarantine. No source showed any tool ranking duplicates by authenticity |
| "Versions" view comparing copies or masterings of the same album side by side (DR, LRA, verdicts, format) | gap | **Fit** | Roon shows DR in its Versions tab (see Q4) **Update 22.12: partly done** (two files, PR #37; no albums). |
| Album completeness: missing tracks via the MusicBrainz tracklist (online), and **offline via the EAC log's track list and CRCs** | gap | **Fit, cheap offline variant** | beets `missing`; Lidarr "Missing". FlacCompagnon already parses EAC logs and compares CRCs, so reporting "track N missing / extra file" is a small step |
| Cover art: fetch from Cover Art Archive, iTunes or Discogs, plus quality rules (minimum px, ~1:1 ratio, oversized embedded art, inconsistent art within an album), plus batch resize and crop | partial | **Fit** (artwork quality is part of a quality-first tool) | beets `minwidth`/`enforce_ratio`/`maxwidth`; Mp3tag 3.33 crop/square/resize; Meta batch scale, crop and compress |
| Preview and diff before writing, plus automatic snapshot and undo of tag writes | partial (only touched fields are written; "multiple values" handling exists) | **Strong fit** (protects the user's files) | Picard's original/new columns with colour coding; puddletag Preview Mode; beets confirm prompt; Jaikoz Revert to Saved; Yate archive. Mp3tag's weak undo makes users rely on backups |
| AcoustID identification of untagged or mis-tagged files (opt-in, online) | gap | **Medium fit** | Picard, beets, puddletag and Yate all offer it. Free for non-commercial apps after registering an application key; limited to 3 requests/s. Must be opt-in because FlacCompagnon is offline-first with no telemetry, and fingerprints leave the machine |
| Rename files from tags, and tags from filename, with a live preview that never touches disk | gap | **Medium** (expected in a "kombajn"; moderate creep) | Mp3tag converters with Shift-preview; OneTagger templates; TagScanner wizard. Mp3tag's folder-creating preview bug is the anti-pattern to avoid |
| Folder organisation templates ("move into Artist/Year – Album/…") | gap | **Creep-leaning** | MediaMonkey Gold auto-organise; TagScanner folder renaming. Could reuse the conversion's folder-mirroring code later |
| Saved batch presets for tag operations (e.g., "clean titles", "set album artist") | gap | **Medium** | A lighter substitute for full scripting |
| Full scripting or plugins (Mp3tag actions, Yate actions, Picard plugins) | gap | **Scope creep** (high maintenance) | Picard 3's v2 → v3 plugin break shows the long-term cost |
| Edit tags as CSV in a spreadsheet, then apply them back to the files | partial (CSV export only) | **Medium, low cost** | Yate's CSV/TSV round trip; Meta CSV import/export |
| CUE: detect image+CUE rips and analyse each track by CUE index; optionally split them during conversion | gap | **Medium** (per-track analysis fits; splitting is a conversion feature) | The Lidarr wiki treats CUE+FLAC rips as a distinct quality case |
| ~~A/B or bit-compare of two files ("is the audio bit-identical?")~~ | ~~gap~~ | ~~**Fit**~~ | ~~foobar2000's bitcompare~~ **Done (22.12, PR #37).** |
| Integrity checks for lossy files (MP3/AAC frame errors) | partial (FLAC MD5 only) | **Fit** | beets `badfiles` |
| Watch folders / file monitor | gap | **Creep** unless the library database exists first | MediaMonkey Gold file monitor |
| Apple Music / iTunes / Doppler library sync | gap | **Creep** (but valued by Mac users) | Meta, Yate |
| DJ library XML export, auto-tagging from DJ stores | gap | **Creep** (DJ integration is covered by a separate research track) | Swinsian 3, OneTagger |
| Streaming player, download automation | n/a | **Out of scope** | Roon, Plexamp, Lidarr |

- **AcoustID licensing fit.** FlacCompagnon is free and open source, which matches AcoustID's free non-commercial terms. The requirements are an application key, honouring the 3 requests/s limit with backoff on HTTP 429, and an explicit opt-in. The same fingerprints could later feed a content-based duplicate finder, as in SongKong.
- **Offline completeness is a differentiator.** None of the cited tools does completeness checking offline against a rip log; beets and Lidarr both need MusicBrainz. FlacCompagnon already parses EAC logs and checks CRCs, so it could report missing or unexpected tracks offline.

### Gaps
- Not verified (search budget exhausted):
  - Chromaprint's licence (believed LGPL) and whether a native Rust fingerprinting option exists.
  - Whether open-source apps ship their AcoustID application key in public code.
  - The current MusicBrainz API rate limit and User-Agent rules, Discogs API limits, and Cover Art Archive terms.
  - CUE splitting in foobar2000, XLD and CUETools.
  - MusicBee's auto-organiser, inbox and duplicate finder.
  - foobar2000's Masstagger, File Operations and Converter presets.
  - beets path-format templates.
  - Whether Kid3 offers Chromaprint/AcoustID import.

## Q3. How do the best tools design batch editing and preview-before-write, and what do Mac users expect?

### Takeaway
The strongest pattern is: stage the changes, show a diff, write only on an explicit command, and keep a way back.
- Picard shows original and new values side by side, colour-codes added, changed and removed tags, and can list changed tags first.
- puddletag has a Preview Mode in which nothing is written until the user clicks Write.
- beets shows the proposed changes and asks Apply / More candidates / Skip.
- Mp3tag converters can be run in preview.

Undo is the weakest area across all tools. On the Mac, reviewers reward polish and following the current macOS design (Meta, Mp3tag 1.12 with Liquid Glass) and criticise clumsy interfaces (Yate). Quick Look, Services and Finder integration could not be verified.

### Cited Findings
**Staged changes and diffs**
- Picard's metadata pane shows the tags currently in the file as the original value and what Picard will write on save as the new value — [MetaBrainz community](https://community.metabrainz.org/t/total-noob-question-new-values-please-help/525378)
- Picard has colour categories "Tag added", "Tag changed" and "Tag removed". They can be customised, with separate palettes for the light and dark themes — [Picard docs: interface colours](https://picard-docs.musicbrainz.org/en/config/options_interface_colors.html)
- A "Show Changes First" option in the context menu sorts modified tags to the top (per a community answer) — [MetaBrainz community](https://community.metabrainz.org/t/total-noob-question-new-values-please-help/525378) (thread attribution per search snippet)
- An optional dialog appears when quitting with unsaved files — [Picard docs: UI options](https://picard-docs.musicbrainz.org/v2.8/en/config/options_interface.html)
- Picard with several files selected shows "(different across N items)". In bug PICARD-255, a change was not highlighted when the new values differed between the selected files — [PICARD-255](https://tickets.metabrainz.org/browse/PICARD-255)
- Picard users report false "changed" states after saving and reloading — [MetaBrainz community](https://community.metabrainz.org/t/tracks-showing-changes-after-saving-and-reloading/455605); [MetaBrainz community](https://community.metabrainz.org/t/album-modified-and-complete-on-every-load-but-no-modifications/432044)
- puddletag:
  - Choosing an album in Tag Sources switches to Preview Mode. Results stay in memory until "Write"; "Clear preview" discards them.
  - Fields can be edited while previewing, and previews can be cleared for individual files or cells.
  - While previews are active, "nothing will get written. Only the preview will get updated".
  - [puddletag Tag Sources](https://docs.puddletag.net/source/tagsources.html); [Tutorial](https://docs.puddletag.net/source/tut4.html); [Menus](https://docs.puddletag.net/source/menus.html)
- beets:
  - It "will show you the proposed changes and ask you to confirm them". The prompt is `[A]pply, More candidates, Skip, Use as-is, as Tracks, Enter search, enter Id, aBort`, and Return selects the default.
  - Candidates are listed when beets is not confident. Quiet mode (`-q`) uses a fallback action, which skips by default — [beets autotagger guide](https://docs.beets.io/en/v1.4.8/guides/tagger.html); [beet man page](https://manpages.ubuntu.com/manpages/jammy/man1/beet.1.html)
- Mp3tag:
  - Converters can be run in preview mode (hold Shift), and the dialog shows the target name in a preview label — [Mp3tag Convert](https://www.docs.mp3tag.de/menus/convert); [First Steps](https://docs.mp3tag.de/getting-started/first-steps)
  - Mp3tag 3.26 addressed how hard it "often" was "to decide which release to pick from the list of Tag Sources query results" — [Mp3tag v3.26](https://community.mp3tag.de/t/mp3tag-v3-26-released/)
- Yate has a snapshot view showing every tag of a single file — [AlternativeTo: Yate](https://alternativeto.net/software/yate/about) (per search snippet)
- [FC: partial] FlacCompagnon handles "multiple values" and writes only the fields the user touched, but the context mentions no diff view, no pending-changes state and no undo.

**What Mac users get from Mac-native competitors**
- Mp3tag for Mac 1.12 updated its UI for macOS 26 Tahoe and Liquid Glass. Until then the developer kept a Sequoia-style compatibility mode because of macOS bugs — [Forum: Mac v1.12](https://community.mp3tag.de/t/mp3tag-for-mac-v1-12-released/70982); [ifun.de](https://www.ifun.de/mp3tag-neue-coversuche-und-an-macos-26-angepasst-277377/)
- MacStories praised Meta's focus on Mac users and its polish compared with cross-platform tools — [MacStories](https://www.macstories.net/mac/editing-flac-metadata-with-meta-for-mac/)
- A Yate review says the developer should focus "not only on features but if not on looks at least on usability" — [MacUpdate](https://macupdate.com/app/mac/44972)
- Integration with Apple's music apps is a selling point:
  - Meta syncs with the Apple Music, iTunes and Doppler libraries — [itechguides](https://www.itechguides.com/products/meta/review/)
  - Yate compares and refreshes iTunes values, imports base tags from iTunes and creates iTunes playlists — [MusicBrainz wiki: Yate](https://musicbrainz.org/doc/Yate_Music_Tagger)
- Native Apple Silicon support is announced as a headline feature:
  - Picard 3.0 — [AlternativeTo](https://alternativeto.net/news/2026/10/musicbrainz-picard-3-0-brings-new-plugin-system-apple-silicon-support-and-ui-enhancements/)
  - Swinsian 3 — [x-cmd blog](https://www.x-cmd.com/blog/250822)
  - foobar2000 for Mac is a Universal binary requiring macOS 11+ — [Softpedia Mac](https://mac.softpedia.com/get/Audio/foobar2000.shtml)
- Picard 3.0's move to Qt6 improved dark mode and screen scaling — [zeli.app](https://zeli.app/story/49965047)
- Mac keyboard conventions in menus, e.g. Mp3tag for Mac's "Manage Covers… (⇧⌘C)" — [mp3tag.app changelog](https://mp3tag.app/changelog/)
- Distribution and trials: Mp3tag for Mac sells through the Mac App Store or directly, with a 1-week free trial. Meta is on the App Store and on Setapp, which has a 7-day trial — [ifun.de](https://www.ifun.de/mp3tag-neue-coversuche-und-an-macos-26-angepasst-277377/); [Setapp](https://setapp.com/apps/Meta)

### Inferences
- **Suggested staged-write flow for FlacCompagnon:**
  1. Edits become *pending*. Changed cells are highlighted in the results table (added, changed and removed colours, like Picard), with a "N files / M fields pending" counter and "Show changed first".
  2. A "Review changes" sheet lists each file as old → new. This avoids Picard's PICARD-255 problem with mixed multi-file values.
  3. Nothing is written until the user clicks "Write".
  4. Before each batch write, the previous tags are saved automatically to a JSON snapshot, enabling "Restore previous tags". FlacCompagnon already exports and reloads JSON, so this reuses an existing format.
- **Previews must be side-effect free.** Typing a rename or move pattern must never create folders. Mp3tag's bug report shows users notice this.
- **Pick-the-right-release UX.** Mp3tag needed 3.26 to fix choosing the right release among Tag Sources results. FlacCompagnon's MusicBrainz/Discogs lookup should show the candidates side by side: track count and durations against the local files, year, label and catalogue number, plus a match score, in the spirit of beets' candidate list.
- **Mac expectations FlacCompagnon can meet within Tauri, unverified but low-risk:**
  - follow the system light/dark appearance instead of a fixed dark theme ([FC: gap]);
  - standard menu bar items and shortcuts (⌘Z undo, ⌘, Settings, ⌘F filter);
  - drag and drop from Finder ([FC: covered]);
  - "Reveal in Finder" for any row;
  - Universal or Apple Silicon builds;
  - a visible "what's new" note after updates.

### Gaps
- Not verified: Quick Look previews for audio or spectrograms, Finder extensions, the Services menu, and Shortcuts/AppleScript support in Mac taggers. Also not verified: which of these Tauri v2 can provide (a Quick Look extension normally needs a native app extension, which I could not confirm). Apple's Human Interface Guidelines were not consulted.
- No official Mp3tag documentation of undo behaviour was found; only community reports.

## Q4. Do these tools show audio quality or authenticity information in the library view? How?

### Takeaway
Library managers show loudness and dynamics, but no source showed authenticity verdicts:
- Roon shows a "Dynamic Range" value that is really the EBU R128 Loudness Range. It appears in album details, in the Versions tab, as an optional track-browser column and in File info, but cannot be used as a Focus filter.
- JRiver writes two values into file tags: crest-factor DR (compatible with the DR Database) and R128 DR. It shows them as columns and has a "Needs audio analysis" smartlist.
- foobar2000's foo_truepeak scans true peak, ReplayGain, LRA, DR and clipping.
- Lidarr uses quality profiles with "Cutoff Unmet".

None of the sources showed a fake-lossless or lossy-source warning in a library view. This is FlacCompagnon's clearest differentiator, although absence of evidence is not proof.

### Cited Findings
- **Roon:**
  - "Roon's 'Dynamic Range' is the same as R128's 'Loudness Range'". It is shown on the album details screen, in the Versions tab, as an optional track-browser column and in the File info menu, and only for local-library content (not streaming) — [Roon Help: Dynamic Range](https://help.roonlabs.com/portal/en/kb/articles/dynamic-range)
  - A forum reply says: "We have data at the track level only… album-level display is just max(track-level)" — [Roon community: album dynamic range](https://community.roonlabs.com/t/album-dynamic-range/143376) (which thread the quote comes from is not confirmed)
  - Focus has no DR filter, and users request one. Workarounds are adding DR as a track-browser column and sorting, or tagging albums DR01–DR20 and filtering on the tags — [Roon community: DR sort and filter](https://community.roonlabs.com/t/dynamic-range-sort-and-filter/46248); [Roon community: expand DR to other views and filters](https://community.roonlabs.com/t/please-expand-dr-to-other-views-and-filters/20417)
  - Users dispute R128 against crest-factor DR as a measure of compression and ask to choose between them — [Roon community: select R128 or crest factor DR](https://community.roonlabs.com/t/select-r128-or-crest-factor-dr/76100); [Roon community: DR vs R128 DR](https://community.roonlabs.com/t/dynamic-range-dr-vs-r128-dr/19779?page=2); [Roon community: album DR wrong](https://community.roonlabs.com/t/dynamic-range-value-displayed-for-an-album-is-wrong/162876)
  - Streaming albums without bit-depth metadata break format filtering and playlist quality upgrades. Users also asked for bit depth and sample rate in the bottom bar — [Roon community: Tidal albums without bit depth](https://community.roonlabs.com/t/tidal-albums-without-any-bit-depth-information/296341); [Roon community: show bit depth & sample rate](https://community.roonlabs.com/t/please-show-bit-depth-sample-rate-on-bar-at-bottom/2300.md)
- **JRiver Media Center:**
  - "Analyze Audio" writes two dynamic-range measures to the file's tags: "Dynamic Range (DR)", a crest-factor value "compatible with the Dynamic Range Database", and "Dynamic Range (R128)".
  - Both can be added as columns from the column-header menu, and they stay empty until the files are analysed.
  - There is a "Needs audio analysis" smartlist, and the Reporter shows how much of the library has been analysed.
  - [JRiver wiki: Dynamic Range](https://wiki.jriver.com/index.php/Dynamic_Range); [JRiver wiki: Analyze Audio](https://wiki.jriver.com/index.php/Analyze_Audio)
- **foobar2000:** foo_truepeak scans BS.1770-5 true peak, ReplayGain, LRA and DR, and counts clipped samples — [foo_truepeak](https://www.foobar2000.org/components/view/foo_truepeak)
- **Strawberry:** EBU R128 loudness analysis and normalisation — [Strawberry README (Debian copy)](https://sources.debian.org/src/strawberry/1.2.18-1/README.md)
- **Lidarr:** a quality profile per artist with a cutoff (e.g., FLAC). "Cutoff Unmet" lists albums whose files are below it. FLAC quality definitions can be tightened, for example to exclude single-file CUE+FLAC rips — [Servarr wiki: Wanted](https://wiki.servarr.com/lidarr/wanted); [Servarr wiki: tips](https://wiki.servarr.com/lidarr/tips-and-tricks)
- **SongKong:** quality-aware duplicate resolution that deletes lower-quality copies or quarantines duplicates — [JThink](https://www.jthink.net/songkong/summary4.jsp)
- **beets:** `badfiles` integrity checking — [beets plugin index](https://docs.beets.io/en/stable/plugins/index.html)
- **Plexamp/Plex:** "sonic analysis" and "loudness analysis" are separate. Loudness analysis can be forced from the command line. A user reports that loudness normalisation sounds "crunched" — [Plex forum](https://forums.plex.tv/t/plexamp-not-showing-waveforms-tracks-imported-into-plex-on-august-16th/808955/8); [Plex forum](https://forums.plex.tv/t/loudness-normalization-produces-a-crunched-compressed-sound-on-plexamp/880073)
- [FC: covered] FlacCompagnon already measures DR, integrated LUFS, LRA, true peak, clipping and DC offset, and shows Hi-Res/DSD badges. [FC: gap] It has no persistent library, no filters or smart lists on these metrics, and no Versions-style comparison.

### Inferences
- **Name metrics precisely.** Show "DR (crest factor, DR-DB-compatible)" and "LRA (EBU R128)" separately, and document how album values are derived. Roon's single "Dynamic Range" label, which is really LRA, and its album = max(track) rule cause recurring confusion.
- **Make quality browsable.** Use quality columns plus saved views (e.g., "Fake 24-bit", "Suspected AAC/MP3 source", "Upsampled", "MD5 mismatch", "DR ≤ 7", "Needs analysis"), and an album-level roll-up (worst verdict across tracks). These are the filters Roon users ask for, and FlacCompagnon has the underlying data.
- **"Target quality" rules without downloading.** Borrow Lidarr's cutoff idea as a local rule, e.g., "flag albums below 16/44.1 genuine, or with a lossy-source verdict, as *upgrade wanted*". This fits the quality-first scope and avoids download automation.
- **Optional tag export of analysis results, as JRiver does.** Writing DR/verdict values into custom tags would make them visible in other players (Roon users already hand-tag DR01–DR20). It must be opt-in, because writing tags changes files and their checksums.

### Gaps
- Not verified: Plex/Plexamp lossless or hi-res badges; Audirvana's hi-res badges; MusicBee, Swinsian and foobar2000 columns for bit depth and sample rate; foobar2000's DR Meter component; whether any tag editor shows DR values or lossy-source warnings in its file list.

## Q5. What do users praise or miss in each tool?

### Takeaway
Users praise depth and automation (Yate actions, beets plugins), frequent maintenance (Mp3tag), Mac polish (Meta) and fingerprint-based identification (Picard, SongKong). They complain about unsafe or irreversible batch operations (Mp3tag undo), confusing or unfilterable metrics (Roon DR), duplicate false positives (SongKong), plugin breakage (Picard 3), slow updates (Swinsian), paywalled or sponsor-only builds (MediaMonkey Gold, Strawberry for macOS) and clumsy UIs (Yate).

### Cited Findings
- **Meta:** praised for its Mac focus and polish compared with cross-platform tools — [MacStories](https://www.macstories.net/mac/editing-flac-metadata-with-meta-for-mac/). An App Store review says some stability improvements are still needed — [App Store](https://apps.apple.com/app/meta-music-tag-editor/id558317092)
- **Yate:** powerful batch "actions" — [MusicBrainz wiki: Yate](https://musicbrainz.org/doc/Yate_Music_Tagger). Criticised for usability — [MacUpdate](https://macupdate.com/app/mac/44972)
- **Mp3tag:** undo is unreliable after renames, so users recommend backups — [Mp3tag community](https://community.mp3tag.de/t/f-undo-after-last-action-changes-directory-names/15439). Picking the right release from Tag Sources results was "often difficult", which led to the 3.26 change — [Mp3tag v3.26](https://community.mp3tag.de/t/mp3tag-v3-26-released/). Users ask for AcoustID support and resort to scripts — [Mp3tag community](https://community.mp3tag.de/t/fill-acoustid-id-field-with-acoustic-fingerprint-using-an-ai-generated-script/70422)
- **Picard:** spurious "changed" or "modified" states — [MetaBrainz community](https://community.metabrainz.org/t/tracks-showing-changes-after-saving-and-reloading/455605). No change highlight in some multi-file selections — [PICARD-255](https://tickets.metabrainz.org/browse/PICARD-255). "No simple undo" — [MetaBrainz community](https://community.metabrainz.org/t/clean-file-settings/525791). v2 plugins incompatible with 3.0 — [zeli.app (JP)](https://zeli.app/ja/story/49965047)
- **Roon:** users want DR in more views and filters, dispute R128 against crest-factor DR, and report wrong album DR values — [Roon community](https://community.roonlabs.com/t/please-expand-dr-to-other-views-and-filters/20417); [Roon community](https://community.roonlabs.com/t/select-r128-or-crest-factor-dr/76100); [Roon community](https://community.roonlabs.com/t/dynamic-range-value-displayed-for-an-album-is-wrong/162876)
- **Swinsian:** a user says it "hasn't had an official update in a while" — [MacUpdate](https://macupdate.com/app/mac/38791)
- **SongKong:** similar songs by the same artist are falsely declared duplicates — [JThink community](https://community.jthink.net/t/issues-with-duplicate-deletion/14153). Songs that got a fingerprint but no AcoustID ID were not recognised as duplicates — [JThink community](https://community.jthink.net/t/why-has-songkong-split-album-and-why-am-i-still-gettting-duplicates/11842)
- **Plexamp:** loudness normalisation sounds "crunched" for one user — [Plex forum](https://forums.plex.tv/t/loudness-normalization-produces-a-crunched-compressed-sound-on-plexamp/880073)
- **Strawberry:** Windows and macOS builds are only for sponsors — [Strawberry forum](https://forum.strawberrymusicplayer.org/post/8531). A user questions whether R128 normalisation has clipping protection (the user's own reading, not an official answer) — [Strawberry forum feed](https://forum.strawberrymusicplayer.org/topic/6074.rss) (thread attribution per search snippet; it may be topic 6005)
- **MediaMonkey:** automation (auto-organise, file monitor) is reserved for the paid Gold edition — [Wikiwand](https://wikiwand.com/en/articles/MediaMonkey)
- **MusicBee:** the official release-notes page lags behind the actual builds — [MusicBee release notes](https://wiki.getmusicbee.com/help/release-note); [VideoHelp](https://www.videohelp.com/software/MusicBee/version-history)
- **Lidarr:** albums appear to be "missing" because the default metadata profile includes only studio albums — [Lidarr FAQ](https://wiki.servarr.com/lidarr/faq)

### Inferences
- The recurring complaints point to cheap wins for FlacCompagnon that fit its character:
  - write safety: staged changes, diffs and automatic snapshots (Mp3tag, Picard);
  - clearly defined, filterable metrics (Roon);
  - conservative duplicate handling: quarantine, explain why two files match, never auto-delete (SongKong);
  - a visible release cadence (Swinsian, MusicBee);
  - polish that follows current macOS conventions (Meta praised, Yate criticised).
- FlacCompagnon being free and open on every platform, including macOS, sets it apart from Strawberry (sponsor-only Mac builds) and MediaMonkey (paywalled automation).

### Gaps
- The search budget ran out before Reddit (r/musichoarder, r/audiophile, r/macapps) and Hydrogenaudio could be queried. There are therefore no direct community quotes from those forums, no ranking of the most-requested features, and no Mac-specific user wishlist. These should be gathered in a follow-up if needed.
