// SOL Tomorrow: The Sharpest Call Wins
// Writes one short Solana price call for tomorrow (5 Dec 2026) to /output/entry.txt.
// Call based on live SOL ~$66.50 at 4 Dec ~17:00 WIB, after daily closes
// $72.48 -> $72.41 -> $70.46 -> $68.79 and a Dec 3 flush low of $62.35 that was bought.
// Thesis: the relief bounce stalls into the $70-$71 supply shelf (Dec 2-3 highs)
// with no fresh catalyst, and thin Saturday books let price fade back to mid-range.
// Invalidation is a single checkable level: a daily close above $70.90.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "SOL closes tomorrow at $67.20: the bounce off the Dec 3 $62.35 flush low stalls into $70-$71 supply from the Dec 2-3 highs with no fresh catalyst, so the move fades back toward mid-range on thin Saturday books. Wrong on a daily close above $70.90, which would confirm a real breakout.";

const text = CALL.trim();
if (text.length < 1 || text.length > 300) {
  throw new Error(`entry.txt must be 1-300 characters, got ${text.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
