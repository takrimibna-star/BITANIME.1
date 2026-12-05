# BitAnime v147.0 — Poster Lock ও Watch Order Fix

## এইবার যেসব poster source যোগ করা হয়েছে

| Anime / Part | AniList ID | Primary poster source | Lock |
|---|---:|---|---|
| My Happy Marriage — Season 1 | 147103 | AniList exact-ID official cover; Hindustan Times mirror fallback | Exact ID |
| My Happy Marriage — OVA: The Shape of My Happiness | 167486 | OVA-specific visual | Exact ID |
| My Happy Marriage — Season 2 | 169441 | Crunchyroll/Storyblok Season 2 vertical visual | Exact ID |
| My Happy Marriage — Special Episodes | 190054 | Exact AniList-ID image mirror | Exact ID |
| The Apothecary Diaries — Season 3 | 195516 | Exact AniList-ID image mirror | Exact ID |

## Watch Order

**The Apothecary Diaries:** Season 1 → Season 2 → USJ Special (2 episodes) → Season 3. The USJ extra is its own SPECIAL entry (AniList ID 206349), never counted as a TV season.

**My Happy Marriage:** Season 1 → The Shape of My Happiness (OVA) → Season 2 → Special Episodes (3 episodes)। OVA ও Special-কে আলাদা format এবং আলাদা AniList ID দিয়ে রাখা হয়েছে; কোনো Special TV season-এর poster ব্যবহার করবে না। Live AniList chain-এ OVA/Special edge অনুপস্থিত থাকলেও exact ID যাচাই করা এই দুই item live results-এ যোগ হবে। AniList-এ OVA 1 episode এবং Special Episodes 3 episodes হিসেবে তালিকাভুক্ত। The Apothecary Diaries-এর USJ collaboration Special-ও 2 episodes হিসেবে আলাদা রাখা হয়েছে।

## কীভাবে lock কাজ করে

- Manifest-এর প্রতি season row-তে `lockedAnilistId` ও `posterLock: exact-anilist-id` যোগ করা হয়েছে।
- App-এর season ID এবং ওই row-এর lock ID মিলে না গেলে সেই poster দেখানো হবে না।
- একই anime-র Season 1 poster Season 2/3-এ ধার নেওয়া যাবে না।
- প্রথম image source fail করলে ওই একই season-এর দ্বিতীয় URL try করবে। অন্য season-এর URL কখনো fallback হবে না।
- v146 poster IndexedDB ও AniList identity/watch-order cache namespace বদলানো হয়েছে; watched progress ও custom data:image poster রাখা হয়েছে।

## আপনার screenshot-এর উদাহরণ

- My Happy Marriage Season 1-এর empty image-এ exact AniList cover আগে, Hindustan Times mirror fallback হিসেবে। Season 2-এর জন্য আলাদা Season 2 visual। OVA ও Special-এর জন্য তাদের নিজস্ব poster source।
- The Apothecary Diaries Season 3-এর exact ID 195516-এ season-specific poster mirror; Season 1/2 থেকে image copy নয়।

## ব্যবহার

1. `BitAnime_Pro_v147_0_WebIntoApp_GlobalPosterLock.zip` WebIntoApp-এ দিন অথবা GitHub source ZIP থেকে আপডেট করুন।
2. App-এর data clear করবেন না—প্রথম launch-এ শুধু পুরোনো poster cache namespace invalidated হবে।
3. ইন্টারনেট চালু রেখে Details খুলুন; পুরোনো poster cache সরার পরে নতুন URL chain load হবে।
4. প্রথমে My Happy Marriage ও The Apothecary Diaries-এর Season cards এবং Watch Order খুলে দেখুন।

## গুরুত্বপূর্ণ সীমা

আপনার আপলোড করা repository-তে 220টি anime এবং 275টি season row আছে, 308টি নয়। এই patch-এ বর্তমান source-এর poster resolution/locking logic globalভাবে ব্যবহার হচ্ছে, এবং screenshot-এ থাকা নির্দিষ্ট পাঁচটি part-এর remote poster mapping যোগ করা হয়েছে। সব 220/308 poster image-by-image visual approval বা offline-local poster bundle সম্পন্ন হয়েছে—এমন দাবি করা হচ্ছে না। এই runtime build-এ ছবিগুলো online URL থেকে আসবে; internet দরকার।
