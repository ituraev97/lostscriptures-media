# The Lost Scriptures (@lostscripturesbooks) — Bible-story reels kit

> - **CHATTERBOX TURBO EVERYWHERE (owner 2026-11-29) — overrides every Kokoro line below and in the tools:** every voice of this channel (long, Shorts, TikTok, quiz, sleep) is Chatterbox Turbo through the TTS relay with this channel's own voice **`lostscriptures`**. Kokoro is retired. Order the voice as soon as the script is final: `python3 tools/tts_client.py request-spec <RUN> spec.json --creds /tmp/drive_creds.json --voice lostscriptures --hint "<names>"` (spec = {"<out_key>": {"lines": [...], "names": ["l_00.wav", ...], "tones": ["calm|normal|hype", ...], "tempo": 1.0}}; Shorts/TikTok tempo ≤ 1.10, sleep/long ≤ 1.0), keep building, then `python3 tools/tts_client.py wait <RUN> <workdir> --creds /tmp/drive_creds.json --timeout 5400` → 48 kHz wav per line in the order of `names`; feed those files into the existing mixing/timing steps instead of the Kokoro synth call. Turbo returns a TikTok/Short in ~5–15 min, a long in ~1–2 h. Drive creds: Projects doc `claude/google-drive-oauth.md` → /tmp/drive_creds.json (never into git). If the relay fails or times out: move the post to the next slot and say so — never fall back to Kokoro.


Everything needed to make English Bible-story TikTok reels in the house style.

- `PLAYBOOK.md` — the full production guide: format rules, TikTok safe zones, research step, exact commands
  (Kokoro TTS voice bm_lewis → atempo → pocketsphinx alignment → word captions → synthesized score/SFX →
  -14 LUFS mix → Remotion SVG scenes → render → cover), Metricool + hosting notes.
- `STORIES_DONE.md` — stories already made; never repeat them.
- `scripts/` — tts_segs.py (Kokoro), align5.py (forced alignment), mkcaps5.py (captions), wall_audio.py (music + SFX),
  example_segs.json (script format: [text, pause, speed]).
- `template/` — Remotion 4.0.539 project of the finished reel "The Writing on the Wall" (Daniel 5): lib.ts (timings,
  safe zones, easing), Art.tsx (SVG illustrations), Wall.tsx (scenes, HUD with channel Logo, captions, Cover still),
  caps.ts (example captions). Fonts go in `template/public/` (Cinzel, Cormorant Garamond, Noto Serif Hebrew via @fontsource).
- `brand/` — channel logo (PNG + SVG source).
- `example/` — the reel's cover, spoken text and caption timings.

Prompt for a new chat: "Read README.md and PLAYBOOK.md from this zip and make the next Bible-story reel for
@lostscripturesbooks exactly by the playbook, using template/ as the quality bar. Pick a story not in STORIES_DONE.md."
