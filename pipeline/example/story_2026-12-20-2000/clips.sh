cd /home/claude/w/proj/public; P=/home/claude/lostscriptures-media/pipeline/visuals/pd.py; F=FromTheMangerToTheCross1912
# film cuts (start s, dur s): John the Baptist preaching 1304, John + crowd 1350, listening crowd 1382, Jesus at the sea shore 1440
python3 $P film $F 1350 6 -o fA.mp4; python3 $P film $F 1304 6 -o fB.mp4; python3 $P film $F 1382 6 -o fC.mp4; python3 $P film $F 1440 6 -o fD.mp4
# pictures: autocrop.py on pages (Roberts rotated -90 first), then pd.py prep. Tissot lifeofoursaviour01tiss leaves 96,87,90,93,94,98,99; Dore bnf-bpt6k10443187 leaf 262; Roberts holylandsyriaidu1to2robe leaves 192,195,198,201,204
