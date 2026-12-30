# Psychology of Influence

A series of vertical Shorts (1080x1920, 24 fps), animated in code as a 3D paper pop-up book.

| Chapter | Video | Length |
|---|---|---|
| 1. Why Trying to Impress People Backfires | `chapter-1-why-impressing-people-backfires/ch1-why-impressing-people-backfires.mp4` | 0:29 |
| 2. New York, 1936 & The Brain-Scan Trap | `chapter-2-brain-scan-trap/ch2-brain-scan-trap.mp4` | 0:41 |
| 3. Habit 1: Be Genuinely Interested | `chapter-3-be-genuinely-interested/ch3-be-genuinely-interested.mp4` | 0:58 |
| 4. Habit 2: Skip Shallow Compliments | `chapter-4-skip-shallow-compliments/ch4-skip-shallow-compliments.mp4` | 1:05 |
| 5. Habit 3: Make Clear Requests | `chapter-5-make-clear-requests/ch5-make-clear-requests.mp4` | 0:56 |
| 6. The Big Twist: Debunking the Viral 74% Myth | `chapter-6-because-twist/ch6-because-twist.mp4` | 0:56 |
| 7. Habit 4: The Six-Word Phrase | `chapter-7-six-words/ch7-six-words.mp4` | 0:44 |
| 8. Habit 5: Kill Them With Kindness | `chapter-8-kill-them-with-kindness/ch8-kill-them-with-kindness.mp4` | 1:18 |
| 9. The Five-Pillar Influence Map (finale) | `chapter-9-influence-map/ch9-influence-map.mp4` | 0:52 |

## Extra videos

| Video | File | Length |
|---|---|---|
| 10 Everyday Products That Fooled Millions | `extra-10-products-that-fooled-millions/10-products-that-fooled-millions.mp4` | 1:31 |
| 10 Cheap Things That Beat Expensive Luxury Products | `extra-10-cheap-things-that-beat-luxury/10-cheap-things-that-beat-luxury.mp4` | 1:38 |
| 5 Stocks That Could Pay Buffett's Berkshire $3.13 Billion a Year | `extra-buffett-3-13-billion-dividends/buffett-3-13-billion-dividends.mp4` | 1:41 |
| One Drop. Three Bills. | `extra-one-drop-three-bills/one-drop-three-bills.mp4` | 0:53 |
| One Leak. Triple Bill. | `extra-one-leak-triple-bill/one-leak-triple-bill.mp4` | 1:12 |
| The $3 Fix | `extra-the-three-dollar-fix/the-three-dollar-fix.mp4` | 1:19 |
| The January Bill: 8 Hidden Costs of Christmas | `extra-the-january-bill/the-january-bill.mp4` | 1:59 |

Standalone videos in the same style, at 30 fps: use `-framerate 30` when rebuilding them. Each folder also holds `cover.jpg`
(made with `node shoot.js thumb`), `captions.json` (how the lines split into captions) and `build/cuts.json` (shot times for `audio.py`).

Each chapter folder holds:

- the finished video and `captions.srt`
- `lines.json`, `voices/`: script lines and voice recordings
- `fonts/`: fonts, under the SIL Open Font License (see `fonts/OFL.md`)
- `build/`: animation and audio source

## Rebuild a chapter

Needs Node, Playwright with Chromium, Python 3 with numpy and scipy, and ffmpeg.

```sh
cd chapter-2-brain-scan-trap/build
npm install
python3 timeline.py          # line timings, captions.srt
python3 audio.py             # music, effects and voices -> mix.wav
node shoot.js still 5 20     # test frames -> stills/
node shoot.js seq 0 1        # all frames -> frames/ (seq WORKER WORKERS to split the work)
ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000 fin.wav
ffmpeg -framerate 24 -i frames/%05d.jpg -i fin.wav -c:v libx264 -crf 19 -pix_fmt yuv420p \
  -c:a aac -b:a 256k -movflags +faststart ../video.mp4
```

For One Drop. Three Bills., replace the `-af` value with `"volume=6dB,aresample=192000,alimiter=limit=0.82:attack=3:release=60:level=0,aresample=48000"`. One Leak. Triple Bill. uses the same line with `volume=5dB`, The $3 Fix with `volume=6.5dB`, and The January Bill with `volume=6dB`.

To re-record the narration, `voice.py` needs the `kokoro-onnx` package and its model files in a `models/` folder
inside the chapter (`k.onnx`, and the `bm_george` voice as `bm_george.bin`; Chapter 3 also uses `am_fenrir.bin` and `am_puck.bin`, Chapters 4, 7, 8 and 9 also use `am_fenrir.bin`, Chapter 9 uses `bm_fable.bin`, and the extra videos use `am_onyx.bin`, plus `am_puck.bin` for One Drop. Three Bills.). They are too large to keep here. After
changing a line, delete `voices/words.json`; `timeline.py` then needs `faster-whisper` to time the words again.

Scenes and camera are in `main.js`, characters in `chars.js`, paper and pop-up helpers in `lib.js`.
