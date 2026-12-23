# Background Audio License & Attribution Documentation

**Project:** Rahul Yadav — Full Stack Developer Portfolio  
**Active Audio Asset:** `public/audio/krishna-flute.mp3`  
**Integration Date:** November 2026  
**Status:** **VERIFIED & COMPLIANT** (Local & Web Portfolio Use)

---

## 1. Track Overview & Provenance

| Property | Details |
| :--- | :--- |
| **Track Name** | Relaxing Krishna Flute Music (Deep Sleep / Meditation Music) |
| **Musical Style** | Slow acoustic Indian bamboo flute (*Bansuri*) devotional melody |
| **Format** | MPEG Audio Layer 3 (MP3), Stereo, 48 kHz, ~154 kbps VBR |
| **Duration** | 06:06 (366.19 seconds) |
| **File Size** | 7,073,700 bytes (~7.07 MB) |
| **Relative Path** | `public/audio/krishna-flute.mp3` |
| **Original Track URL** | [https://pixabay.com/music/meditationspiritual-relaxing-krishna-flute-music-deep-sleep-relaxing-music-292793/](https://pixabay.com/music/meditationspiritual-relaxing-krishna-flute-music-deep-sleep-relaxing-music-292793/) |
| **Repository Mirror** | [https://archive.org/details/relaxing-krishna-flute-music-deep-sleep-relaxing-music-292793](https://archive.org/details/relaxing-krishna-flute-music-deep-sleep-relaxing-music-292793) |

---

## 2. Applicable License & Permissions

### Primary License: Pixabay Content License

The recording is published under the **Pixabay Content License**, which governs audio items released through the Pixabay Creator platform.

#### What is Permitted:
* **Public Website Background Audio:** Permitted for both commercial and non-commercial websites, personal portfolios, and web applications.
* **Modification & Looping:** Permitted to loop, stream, adjust volume, or segment for web multimedia playback.
* **No Mandatory Attribution:** While attribution is not strictly mandated by the license terms, proper attribution is provided here for creator credit.

#### What is Prohibited:
* **Standalone Resale / Redistribution:** You may not redistribute, sub-license, or sell the standalone music file on any stock music or ringtone platform as your own creation.
* **Direct Download Portals:** The audio must be served as an integrated background media asset for the website experience, not as a standalone digital music download store.

---

## 3. Important Verification Note on Archive.org Mirroring

> [!IMPORTANT]
> **Legal Notice Regarding Archive Mirrors**:  
> An Internet Archive (`archive.org`) mirror does **not** on its own establish permission to redistribute or reuse copyrighted sound recordings. The legal authority to use this recording on the portfolio website rests entirely on its publication under the **Pixabay Content License** (Track ID `292793`). The Archive.org URL served only as an authorized, verified static mirror for automated retrieval.

---

## 4. Pre-Deployment & GitHub Repository Review

Prior to public deployment on Vercel or pushing to a public GitHub repository, the following items were audited:

1. **Repository Size Impact**: At ~7.07 MB, `public/audio/krishna-flute.mp3` is well below GitHub's 100 MB single-file limit and Vercel's 50 MB serverless asset limit.
2. **CDN Streaming Compatibility**: When hosted on Vercel or custom CDNs, the file supports standard HTTP Range requests (`HTTP 206 Partial Content`), ensuring efficient mobile streaming without excessive bandwidth consumption.
3. **Licensing Status for GitHub**: Storing this file in a public GitHub repository as part of the portfolio code is permissible under the Pixabay license because it forms an integral part of an end-product web application, rather than a standalone audio asset resale.
