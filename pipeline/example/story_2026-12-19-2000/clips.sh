P=/home/claude/lostscriptures-media/pipeline/visuals/pd.py
cd /home/claude/w/public
python3 $P film FromTheMangerToTheCross1912 280 5 -o fmA.mp4
python3 $P film FromTheMangerToTheCross1912 630 5 -o fmB.mp4
python3 $P film FromTheMangerToTheCross1912 1470 5 -o fmC.mp4
python3 $P film FromTheMangerToTheCross1912 1960 5 -o fmD.mp4
python3 $P film THEKINGOFKINGS1927SilentFilm 2160 5 -o kkA.mp4
python3 $P film THEKINGOFKINGS1927SilentFilm 2760 5 -o kkB.mp4
python3 $P film THEKINGOFKINGS1927SilentFilm 1200 5 -o kkC.mp4
echo done > /home/claude/w/clips.done
