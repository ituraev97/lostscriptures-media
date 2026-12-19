cd /home/claude/w/proj/public
run(){ n=$1; s=$2; [ -f $n.mp4 ] || timeout 300 python3 /home/claude/lostscriptures-media/pipeline/visuals/pd.py film TheTenCommandments1923NR_201503 $s 5 -o $n.mp4; }
(run tcA 2118; run tcB 2236; run tcC 2438; run tcD 2518; run tcE 2678; run tcF 2638) &
(run tcG 2878; run tcH 2918; run tcI 2958; run tcJ 2558; run tcK 2358; run tcL 2038) &
wait; echo done > ../clips2.done
