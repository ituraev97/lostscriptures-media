# Story 2026-12-17 13:00 reel: A slave girl saved her enemy (Naaman and the captive girl of Israel, 2 Kings 5). Slot branch media-reel-1300.
Adapted from story_2026-12-16-2000. Voice Kokoro am_michael (speed 1.1, then ffmpeg atempo 1.12), mixed with synthesized score/SFX (audio.py, loudnorm -15). No media committed.
Art: Foster, The Story of the Bible (wood engravings: Naaman washes in Jordan; Elisha makes the axe swim), Schnorr von Carolsfeld Die Bibel in Bildern (1860, leaf 292), Tissot Old Testament (1904, Ben-Hadad), Roberts Holy Land (Samaria, Jericho, Jordan, Tiberias plates), films From the Manger to the Cross (1912) and Intolerance (1916, Babylon set).
Research: en.wikipedia.org/wiki/2_Kings_5, /Tel_Dan_stele, hekint.org 2023/08/24 biblical-leprosy-a-dermatologists-perspective.
Pipeline: script.py -> tts.py -> ffmpeg atempo 1.12 -> align.py -> mkall.py (caps/timing) -> audio.py -> Remotion (Story.tsx) via render.sh -> concat + mux.
