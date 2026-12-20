cd /home/claude/w/proj/public; P=/home/claude/lostscriptures-media/pipeline/visuals/pd.py; T=TheTenCommandments1923NR_201503; I=INTOLERANCE_201407
# 6 s silent clips (checked frame by frame, no intertitles): Ten Commandments 1923 at 1056 (lamb), 1120 (crowd), 1300 (desert trek), 1450 (chariots); Intolerance 1916 at 7460 (court), 7380 (Babylon set)
python3 $P film $T 1056 6 -o fLamb.mp4; python3 $P film $T 1120 6 -o fCrowd.mp4; python3 $P film $T 1300 6 -o fTrek.mp4; python3 $P film $T 1450 6 -o fChar.mp4; python3 $P film $I 7460 6 -o fCourt.mp4; python3 $P film $I 7380 6 -o fBab.mp4
# pictures (pd.py get <item> <leaf> --w 2400 -> autocrop.py -> manual trim of captions -> pd.py prep public <name> --sepia X):
# Schnorr diebibelinbilder00schn leaves 230 (anoint), 232 (mantle), 246 (Endor) rotate -90; sepia .65
# Tissot oldtestamentthre0002unse leaves 98 (meet), 102 (prophets), 105 (oxen), 108 (Agag), 114, 288 (Mordecai), 296 (Haman), 300; colour .12, b/w .5
# Doré Bible Gallery dorbiblegaller00doruoft leaves 142 (David spares Saul), 146 (Death of Saul), 186 (Esther confounding Haman); sepia .65
# Roberts holylandsyriaidu3to4robe leaves 71 (Graia), 77 (Serbal) rotate -90 sepia .2; holylandsyriaidu1to2robe Jericho (r_jer, from the 12-20-2000 build)
