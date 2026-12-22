cd /home/claude/m/proj/public; P=/home/claude/lostscriptures-media/pipeline/visuals/pd.py; F=TheTenCommandments1923NR_201503
for spec in "k1 570" "k2 630" "k4 750" "s1 270" "s2 390" "s3 420"; do set -- $spec; python3 $P film $F $2 6 -o tc_$1.mp4; done
