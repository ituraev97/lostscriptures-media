B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cd proj && npx remotion render build Story out/noaudio.mp4 --codec=h264 --crf=22 --muted --browser-executable=$B --concurrency=2
# mux + size cap: ffmpeg -i out/noaudio.mp4 -i mix.wav -map 0:v -map 1:a -c:v libx264 -crf 25 -maxrate 5.5M -bufsize 11M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart video.mp4
