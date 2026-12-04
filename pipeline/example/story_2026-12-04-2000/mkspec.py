import json
L=[
("Jesus said, if your right eye makes you stumble, pluck it out. Did he really mean it?","hype"),
("Matthew five. In the Sermon on the Mount, Jesus says, whosoever looketh on a woman to lust after her hath committed adultery with her already in his heart.","normal"),
("Then comes the shock. If thy right eye offend thee, pluck it out, and cast it from thee. It is better that one of thy members should perish, than that thy whole body should be cast into hell.","hype"),
("Mark repeats it, with the hand and the foot. Better to enter life maimed, where the worm dieth not.","normal"),
("The word translated hell is Gehenna. It is the valley of Hinnom, just outside Jerusalem.","normal"),
("Jeremiah says Judah built high places there to burn their sons. Chronicles names kings Ahaz and Manasseh. Josiah later defiled the place, so no one could burn a child there again.","normal"),
("You may have heard it was Jerusalem's burning garbage dump. That idea comes from a rabbi named Kimhi, around the year twelve hundred. Scholars note there is no ancient evidence for it.","normal"),
("So what about the eye? He names only the right eye, as if the left were safe. Most commentators read it as deliberate exaggeration.","normal"),
("And the story behind it is old. King David stood on a roof, saw a woman bathing, and sent for her. Second Samuel eleven. It began with a look.","hype"),
("Job said, I made a covenant with mine eyes. Why then should I think upon a maid?","normal"),
("Matthew's Greek can be read, looks in order to desire. Not a passing glance, but a look with purpose.","normal"),
("Early readers argued over the right eye. Augustine saw a cherished friend. Jerome saw a close relative.","normal"),
("The message is not to hurt yourself. It is to cut off what leads you to ruin, at any cost, before it grows.","calm"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.3,1.0] for l,_ in L],open('segs.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
