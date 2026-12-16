# Published methods for detecting fake lossless audio and compression history (2000–2026): state of the art and relevance to FlacCompagnon

> Compiled 2026-12-16 for the FlacCompagnon "kombajn" roadmap. Scope: papers, abstracts, theses, method descriptions, datasets and evaluation practice only. No source code was opened, including repositories that accompany papers, in line with FlacCompagnon's clean-room rule ([FlacCompagnon repo, AGENTS.md](https://github.com/craft-and-code/FlacCompagnon)).
>
> **Evidence labels:** **[PR]** peer-reviewed journal or full-paper conference (JAES, IEEE/ACM/Elsevier/Springer journals, ICASSP, ISMIR, ACM IH&MMSec). **[CONV]** AES Convention paper (review status not verified). **[PP]** preprint (arXiv) with acceptance not verified. **[PR?]** venue normally reviewed, but authors or results not verified here. **[Report]** institutional report or thesis, review status unknown. **[INF]** informal: tool pages, blogs, journalism. **"FC:"** marks how a finding relates to FlacCompagnon v0.11.0.
>
> **Limits of this research run:**
> - The web-search budget shared by all agents ran out after about 20 searches. Planned topics that were never searched: Japanese pseudo-hi-res literature, dither and noise-shaping detection, HE-AAC/SBR, Opus, AC-3, dataset licences and patent status.
> - arxiv.org and hal.science were outside this session's network allowlist, so full texts could not be fetched. Most details below come from abstracts, bibliographic records and search-engine summaries.
> - All accuracy figures are the authors' own numbers. None were reproduced.

## Q1. What has been published since Derrien / Lacroix et al. on detecting lossy-compression history in PCM/lossless files, and on multi-codec detection (MP3, AAC-LC, HE-AAC/SBR, Vorbis, Opus/CELT, WMA, AC-3)?

### Takeaway
FlacCompagnon implements the quantization-lattice approach (Derrien, JAES 2019), which follows Fraunhofer's "inverse decoder" work (2000/2002). That family is still the most explainable published PCM-domain method, and this search found no peer-reviewed follow-up by Derrien. Since 2016 the field has moved to learned spectrogram detectors (Fraunhofer IDMT 2016, Deezer 2017, Universal Music Group at ISMIR 2024). These cover more codecs but explain less, and they tend to learn the codec low-pass cutoff. Most research on identifying codecs across many formats works on compressed bitstreams, not decoded PCM. No PCM-domain peer-reviewed detector was found that targets HE-AAC/SBR, Opus/CELT or AC-3, or that applies a WMA-specific lattice test.

### Cited Findings

