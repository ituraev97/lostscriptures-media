cd proj/public; P=~/lostscriptures-media/pipeline/visuals/pd.py
python3 $P film THEKINGOFKINGS1927SilentFilm 1140 7 -o kk_ka.mp4; python3 $P film THEKINGOFKINGS1927SilentFilm 1200 6 -o kk_kb.mp4
for spec in "a 1740 6" "b 1800 6" "d 1980 5"; do set -- $spec; python3 $P film FromTheMangerToTheCross1912 $2 $3 -o mc_$1.mp4; done
