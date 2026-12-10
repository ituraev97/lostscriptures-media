B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cd /tmp/claude-0/-home-claude-lostscriptures-media/3a45bff8-054e-516c-9b16-017dfc67d44c/scratchpad/w/proj; N=$1; C=800
for i in $(seq 0 $(( (N+C-1)/C - 1 ))); do a=$((i*C)); b=$((a+C-1)); [ $b -gt $((N-1)) ] && b=$((N-1))
 npx remotion render build Story out/c$i.mp4 --codec=h264 --crf=18 --muted --frames=$a-$b --browser-executable=$B --concurrency=2 > out/r$i.log 2>&1
done; echo done > out/render.done
