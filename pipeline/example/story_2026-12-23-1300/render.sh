B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cd /home/claude/m2/proj; N=3231; C=290; P=$1
for i in 0 1 2 3 4 5 6 7 8 9 10 11; do [ $((i%2)) -ne $P ] && continue; a=$((i*C)); b=$((a+C-1)); [ $a -ge $N ] && break; [ $b -gt $((N-1)) ] && b=$((N-1)); [ -f out/s$i.mp4 ] && continue
 npx remotion render build Story out/s$i.mp4 --codec=h264 --crf=18 --muted --frames=$a-$b --browser-executable=$B --concurrency=1 > out/q$i.log 2>&1
done; echo done > out/fin$P
