// Preload: semua kata lirik dijadikan identifier global yang aman di-chain/dipanggil.
const magic: any = new Proxy(function () {} as any, {
  get: (_t, prop) =>
    prop === "then" || typeof prop === "symbol" ? undefined : magic,
  apply: () => magic,
  construct: () => magic,
});
const WORDS = [
  "but",
  "I",
  "was",
  "the",
  "waves",
  "is",
  "that",
  "im",
  "we",
  "pass",
  "sun",
  "someday",
  "be",
  "you",
  "wont",
  "cry",
  "cause",
  "grieving",
  "your",
  "said",
  "dont",
  "make",
  "yourself",
  "darling",
  "me",
  "a",
  "story",
  "told",
  "so",
  "little",
  "were",
];
for (const w of WORDS) (globalThis as any)[w] = magic;
process.on("exit", (code) =>
  console.log(code === 0 ? "✓ selesai — 0 galat" : `✗ gagal (kode ${code})`),
);
