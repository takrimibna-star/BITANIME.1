#!/usr/bin/env node
/**
 * DEPRECATED: the former v130 baker used first-result fuzzy title matching, did not
 * encode/download local poster assets, and could mark URL-only manifests as baked.
 * Use the strict ID-locked pipeline below instead.
 */
console.error("[BLOCKED] tools/bake-catalog-offline.mjs is intentionally disabled because it could assign the wrong anime/poster and did not package real local images.");
console.error("Run on an internet-connected PC:");
console.error("  npm install --no-save sharp");
console.error("  node tools/build-canon.mjs --backup bitanime-backup.json");
console.error("  node tools/build-posters.mjs --backup bitanime-backup.json --expected=308");
console.error("  node tools/verify-posters.mjs --expected=308");
process.exit(1);