#### Baseline already implemented in FlacCompagnon
- **[PR] O. Derrien, "Detection of Genuine Lossless Audio Files: Application to the MPEG-AAC Codec", JAES 67(3):116–123, 2019, doi:10.17743/jaes.2019.0002.**
  - **What it detects:** It separates true lossless files from files decoded from AAC and re-encoded as lossless, by detecting quantization errors in the time–frequency domain. It uses no machine learning.
  - **Reported results:** A test set of 1,576 files: originals plus AAC transcodes made with iTunes. The paper reports null false-positive ratios and very low false-negative ratios.
  - **Scope:** The author says the approach also applies to MP3. It was integrated into Lossless Audio Checker.
  - Sources: [AES E-Library](https://aes.org/publications/elibrary-page/?id=19892); [HAL hal-02055742](https://hal.science/hal-02055742); [ResearchGate record](https://www.researchgate.net/publication/331400801_Detection_of_Genuine_Lossless_Audio_Files_Application_to_the_MPEG-AAC_Codec).
  - **FC:** FC already implements this method, extended to MP3 and to L/R and M/S channel modes.
- **[CONV] Lacroix, Prime, Remy, Derrien, AES 139th Convention, paper 9416 (2015), "Lossless Audio Checker"** (reference given in the brief). The LAC software is still distributed as an installable package ([Chocolatey package page](https://community.chocolatey.org/packages/lossless-audio-checker)). The paper's test sets and error rates could not be retrieved (see Gaps).
- **FC's current scope and known limits, from its own docs:**
  - AAC is tested with 2048- and 256-sample windows, four window shapes and all 1024 alignments.
  - MP3 is tested with the full hybrid chain (512-tap polyphase, 32 subbands, 18-point MDCT, alias butterflies) over 576 granule alignments.
  - Both are examined in L/R and M/S.
  - A finding is raised only at 32, 44.1 and 48 kHz.
  - Stated limits: tonal, very quiet or processed signals violate the model; resampling, gain and re-encoding can erase the lattice; "a pure lossless 24-bit sine can still cross the AAC threshold".
  - Source: [FlacCompagnon repo, docs/transcoding.md](https://github.com/craft-and-code/FlacCompagnon).
- **[INF] Other open-source tools now market "fake lossless" detection.** choon describes itself as "Detect lossless audio files made from lossy ones". trueflac is on PyPI. A search summary said current open-source tools rely on the Derrien method. Their code was deliberately not opened. Sources: [choon](https://github.com/tetra-fox/choon); [trueflac on PyPI](https://pypi.org/project/trueflac/).

#### Precursor: the Fraunhofer "inverse decoder" (parameter recovery from decoded audio)
- **[CONV] J. Herre, M. Schug, "Analysis of Decompressed Audio – The 'Inverse Decoder'", AES 109th Convention (2000), paper 5256.** It asks whether compression parameters can be recovered from decoded audio, and presents an algorithm based on the MPEG-2/4 AAC coder. Sources: [FAU CRIS record](https://cris.fau.de/publications/111898424); [AES E-Library](https://aes.org/publications/elibrary-page/?id=9082).
- **[CONV] S. Moehrs, J. Herre, R. Geiger, "Analysing Decompressed Audio with the 'Inverse Decoder' – Towards an Operative Algorithm", AES 112th Convention (2002), paper 5576.**
  - First working inverse decoder, built for MP3. The authors assess reconstruction precision and computational cost.
  - Stated application: tandem-resistant re-encoding.
  - Authors from Fraunhofer IIS-A (Erlangen) and Fraunhofer AEMT (Ilmenau).
  - Sources: [FAU CRIS record](https://cris.fau.de/publications/106519864); [AES E-Library](https://aes.org/publications/elibrary-page/?id=11346); [Fraunhofer Publica](https://publica.fraunhofer.de/entities/publication/8702a439-3240-4a31-b2d6-dd8eb2ea6880/fullmeta).
  - **FC:** Same first step as FC's lattice search (find the framing, then test the quantizer grid). The inverse decoder goes further and recovers the parameters themselves, which is the natural route to a source-bitrate or settings estimate (see Q2).

#### Statistical classifiers on decoded PCM (pre-deep-learning)
- **[PR] D. Luo, W. Luo, R. Yang, J. Huang, "Compression history identification for digital audio signal", ICASSP 2012.** Covers MP3 and WMA. It analyses statistical properties of MDCT coefficients and in some cases can estimate the hidden compression rate. Source: [index record](https://search.isc.ac/Inventory/49/3150900.htm).
- **[PR] Luo et al., "Identifying Compression History of Wave Audio and Its Applications", ACM, 2014, doi:10.1145/2575978.**
  - Targets WAV decoded from MP3, WMA or AAC, using MFCC and MDCT features. Motivated by forensics, audio enhancement and blind quality assessment. Source: [DOI landing via Unpaywall](https://unpaywall.org/10.1145%2F2575978).
  - Later papers summarise it as zero-counts of MDCT coefficients plus MFCCs fed to an SVM. They say it performs adequately for low and medium quality (32–128 kbps) AAC, MP3 and WMA. This is a secondary summary and the exact passage was not verified. Sources: [KoreaScience PDF](https://koreascience.kr/article/JAKO201810237886669.pdf); [EUSIPCO 2018 PDF](https://new.eurasip.org/Proceedings/Eusipco/Eusipco2018/papers/1570436395.pdf).
  - **FC:** The only PCM-domain work found that covers **WMA**, which FC does not detect. Its reported operating range (≤128 kbps) suggests it is weak exactly where fake-lossless cases are hardest: high-bitrate sources.

#### Learned detectors on decoded PCM
- **[PR] D. Seichter, L. Cuccovillo, P. Aichroth (Fraunhofer IDMT), "AAC encoding detection and bitrate estimation using a convolutional neural network", ICASSP 2016, doi:10.1109/ICASSP.2016.7472041.** Works on decoded PCM and distinguishes 8 bitrate classes. Details in Q2. Sources: [paper PDF (TU Ilmenau)](https://www.tu-ilmenau.de/fileadmin/Bereiche/IA/neurob/Publikationen/conferences_int/2016/Seichter-ICASSP-2016.pdf); [Fraunhofer Publica](https://publica.fraunhofer.de/handle/publica/391986).
- **[PR] R. Hennequin et al. (Deezer), "Codec independent lossy audio compression detection", ICASSP 2017.**
  - A CNN on spectrograms decides whether PCM audio previously went through a lossy codec such as MP3 or AAC.
  - Reported "good performance on a large database" and robustness to codec type and to resampling.
  - The traces it relies on are zeroed-out time–frequency regions and band cutoffs.
  - Hardest cases are very high-quality encodes such as AAC at 320 kbps, where artefacts are only weakly visible.
  - Sources: [Deezer newsroom post](https://newsroom-deezer.com/2017/04/codec-independent-lossy-audio-compression-detection/); [Deezer at ICASSP 2017](https://newsroom-deezer.com/2017/04/deezer-at-icassp-2017/); [ResearchGate record](https://www.researchgate.net/publication/317723991_Codec_independent_lossy_audio_compression_detection).
- **[PR] H. V. Koops, G. Micchi, E. Quinton (Universal Music Group), "Robust Lossy Audio Compression Identification", ISMIR 2024, pp. 807–813; arXiv 2407.21545.**
  - Naively trained models give near-perfect detection on their own test sets but generalise poorly to lossy tracks made with codec parameters not seen in training.
  - Their fix is a random mask on the input spectrogram, so the model cannot rely only on the training set's codec cutoff frequency.
  - Architecture: 2 s of audio, then spectrogram plus optional random mask, then four convolutional layers.
  - Sources: [dblp](https://dblp.org/rec/conf/ismir/KoopsMQ24.html); [arXiv HTML](https://arxiv.org/html/2407.21545v1); [arXiv PDF](https://arxiv.org/pdf/2407.21545); [ResearchGate](https://www.researchgate.net/publication/382738942_Robust_Lossy_Audio_Compression_Identification); [secondary summary](https://scisimple.com/en/articles/2025-07-07-advancing-detection-of-lossy-audio-compression--a98vj4j).
- **[PP] W. Heo, S. Youn, Y. Kim, C. Chae, D. Shin, "Tracing the Origins: Legacy Codec Identification in Neural Audio Transcoding", arXiv 2609.14916.**
  - Submitted 14 Sep 2026. A search result associated it with Interspeech 2026; acceptance not verified.
  - Studies audio first coded with a legacy codec and then transcoded through a residual-vector-quantization (RVQ) neural codec. A Transformer over the RVQ token hierarchy performs three tasks: codec ID at fixed bitrate, bitrate classification at fixed codec, and an 18-class joint codec+bitrate task.
  - Finding: legacy-codec traces survive neural transcoding.
  - Sources: [arXiv abstract](https://arxiv.org/abs/2609.14916); [ISCA Interspeech 2026 archive index](https://www.isca-archive.org/interspeech_2026/index.html).

#### Multi-codec identification (mostly bitstream-domain)
- **[PR] S. Hicsonmez, H. T. Sencar, I. Avcibas, "Audio codec identification from coded and transcoded audios", Digital Signal Processing 23(5):1720–1730, 2013, doi:10.1016/j.dsp.2013.04.005.**
  - Identifies the codec of a *coded* file without decoding it, without metadata and without assuming the bitstream format, using "chaotic" and randomness features.
  - 16 codecs (high-quality audio, PSTN, cellular, VoIP), tested on speech and music.
  - Separates singly coded from transcoded files with high accuracy, and identifies the first codec of a double encoding with about 80% accuracy, except under severe compression in the transcoding step.
  - Earlier versions: "Audio codec identification through payload sampling" (2011, a few-kB random block) and "Classification of audio codecs based on coding characteristics" (2012).
  - Sources: [HBKU record](https://elmi.hbku.edu.qa/en/publications/audio-codec-identification-from-coded-and-transcoded-audios/); [dblp](https://dblp.dagstuhl.de/rec/journals/dsp/HicsonmezSA13.html); [Bohrium summary](https://www.bohrium.com/paper-details/audio-codec-identification-from-coded-and-transcoded-audios/813229115992702978-4023); [2011 version](https://elmi.hbku.edu.qa/en/publications/audio-codec-identification-through-payload-sampling/); [2012 version](https://acikerisim.ozal.edu.tr/items/16146bc8-8990-4708-a3e3-503b28222696/full); [related "Methods for identifying traces of compression in audio"](https://elmi.hbku.edu.qa/en/publications/methods-for-identifying-traces-of-compression-in-audio/).
- **[PP] F. Jafari, "Fast Audio Codec Identification Using Overlapping LCS", arXiv 2502.00950 (Feb 2025).** Features come from overlapped longest-common-substring/subsequence matching and feed an ML classifier. Feature extraction is reported about 8× faster than conventional LCS with minimal accuracy loss. A 97% accuracy figure appeared in a snippet, but its setup was not verified. Sources: [arXiv HTML](https://arxiv.org/html/2502.00950v3); [arXiv abstract](https://web3.arxiv.org/abs/2502.00950).

#### Framing traces of other MDCT codecs in decoded audio
- **[PR] R. Korycki, "Detection of Montage in Lossy Compressed Digital Audio Recordings", Archives of Acoustics 39(1):65–72, 2014** (Polish Academy of Sciences journal). Detects montage with frame-offset analysis of MDCT-based codecs. Applied to **AAC and Ogg Vorbis**, including the effect of encoder parameters. Sources: [Archives of Acoustics](https://acoustics-old.ippt.pan.pl/index.php/aa/article/view/1522); [PDF](https://journals.pan.pl//Content/101430/PDF/07_paper.pdf).
  - **FC:** Indicates that the **Vorbis** framing grid can be found in decoded audio. That is a prerequisite for any Vorbis-specific test.

#### Codec coverage of PCM-domain evidence found in this search

| Codec | PCM-domain published evidence found | FC status |
|---|---|---|
| MP3 | Inverse decoder 2002 ([FAU](https://cris.fau.de/publications/106519864)); Luo 2012/2014 ([record](https://search.isc.ac/Inventory/49/3150900.htm)); Hennequin 2017 ([Deezer](https://newsroom-deezer.com/2017/04/codec-independent-lossy-audio-compression-detection/)); Derrien 2019 says applicable ([AES](https://aes.org/publications/elibrary-page/?id=19892)) | Implemented (lattice) |
| AAC-LC | Herre & Schug 2000 ([FAU](https://cris.fau.de/publications/111898424)); Luo 2014 ([DOI](https://unpaywall.org/10.1145%2F2575978)); Seichter 2016 ([PDF](https://www.tu-ilmenau.de/fileadmin/Bereiche/IA/neurob/Publikationen/conferences_int/2016/Seichter-ICASSP-2016.pdf)); Derrien 2019 | Implemented (lattice) |
| HE-AAC / SBR | None found | Not detected |
| Vorbis | Korycki 2014, framing only ([AA](https://acoustics-old.ippt.pan.pl/index.php/aa/article/view/1522)); possibly inside "codec independent" CNNs (codec list not verified) | Not detected |
| Opus / CELT | No peer-reviewed PCM-domain detector found; informal tools claim it (below) | Not detected |
| WMA | Luo 2012/2014 | Not detected |
| AC-3 | None found | Not detected |

- **[INF] Informal multi-codec claims.**
  - simpleaudiospectral says it "finds MP3/AAC/Opus transcodes, upsampled hi-res and padded 24-bit", "names the source codec" and also measures EBU R128, DR and clipping in a self-hosted web app with an HTTP API ([GitHub description](https://github.com/fishingpvalues/simpleaudiospectral)).
  - Tool guides returned for this topic describe codec low-pass "brick walls" being used to name MP3 (by bitrate class), AAC, Opus or Vorbis sources ([simpleaudiospectral](https://github.com/fishingpvalues/simpleaudiospectral); [HIFI X Player guide](https://www.hifixplayer.com/fake-flac-guide); [vibesdj checker](https://vibesdj.io/dj-tools/audio-quality-checker); [acusticax](https://acusticax.com/en/fake-lossless-detector/)).
  - None of these claims is backed by a published validation.

#### Related defect detection (tangential, relevant to FC's click/dropout measures)
- **[PR] D. Wolff, R. Mignot, A. Roebel, "Audio Defect Detection in Music with Deep Networks", ISMIR 2021, pp. 762–768; arXiv 2202.05718.**
  - Detects two defects that labels see in incoming media: glitches heard after decoding corrupted MP3 data, and clicks.
  - Uses a Wave-U-Net adaptation, trained on simulated artefacts.
  - Evaluated on the Free Music Archive and genre-specific datasets. Their click detector ("Hook-Net") beat a state-of-the-art click-detection baseline.
  - Sources: [ISMIR anthology](https://ir.webis.de/anthology/2021.ismir_conference-2021.95); [arXiv PDF](https://arxiv.org/pdf/2202.05718); [HAL](https://hal.archives-ouvertes.fr/hal-03566663).
  - **FC:** A benchmark and idea source for the existing click and dropout detectors. "Corrupted-MP3 glitch" detection would be a new defect class for lossy-sourced files.

### Inferences
- FC's lattice detector sits in the explainable, non-ML branch of the literature (inverse decoder → Derrien). No newer explainable PCM-domain method was found that outperforms it. The main published alternatives are CNNs, and they bring the generalisation problems described in Q4.
- **Highest-value gap: more codecs.**
  - **WMA** has published statistical (non-lattice) evidence (Luo).
  - **Vorbis** framing is detectable (Korycki).
  - **HE-AAC/SBR, Opus/CELT and AC-3:** nothing PCM-domain was found.
  - Hypothesis to check against the specifications (Vorbis I spec, RFC 6716): Vorbis (floor plus vector-quantized residue) and Opus/CELT (explicit band energies plus pyramid vector quantization) do not quantize each MDCT coefficient on a scalar grid the way AAC/MP3 do. A direct port of the scalar-lattice test is therefore unlikely to work. Codec-specific structural tests may be needed: band-energy quantization steps for CELT, floor-curve structure for Vorbis, and LF→HF patch correlation for SBR.
- **Explainable codec-agnostic feature.** Deezer's description of what its CNN keys on (zeroed-out time–frequency regions, band cutoffs) suggests an explainable feature: the density of frame-to-frame varying spectral holes ("zeroed bands") inside the passband. This differs from a smooth natural roll-off, so it may avoid the dark-recording trap that made FC drop the cutoff verdict. This is a hypothesis to validate, not a published method.
- **Bitstream-domain codec identification** (Hicsonmez; Jafari) is irrelevant for FLAC input. It becomes useful if FC ever analyses unknown or mislabelled lossy files in a library, e.g. an `.m4a` that is really something else.
- **Neural-codec chains** (Heo et al. 2026) are a future threat model: music that went legacy codec → neural codec → FLAC. Nothing in FC targets it, and the work is a preprint.

### Gaps
- Full texts of Lacroix et al. 2015 and Derrien 2019 could not be read (hal.science blocked), so their exact per-bitrate rates, encoders and limitations, beyond the abstract, are missing. A Derrien author page exists ([ResearchGate](https://www.researchgate.net/scientific-contributions/Olivier-Derrien-31805598)), but no post-2019 follow-up on lossless authenticity was found. The Google Scholar citation lists of Derrien 2019 and Lacroix 2015 could not be traversed.
- Which codecs Hennequin et al. 2017 and Koops et al. 2024 trained and tested on (e.g. Vorbis, Opus, WMA?), and their exact accuracies, were not retrievable.
- Never searched, because the search budget ran out: HE-AAC/SBR detection, Opus/CELT detection, AC-3 detection, and cross-codec framing-grid analysis. A known candidate here is Gärtner, Cuccovillo et al., "Efficient cross-codec framing grid analysis for audio tampering detection", AES 136th Convention (2014). It comes from background knowledge and was not verified in this session.
- Two items surfaced only as titles, with content unknown: an AES E-Library item ([elib 21671](https://www.aes.org/e-lib/download.cfm/21671.pdf?ID=21671)) and a FAU 2024 Interspeech paper ([PDF](https://faui1-files.cs.fau.de/public/publications/mmsec/2024-Moussa-Interspeech.pdf)).

## Q2. Which methods estimate the original bitrate, encoder or settings of a lossy source, and how accurate are they?

### Takeaway
PCM-domain **bitrate** estimation is demonstrated for AAC: Seichter et al. 2016 report 8 classes at 94.65% from 116 ms and 97.90% from 2 s. For MP3/WMA it is partial: Luo et al. 2012 estimate the hidden rate "in some cases". Bitstream-domain methods estimate the first-compression bitrate of double-compressed MP3 (Bianchi et al. 2013) and the first codec in transcoding chains (~80%, Hicsonmez et al. 2013). The inverse decoder's parameter recovery is the route that fits FC's lattice search best. No peer-reviewed method was found that identifies the specific *encoder implementation* (e.g. LAME vs Apple vs FDK) from decoded PCM.

### Cited Findings
- **[PR] Seichter, Cuccovillo, Aichroth, ICASSP 2016 (AAC bitrate from decoded PCM).**
  - CNN with 8 bitrate classes. Average accuracy **94.65% from 116.10 ms** of audio and **97.90% from 2 s**.
  - The input representation builds on MDCT-domain traces and MFCC-type features, per the abstract summary.
  - The conference slides give 94.56%, a typo-level discrepancy; the paper says 94.65%.
  - Sources: [paper PDF](https://www.tu-ilmenau.de/fileadmin/Bereiche/IA/neurob/Publikationen/conferences_int/2016/Seichter-ICASSP-2016.pdf); [Fraunhofer Publica](https://publica.fraunhofer.de/handle/publica/391986); [SigPort slides](https://sigport.org/sites/all/modules/pubdlcnt/pubdlcnt.php?fid=5285).
  - **FC:** Shows that a fine-grained bitrate class is recoverable from short PCM excerpts for one codec. FC gives no source-bitrate estimate today.
- **[PR] Luo et al., ICASSP 2012 (MP3/WMA).** MDCT coefficient statistics can estimate the hidden compression rate in some cases ([index record](https://search.isc.ac/Inventory/49/3150900.htm)).
- **[PR] Bianchi, De Rosa, Fontani, Rocciolo, Piva, ACM IH&MMSec 2013, "Detection and classification of double compressed MP3 audio tracks".** A single measure decides single vs double compression and can also estimate the **bitrate of the first compression**. It operates on an MP3 file ([open-access PDF](https://iris.polito.it/bitstream/11583/2508475/2/bianchi_IHMMSEC13_OA.pdf); [EURASIP 2014 follow-up](https://link.springer.com/doi/10.1186/1687-417X-2014-10)).
- **[PR] Hicsonmez et al., DSP 2013.** Identifies the **first codec** in a double encoding at about 80%, except under severe compression in the transcoding step. Bitstream-domain, 16 codecs ([HBKU record](https://elmi.hbku.edu.qa/en/publications/audio-codec-identification-from-coded-and-transcoded-audios/)).
- **[PR] R. Korycki, "Authenticity examination of compressed audio recordings using detection of multiple compression and encoders' identification", Forensic Science International 238:33–46, 2014.** Computes feature vectors for multiple-compression detection and identifies encoders with ML classifiers. Accuracy and encoder list not retrieved ([PubMed/QxMD record](https://read.qxmd.com/read/24637036/authenticity-examination-of-compressed-audio-recordings-using-detection-of-multiple-compression-and-encoders-identification)). A 2018 review says the paper uses different analysis windows and histogram analysis to improve detection rates ([review PDF](https://core.ac.uk/download/491419426.pdf)).
- **[PP] Heo et al. 2026.** Bitrate classification at fixed codec and an 18-class joint codec+bitrate task, run on RVQ tokens after neural transcoding. Numbers not retrieved ([arXiv](https://arxiv.org/abs/2609.14916)).
- **[CONV] Inverse decoder (Herre & Schug 2000; Moehrs, Herre, Geiger 2002).** Goal: recover compression parameters from decoded audio. The MP3 implementation's reconstruction precision and cost are assessed ([FAU 2000](https://cris.fau.de/publications/111898424); [FAU 2002](https://cris.fau.de/publications/106519864)).
- **[PR, context] Deezer 2017.** Very high bitrate encodes (e.g. AAC 320 kbps) are the hardest to detect at all, so any bitrate estimate is least reliable exactly there ([Deezer newsroom](https://newsroom-deezer.com/2017/04/codec-independent-lossy-audio-compression-detection/)).
- **[INF] Cutoff-to-bitrate mapping.** Hobby tools claim to name the source codec and "MP3 by bitrate class" from the low-pass brick wall. No validation was published ([simpleaudiospectral](https://github.com/fishingpvalues/simpleaudiospectral)).

### Inferences
- FC's lattice search already finds the winning alignment, window sequence and channel mode. An inverse-decoder-style second pass could estimate a **"probable source" line**: codec + bitrate class + an uncertainty label. It could use these features:
  1. quantizer step sizes (scalefactors / global gain) per scalefactor band;
  2. the highest band with non-zero quantized energy (a codec-domain cutoff, more robust than an FFT cutoff);
  3. the fraction of zeroed bands;
  4. block-switching statistics.

  A calibration table would come from FC's own controlled encodes (see Q6). This is an engineering proposal, not a published method.
- Cutoff-based bitrate tables are encoder- and version-specific, and dark masters confound them. So a cutoff should at most *corroborate* a lattice-based bitrate class, consistent with FC's decision that the spectral cutoff gives no verdict ([FlacCompagnon repo, docs/spectral-cutoff.md](https://github.com/craft-and-code/FlacCompagnon)).
- Identifying the encoder (LAME, FhG, Apple, FDK, FAAC, Nero …) from PCM would need FC's own research. Candidate cues are encoder-specific low-pass choices, short-block decisions and behaviour of the highest scalefactor band. No peer-reviewed PCM-domain basis was found, so it should be presented as "hint", not a finding.

### Gaps
- D'Alessandro & Shi, "MP3 bit rate quality detection through frequency spectrum analysis" (ACM MM&Sec 2009), is known from background knowledge, but the search could not confirm it. Its accuracy is unknown here.
- Böhme & Westfeld, "Statistical characterisation of MP3 encoders for steganalysis" (ACM MM&Sec 2004), is bitstream-based encoder identification. It is background knowledge, not verified in this session.
- VBR vs CBR discrimination, HE-AAC bitrate (SBR crossover frequency) and Opus bitrate estimation from PCM were not researched (search budget exhausted).
- Exact accuracies for Luo 2012/2014, Korycki 2014 and Heo 2026 could not be read.

## Q3. What do audio-forensics papers on double compression (MP3-in-MP3, AAC-in-AAC, transcoding chains) offer that could apply here?

### Takeaway
Double-compression forensics (2009–2022) is a mature literature, but nearly all of it reads the quantized coefficients of a **lossy bitstream** (MDCT histograms, Huffman codebook indices, scale factors), not decoded PCM. Four ideas transfer to FC:
1. calibration by simulated re-compression;
2. short-window localization;
3. explicit treatment of the hardest "same bitrate" case;
4. a separate **"fake-bitrate MP3/AAC"** check for lossy files in a user's library, e.g. a 320 kbps file made from 128 kbps.

### Cited Findings
- **[PR] R. Yang, Y. Q. Shi, J. Huang, "Defeating fake-quality MP3", 11th ACM Multimedia & Security Workshop (2009).** Fake-quality MP3s (re-encoded from a lower bitrate) contain fewer small-value MDCT coefficients than normal MP3s. Counts of small-value coefficients serve as features, and the authors claim to be the first to detect fake-quality MP3. Sources: [NJIT Digital Commons](https://digitalcommons.njit.edu/fac_pubs/11842); [NJIT research portal](https://researchwith.njit.edu/en/publications/defeating-fake-quality-mp3/).
- **[PR?] "Detecting double compression of audio signal", Proc. SPIE 7541, 75410K (2010)** ([SPIE](https://spiedigitallibrary.org/conference-proceedings-of-spie/7541/75410K/Detecting-double-compression-of-audio-signal/10.1117/12.838695.short)), and **"Detection of Double MP3 Compression"** ([academia.edu copy](https://www.academia.edu/29322628/Detection_of_Double_MP3_Compression)). Authors and results were not verified in this session.
- **[PR] T. Bianchi, A. De Rosa, M. Fontani, G. Rocciolo, A. Piva, "Detection and localization of double compression in MP3 audio tracks", EURASIP Journal on Information Security 2014:10.**
  - Measures how closely the histogram of quantized MDCT coefficients matches a **simulated single-compression version** of the same file.
  - Applying it to **short windows localizes** tampered portions.
  - Also describes a simpler detector that counts ±1-valued MDCT coefficients against a threshold T, compared with Yang et al. in the fake-quality scenario.
  - Sources: [Springer](https://link.springer.com/doi/10.1186/1687-417X-2014-10); [PDF](https://jis-eurasipjournals.springeropen.com/track/pdf/10.1186/1687-417X-2014-10); [IH&MMSec 2013 precursor](https://iris.polito.it/bitstream/11583/2508475/2/bianchi_IHMMSEC13_OA.pdf).
- **[PR] Z. Xiang, P. Bestagini, S. Tubaro, E. J. Delp, "Forensic Analysis and Localization of Multiply Compressed MP3 Audio Using Transformers", ICASSP 2022, doi:10.1109/ICASSP43922.2022.9747639.** A frame-level transformer localizes the parts of an MP3 that were compressed more than once (splicing). The dataset has **486,743 MP3 clips**. Sources: [arXiv](https://arxiv.org/pdf/2203.16499); [BibBase](https://bibbase.org/network/publication/xiang-bestagini-tubaro-delp-forensicanalysisandlocalizationofmultiplycompressedmp3audiousingtransformers-2022); [SigPort](https://sigport.org/node/6339).
- **[PR] Jin et al., "An efficient algorithm for double compressed AAC audio detection", Multimedia Tools and Applications (2016), doi:10.1007/s11042-015-2552-2.**
  - Builds probability and Markov features from **AAC Huffman codebook indices**, with FAAC/FAAD2.
  - Probability features fail when the transcoding uses the **same bitrate**, which motivated the Markov features.
  - The authors claim high accuracy, low complexity, and the first double-compression detector for AAC.
  - Sources: [DOI landing](https://unpaywall.org/10.1007%2Fs11042-015-2552-2); [Bohrium summary](https://www.bohrium.com/paper-details/an-efficient-algorithm-for-double-compressed-aac-audio-detection/814635665575641088-2728).
- **[PR] Information (MDPI), July 2018: AAC double compression via scale-factor differences.** Average accuracy **99.91%** for low→high bitrate transcoding and **97.98%** at the same bitrate ([DOAJ record](https://doaj.org/article/51d909cd48ae44bda961d79b17823849)).
- **[Report] "A Method to Detect AAC Audio Forgery"** (Sam Houston State University repository; listed in the NIJ library). A bitrate mismatch exposes inserted segments, while the same bitrate makes detection hard. Proposes a "shift-recompression differential" method ([SHSU PDF](https://shsu-ir.tdl.org/bitstream/20.500.11875/3253/1/Method%20to%20Detect%20AAC%20Audio%20Forgery_OCR.pdf); [NIJ listing](https://nij.ojp.gov/index%2ephp/library/publications/method-detect-aac-audio-forgery)).
- **[PR] Korycki 2014 (FSI and Archives of Acoustics).** Multiple-compression detection and encoder identification for authenticity, plus frame-offset montage detection for AAC and Vorbis ([FSI record](https://read.qxmd.com/read/24637036/authenticity-examination-of-compressed-audio-recordings-using-detection-of-multiple-compression-and-encoders-identification); [Archives of Acoustics](https://acoustics-old.ippt.pan.pl/index.php/aa/article/view/1522)).
- **[PR?] D. Yan et al., "Compression history detection for MP3 audio" (c. 2018).** Title and authorship only ([ResearchGate PDF link](https://researchgate.net/profile/Diqun-Yan-2/publication/323969962_Compression_history_detection_for_MP3_audio/links/5b68fc9c299bf14c6d94f912/Compression-history-detection-for-MP3-audio.pdf)).
- **[PP] Survey "An Overview of Recent Work in Media Forensics: Methods and Threats" (arXiv 2204.12067, 2022).** Lists AAC Huffman table indices, QMDCT coefficients and scale factors as double-compression features ([arXiv PDF](https://arxiv.org/pdf/2204.12067)).

### Inferences
- **Fake-bitrate check for lossy files.** FC's library scope already includes lossy files. A detector for "320 kbps MP3 / 256 kbps AAC re-encoded from a lower bitrate" could reuse the MP3/AAC transform code FC already has. It would read quantized coefficients directly from the bitstream, using small-value / ±1 counts (Yang 2009; Bianchi 2014), or scale-factor-difference statistics for AAC (Information 2018). This is a cheap, well-published feature for the "kombajn".
- **Calibration by re-compression.** Bianchi's "compare with a simulated single compression" maps onto FC's problem: re-encode the FLAC with a hypothesised codec and settings, then check whether the statistics stay stable (idempotence) or shift. It would need a bundled encoder (licence and patent implications in Q7) and is only a hypothesis for PCM input.
- **Localization timeline.** Window-level scoring (Bianchi 2014; Xiang 2022) suggests an **evidence timeline** in FC's UI: per-segment lattice scores along the track. It would expose partially lossy tracks, such as patched segments or compilations mixing sources. It would also make the verdict more explainable and support the "beautiful design" goal.
- **Same-bitrate analogue.** The same-bitrate case is the documented hard case in double compression (Jin 2016; SHSU). The analogue for FC is a FLAC made from a 320 kbps MP3 or 256 kbps AAC. Validation should stratify by source bitrate (see Q6).

### Gaps
- Most numbers above come from abstracts; datasets, encoders and per-condition results were not checked.
- No double-compression paper found for Vorbis-in-Vorbis or Opus-in-Opus, or for cross-codec chains in PCM (e.g. MP3 → AAC → FLAC), other than Hicsonmez's bitstream-domain first-codec identification.

## Q4. What machine-learning / deep-learning approaches exist, how well do they generalise and how explainable are they? What are the risks?

### Takeaway
Learned detectors report near-perfect in-distribution accuracy but generalise poorly to unseen codec settings because they learn the low-pass cutoff (Koops et al., ISMIR 2024). That is the same shortcut FC deliberately rejected after dark recordings caused false positives. Published work gives no false-positive rates on dark or classical masters and little on explainability. A small CNN could serve as an optional "second opinion" next to FC's explainable lattice evidence, but not as a verdict.

### Cited Findings
- **[PR] Seichter et al., ICASSP 2016:** CNN, 8 AAC bitrate classes, 94.65% from 116 ms and 97.90% from 2 s ([PDF](https://www.tu-ilmenau.de/fileadmin/Bereiche/IA/neurob/Publikationen/conferences_int/2016/Seichter-ICASSP-2016.pdf)).
- **[PR] Hennequin et al. (Deezer), ICASSP 2017:** spectrogram CNN, robust to codec type and resampling. It keys on zeroed-out time–frequency regions and band cutoffs, and weakly visible artefacts at about 320 kbps AAC are the hard case ([Deezer newsroom](https://newsroom-deezer.com/2017/04/codec-independent-lossy-audio-compression-detection/)).
- **[PR] Koops, Micchi, Quinton (UMG), ISMIR 2024:** naive training gives near-perfect test accuracy, but performance is "severely worse" on codec parameters unseen in training. Random spectrogram masking stops the model leaning on the codec cutoff. The model is small: 2 s input, four convolutional layers ([arXiv HTML](https://arxiv.org/html/2407.21545v1); [dblp](https://dblp.org/rec/conf/ismir/KoopsMQ24.html)).
- **[PR] Xiang et al., ICASSP 2022:** frame-level transformer for localizing multiple compression in MP3, trained on 486,743 clips ([arXiv](https://arxiv.org/pdf/2203.16499)).
- **[PR] Wolff et al., ISMIR 2021:** Wave-U-Net for corrupted-MP3 glitches, trained on simulated artefacts and evaluated on FMA and genre datasets. Their click detector beat a state-of-the-art baseline ([ISMIR anthology](https://ir.webis.de/anthology/2021.ismir_conference-2021.95)).
- **[PP] Heo et al. 2026:** Transformer over neural-codec RVQ tokens; legacy-codec traces survive neural transcoding ([arXiv](https://arxiv.org/abs/2609.14916)).
- **[PR] Luo et al. 2014:** classical features (MDCT zero-counts, MFCC) with an SVM, reported adequate at 32–128 kbps. Secondary summary ([EUSIPCO 2018 PDF](https://new.eurasip.org/Proceedings/Eusipco/Eusipco2018/papers/1570436395.pdf)).
- **[PP] Adjacent deepfake work shows that codec traces and learned detectors interact.**
  - A 2026 preprint finds that conventional MP3/AAC/Opus compression moderately degrades audio-deepfake detectors ([arXiv 2610.07216](https://arxiv.org/pdf/2610.07216)).
  - A 2024 preprint targets compression-robust synthetic speech detection with a patched spectrogram transformer ([arXiv 2402.14205](https://arxiv.org/pdf/2402.14205)).
- **FC's own design decisions:**
  - The displayed spectral cutoff "is intentionally not the verdict input" because a full-track FFT "can read low for a native dark recording".
  - FC states that scores are "evidence for the tested model, not a probability".
  - Sources: [FlacCompagnon repo, docs/upsampling.md and docs/transcoding.md](https://github.com/craft-and-code/FlacCompagnon).

### Inferences
- **Risk 1: cutoff shortcut leading to false positives on dark masters.** Koops et al. show that CNNs default to learning the cutoff. FC's own experience shows the cutoff misfires on dark recordings. Any ML model FC adopts must therefore be trained with masking or cutoff-randomised augmentation. It must also be evaluated on a dedicated "dark genuine" set: classical, acoustic, archival, analogue-tape transfers, low-pass-mastered pop.
- **Risk 2: dataset and encoder bias.** Every paper found trains on one organisation's catalogue or on a few encoders, e.g. iTunes AAC in Derrien and FAAC/FAAD2 in Jin. FC users meet arbitrary encoders and versions. Unseen-encoder hold-out tests are mandatory (Koops' lesson).
- **Risk 3: explainability mismatch.** FC's philosophy reports evidence (lattice score, applicability, skip reason), not a probability. A CNN score would conflict with that unless it is shown as a separate "learned second opinion" with a visual explanation, e.g. a saliency overlay on FC's spectrogram view. No published saliency or explainability study for this task was found.
- **Risk 4: licences and the clean-room rule.**
  - Shipping pretrained weights from a paper would import another project's artefact, which is not a specification.
  - Training FC's own small model on licence-clear data is compatible with the "implement from specifications and first principles" rule, but the training corpus licence then governs redistribution of the weights.
- **Model size.** The Koops architecture (2 s spectrogram, 4 conv layers) suggests a model of a few MB at most. Running it in a Rust/Tauri desktop app via an ONNX-compatible inference crate is plausible. This is engineering inference; crate choice and licences are to be verified.
- **Where ML adds most value for FC:** codecs without a scalar lattice (Opus, Vorbis, HE-AAC), and audio that was resampled after lossy decoding, where Deezer reports robustness and the lattice is destroyed.

### Gaps
- None of the retrieved abstracts reports false-positive rates on dark, classical or hi-res genuine masters, model parameter counts, inference time, or calibration (reliability) curves.
- Deezer's AI-generated-music detection work (2024–2025) and other music-deepfake datasets were not researched (budget). They are adjacent to the "kombajn" vision.
- The codec lists, bitrates and per-codec accuracies of Hennequin 2017 and Koops 2024 were not retrievable.

## Q5. What methods exist for detecting resampling (upsampling from 44.1/48 kHz, resampler fingerprints, anti-alias filter traces) and fake bit depth (dithering / noise-shaping analysis)?

### Takeaway
Peer-reviewed resampling forensics is mostly periodicity analysis of interpolation, built for images and speech (Mahdian & Saic, IEEE TIFS 2008; audio adaptations 2014–2024). It detects simple interpolators and is sensitive to noise. It does not address the band-limited, high-quality sample-rate conversion used in music mastering, which is what FC's MDCT dead-zone heuristic targets. No peer-reviewed paper was found on detecting pseudo-hi-res music (44.1/48 kHz upsampled to 88.2/96/192 kHz) or audio bit-depth expansion. Practical guidance comes only from tools and blogs.

### Cited Findings
- **[PR] B. Mahdian, S. Saic, "Blind Authentication Using Periodic Properties of Interpolation", IEEE TIFS (2008).** Interpolation introduces periodic changes in the covariance structure, and the period depends on the interpolation kernel. The detector applies a Radon transform to the signal derivative, searches for periodicity, and can estimate the resampling rate. Built for images; the principle is general. Sources: [UTIA PDF](https://library.utia.cas.cz/separaty/2008/ZOI/saic-blind%20authentication%20using%20periodic%20properties%20ofinterpolation.pdf); [ResearchGate](https://www.researchgate.net/publication/3455435_Blind_Authentication_Using_Periodic_Properties_of_Interpolation).
- **[PR] Noise sensitivity.** High sensitivity to noise is a recognised weakness of interpolation-periodicity detectors ([UTIA, resampling plus noise-inconsistency analysis](https://library.utia.cas.cz/separaty/2008/ZOI/saic-detection%20of%20resampling%20supplemented%20with%20noise%20inconsistencies%20analysis%20for%20image%20forensics.pdf)).
- **[PR] "Information-theoretic Bounds of Resampling Forensics", ACM IH&MMSec 2017.** Common kernels reuse the same interpolation coefficients periodically, which creates periodic linear correlations. The paper analyses theoretical limits of detecting them ([PDF](https://informationsecurity.uibk.ac.at/pdfs/PB2017_IHMMSEC.pdf)).
- **[PR] Hou, Wu, Zhang, "Audio Re-sampling Detection in Audio Forensics Based on Second-Order Derivative", Journal of Shanghai University (Natural Science), 2014.** Resampled audio shows spectral peaks in the second derivative, at positions tied to the resampling factor. The authors claim it works with common nonlinear interpolation ([abstract](https://www.journal.shu.edu.cn/EN/abstract/abstract5816.shtml)).
- **[PR] "Digital Audio Resampling Detection Based on Sparse Representation Classifier and Periodicity of Second Derivative", JDIM 13(2).** Second-derivative periodicity with a sparse-representation classifier ([PDF](https://www.dline.info/fpaper/jdim/v13i2/v13i2_5.pdf)).
- **[PR] "Pyramid Feature Attention Network for Speech Resampling Detection", Applied Sciences 2024, doi:10.3390/app14114803.** A deep-learning detector for speech across different interpolation methods; it notes that some earlier audio methods only handled linear interpolation ([DOI](https://doi.org/10.3390/app14114803)).
- **[INF] Pseudo-hi-res and padded-bit-depth practice (tool pages and guides).**
  - A 96 kHz file that falls silent at about 22.05 kHz is described as a likely upsampled CD rip.
  - One tool compares the band above 24 kHz with the audible band and reports a probable original rate.
  - One source warns that a faint band above 22 kHz does not prove a native hi-res recording.
  - A 16-bit master in a 24-bit container leaves the low 8 bits at zero, which a bit-usage histogram exposes.
  - Sources: [HIFI X Player guide](https://www.hifixplayer.com/fake-flac-guide); [simpleaudiospectral](https://github.com/fishingpvalues/simpleaudiospectral); [Real-Hi-Res](https://github.com/SU2H1/Real-Hi-Res); [soniqtools](https://soniqtools.com/analyzer/); [vibesdj](https://vibesdj.io/dj-tools/audio-quality-checker); [acusticax](https://acusticax.com/en/fake-lossless-detector/).
- **[INF] Journalism, 2025:** "Most 24-Bit Audio Files Are Just Upsampled CDs With a Higher Price Tag, According to Experts". Unverified, no methodology retrieved ([Headphonesty](https://www.headphonesty.com/2025/06/audio-files-upsampled-cds-higher-price-tag/)).
- **[PP] "Identification of fake stereo audio" (arXiv 2104.09832, 2021).** Builds a corpus for fake-stereo detection and uses MFCC features with an SVM ([arXiv PDF](https://arxiv.org/pdf/2104.09832)).
  - **FC:** FC has its own exact-equality and relative-energy fake-stereo check with a 60 dB engineering threshold ([FlacCompagnon repo, docs/fake-stereo.md](https://github.com/craft-and-code/FlacCompagnon)). This corpus could serve as validation material if its licence allows.
- **FC's current methods, from its docs:**
  - **Upsampling:** runs only above 48 kHz. It flags when ≥70% of analysed MDCT frames show a dead zone, the mean MDCT cutoff is below 90% of Nyquist and at or below 30 kHz, and the mean level above the cutoff is ≤ −75 dB relative to the frame peak. It samples one in four hops, capped at 240 frames.
  - **Upscaling:** exact unused bits, plus a hidden grid surviving low-level export noise (±16 LSB residual bound). It explicitly rejects inferring bit depth from the noise floor.
  - **DSD:** a 30 dB PCM-Nyquist step threshold. On synthetic ground truth it measured about 3 dB for native-band content and about 50 dB for 44.1 kHz-limited content.
  - Source: [FlacCompagnon repo, docs/upsampling.md, docs/upscaling.md, docs/dsd-pcm-source.md](https://github.com/craft-and-code/FlacCompagnon).

### Inferences
- **Interpolation periodicity is a fit for naive upsamplers only.** Mahdian & Saic and the second-derivative methods target cheap linear or polynomial upsamplers, e.g. in consumer software or player "upscaling" features. They could be a cheap extra test for FC. They are unlikely to catch professional windowed-sinc or polyphase SRC, which leaves no strong periodic correlation in the passband but does leave an anti-alias filter: a transition band and stopband floor near the source Nyquist.
- **Concrete upgrades to FC's upsampling heuristic** (engineering hypotheses to validate):
  1. Report the **source-rate family** from where the dead zone starts: about 22.05 kHz points to a 44.1 kHz family, about 24 kHz to a 48 kHz family. Industry practice in tool guides already does this (above).
  2. Characterise the **transition-band shape**: slope, ripple and stopband floor. That could fingerprint resampler families, and could also tell an upsampled lossless source from an upsampled *lossy* source (lossy low-pass near 16–20 kHz combined with a resampler roll-off).
  3. Run the existing lattice test **after resampling back** to the suspected original rate. A 44.1 kHz AAC → 96 kHz FLAC chain currently escapes FC, because the lattice runs only at 32/44.1/48 kHz. Exact recovery of the original sample grid is not guaranteed, so this needs validation.
- **Bit depth.** No published audio-specific detector was found that FC's exact-bit and hidden-grid tests could be benchmarked against. A descriptive measurement of dither and noise-shaping spectral tilt (e.g. a noise floor rising towards HF, typical of noise-shaped 16-bit mastering) could support, never replace, the grid test. FC's own doc correctly warns that noise-floor level alone cannot prove source bit depth.

### Gaps
- Not searched (budget exhausted): Japanese research on pseudo-high-resolution audio (AES, IEICE and ASJ venues), dither and noise-shaping identification, bit-depth-expansion detection in audio, and resampler fingerprinting (identifying SoX, SSRC or DAW resamplers from transition bands).
- Lossless Audio Checker's upsampling and upscaling method details and results (AES 2015) were not retrieved.
- No public dataset of verified-native vs verified-upsampled hi-res music was found.

## Q6. Which public datasets could validate such detectors (with licence notes), and what evaluation methodology do papers use?

### Takeaway
Published detectors are evaluated on private or ad hoc corpora: 1,576 iTunes-AAC pairs, 486,743 MP3 clips, FMA plus genre sets, 16-codec speech and music sets. They usually involve one or a few encoders and report accuracy rather than ROC curves or false-positive rates on difficult genuine material. Koops et al. show that in-distribution accuracy misleads without held-out codec settings. No public, licence-clear benchmark for "fake lossless" detection was found. FC will need its own validation corpus: licence-clear lossless sources, controlled transcodes, and a published protocol.

### Cited Findings
- **Derrien 2019:** 1,576 files, originals plus iTunes AAC transcodes. Results reported as false-positive and false-negative ratios: null FP, very low FN ([AES](https://aes.org/publications/elibrary-page/?id=19892); [HAL](https://hal.science/hal-02055742)).
- **Seichter 2016:** accuracy reported per analysis length (116.10 ms vs 2 s) for 8 AAC bitrate classes ([PDF](https://www.tu-ilmenau.de/fileadmin/Bereiche/IA/neurob/Publikationen/conferences_int/2016/Seichter-ICASSP-2016.pdf)).
- **Hennequin 2017:** a "large database", presumably Deezer's catalogue (details not public in the sources found). Robustness to codec type and resampling tested ([Deezer newsroom](https://newsroom-deezer.com/2017/04/codec-independent-lossy-audio-compression-detection/)).
- **Koops 2024:** evaluation explicitly includes codec parameters not seen in training. That is how the generalisation failure was exposed ([arXiv HTML](https://arxiv.org/html/2407.21545v1)).
- **Hicsonmez 2013:** speech *and* music datasets so that content would not bias results; 16 codecs ([HBKU record](https://elmi.hbku.edu.qa/en/publications/audio-codec-identification-from-coded-and-transcoded-audios/)).
- **Xiang 2022:** 486,743 MP3 clips ([arXiv](https://arxiv.org/pdf/2203.16499)).
- **Wolff 2021:** Free Music Archive plus genre-specific datasets, with simulated artefacts ([ISMIR anthology](https://ir.webis.de/anthology/2021.ismir_conference-2021.95)).
- **Double-AAC work:** accuracy reported separately for low→high and same-bitrate scenarios, 99.91% vs 97.98% ([DOAJ](https://doaj.org/article/51d909cd48ae44bda961d79b17823849)). Jin 2016 used FAAC/FAAD2 only ([Bohrium](https://www.bohrium.com/paper-details/an-efficient-algorithm-for-double-compressed-aac-audio-detection/814635665575641088-2728)).
- **Fake-stereo corpus** (arXiv 2104.09832, 2021) exists for that sub-task ([arXiv PDF](https://arxiv.org/pdf/2104.09832)).
- **FC's current validation:** a synthetic regression corpus plus supplied real cases. Thresholds are described as "project thresholds, calibrated engineering choices rather than a published classification standard". The upscaling doc says its results "validate the supplied cases and synthetic corpus, not a universal error rate" ([FlacCompagnon repo, docs/upsampling.md and docs/upscaling.md](https://github.com/craft-and-code/FlacCompagnon)).

### Inferences
- **Proposed FC validation protocol** (synthesised from the practices above; not a published standard):
  1. **Genuine set, stratified by risk:** classical and acoustic; dark or low-pass-mastered pop; archival and analogue-tape transfers; tonal solo instruments (harpsichord, glockenspiel, pitch pipe, sine-like synth pads), FC's known false-positive class; near-silent material; HF-rich electronic; native 24-bit/88.2–192 kHz; native DSD.
  2. **Transcode set, as a full grid:** encoders (several MP3 and AAC encoders and versions, plus Vorbis, Opus, WMA, HE-AAC when supported) × bitrates (including 256/320 kbps, the "same-bitrate-hard" analogue) × CBR/VBR × joint/independent stereo.
  3. **Nuisance transformations after decoding:** gain, dither, normalisation, limiting and clipping, resampling to 88.2/96 kHz, bit-depth changes. These test robustness and the "lattice erased" failure mode FC already documents.
  4. **Hold-out encoders and settings** that are never used for threshold tuning (Koops' lesson).
  5. **Report per detector:** ROC/AUC; FPR on the genuine set at the shipped threshold with a confidence bound; TPR per encoder × bitrate; analysis-length dependence (Seichter shows accuracy depends on excerpt length).
- **Statistics note.** Zero observed false positives in N genuine files only bounds the true FPR below about 3/N at 95% confidence (the "rule of three"). If roughly half of Derrien's 1,576 files were originals (an assumption, not verified), his null FP result would still allow a true FPR of up to about 0.4%. FC should publish such bounds rather than "0% FP".
- **Licence hygiene.** Validation audio does not need to be redistributed if FC publishes only the protocol, file lists and checksums. Any corpus *shipped* in the repo, or used to train distributed ML weights, needs licences that permit it.

### Gaps
- **No licence information was verified in this session.** Candidate corpora known from background knowledge, all needing licence and provenance verification before use:
  - EBU SQAM (CD-quality codec-test material with tonal items);
  - MUSDB18-HQ (uncompressed stems; research licence);
  - MedleyDB;
  - MAESTRO (piano, lossless);
  - Slakh2100 (synthesised, lossless);
  - 2L "test bench" hi-res and DSD samples;
  - Internet Archive Live Music Archive / etree (lossless-only trading policy; band-permitted);
  - Xiph/Opus test vectors.
- Caution for one corpus: FMA (used by Wolff et al.) is, to my knowledge, distributed as MP3, so it can serve only as lossy-sourced material, never as genuine lossless. This needs verification.
- Never researched: the evaluation sets and error rates of Lossless Audio Checker (2015) and of informal tools, and any published FPR on dark or classical masters.

## Q7. Are there patent or licensing concerns for implementing these methods in open-source software?

### Takeaway
This search did not establish any patent that clearly covers FC's existing detectors. It did surface granted US patents titled around identifying the source of streaming audio and deep-learning processing of sound-quality characteristics; only titles were seen and no claims were analysed. Codec-implementation patents and licences matter mainly if FC adds *encoders*, e.g. for re-encode-and-compare calibration, rather than analysis. A freedom-to-operate review was out of scope.

### Cited Findings
- **Patents surfaced by the searches (titles only; claims, assignees and status not reviewed):**
  - "Methods, apparatus, and articles of manufacture to identify sources of network streaming services": [US 11049507](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11049507); [US 11948589](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11948589); [US 12236965](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12236965).
  - "Deep learning based method and system for processing sound quality characteristics": [US 11462237](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11462237).
  - Encoder-side and not about detecting history: "Noise detection for audio encoding by mean and variance energy ratio" ([US 7457747](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7457747); [US 8060362](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8060362)) and "Method for dynamic selection of optimized codec for streaming audio content" ([US 7567897](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7567897)).
- **FC's licence and process context:**
  - MIT app with an MPL-2.0 analysis core (per the brief).
  - AGENTS.md forbids fetching, cloning or reading another project's source as a model and requires implementing from specifications and first principles. It also calls for a pre-release comparison pass to catch anything "copied rather than reimplemented".
  - FC's transcoding doc states that transform band layouts and windows "come from the relevant codec standards" and that "the implementation is written independently from those specifications".
  - Sources: [FlacCompagnon repo, AGENTS.md and docs/transcoding.md](https://github.com/craft-and-code/FlacCompagnon).

### Inferences
- **Copyright vs patents.** Implementing a method from a paper's description complies with FC's clean-room rule and avoids copyright issues in code. It does not by itself clear patents, which protect methods regardless of who writes the code.
- **Patent titles worth checking.** The streaming-source-identification titles suggest claims about inferring codec or compression parameters from audio to identify a source, which sits close to "source-bitrate estimation". A maintainer considering an encoder/bitrate-identification feature should have the claims of those patents read; this is a flag, not a finding.
- **Analysis-only vs bundled encoders.** FC's analysis-only implementations of codec analysis filterbanks are a different situation from shipping encoders or decoders. Bundling an encoder for calibration (Q3) would raise codec-licensing questions: AAC/HE-AAC patent pools, while Opus and Vorbis are royalty-free by design. All of this is to be verified; none of it was sourced here.
- **ML weights.** Training-data licences, not patents, are the main legal risk of an ML detector: copyrighted catalogue audio and distribution of weights derived from it.

### Gaps
- Current status (expired or active) of MP3, AAC-LC, HE-AAC/SBR and AC-3 patents, and whether patent pools such as Via LA claim analysis-only tools: not researched in this session.
- Whether Fraunhofer (inverse decoder), Deezer (codec-independent detection) or UMG (robust identification) filed patents on their detection methods: not checked.
- Copyright status of tables reproduced from ISO/IEC codec standards inside MPL-2.0 code: not researched.
- The claims and assignees of the surfaced US patents: not read.
