B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cd /tmp/w2/proj; N=3231; C=325
for i in $@; do a=$((i*C)); b=$((a+C-1)); [ $b -gt $((N-1)) ] && b=$((N-1)); [ -f out/s$i.mp4 ] && continue
 npx remotion render build Story out/s$i.mp4 --codec=h264 --crf=18 --muted --frames=$a-$b --browser-executable=$B --concurrency=1 > out/q$i.log 2>&1
done; echo done > out/fin_$1
