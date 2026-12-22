cd /home/claude/m2/proj/public
for spec in "ca 1318" "cb 1678" "cc 1858" "cd 958" "ce 898" "cf 2638" "cg 1438" "ch 2038"; do set -- $spec; (timeout 280 python3 /home/claude/lostscriptures-media/pipeline/visuals/pd.py film TheTenCommandments1923NR_201503 $2 7 -o tc_$1.mp4 > ../clip_$1.log 2>&1 &) ; done
timeout 280 python3 /home/claude/lostscriptures-media/pipeline/visuals/pd.py film FromTheMangerToTheCross1912 1138 7 -o mc_a.mp4 > ../clip_mc.log 2>&1
