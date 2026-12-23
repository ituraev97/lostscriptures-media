cd proj/public; P=/home/claude/lostscriptures-media/pipeline/visuals/pd.py
for spec in "ka 1380" "kb 420" "kc 1440" "kd 1320"; do set -- $spec; python3 $P film THEKINGOFKINGS1927SilentFilm $2 6 -o kk_$1.mp4; done
for spec in "a 2700 6" "b 4080 6" "c 2160 5"; do set -- $spec; python3 $P film FromTheMangerToTheCross1912 $2 $3 -o mc_$1.mp4; done
