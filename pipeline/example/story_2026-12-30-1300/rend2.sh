cd /tmp/w3/proj
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
npx remotion render build Story out/story.mp4 --browser-executable=$B --concurrency=2 --codec=h264 --crf=20 2>&1 | tail -3
npx remotion still build Cover out/cover.png --browser-executable=$B 2>&1 | tail -1
