# Source Audit — BitAnime v147.0

- Catalog title entries: 220
- Catalog season rows: 275
- Local `.webp` files: 0
- `builtLocalAssets`: False
- Added exact poster locks: MHM 147103 / 167486 / 169441 / 190054; Apothecary Diaries S3 195516.
- Remote fallback hosts explicitly allow-listed: anirankhq.cc, www.hindustantimes.com, a.storyblok.com, www.manga-news.com.
- Each added season row has `lockedAnilistId` equal to its own AniList ID.
- Curated Watch Order contains verified extras: My Happy Marriage OVA (1 EP) + Special Episodes (3 EP), and The Apothecary Diaries USJ Special (2 EP). Exact-ID verified OVA/SPECIAL entries are merged into live results when AniList omits those edges.
- The Apothecary Diaries Season 3 row has its own poster URL and lock; Season 1/2 art is never used as its fallback. Its official USJ Special (ID 206349, 2 episodes) is separately merged into Watch Order and fetches its own exact-ID AniList cover.
- Old v146 poster IndexedDB, AniList-ID, and watch-order caches are bypassed/cleared once; watch progress and user-uploaded data:image poster remain.
- Static checks passed: manifest JSON, 11 inline JS blocks, all helper JS modules, five lock-ID consistency checks, unique My Happy Marriage season URLs, Android asset parity; ZIP integrity checked after packaging.
- Limitations: no remote poster binary could be downloaded in this environment, so the ZIP uses live HTTPS image URLs; complete 308-item catalog is not present in the supplied source.
