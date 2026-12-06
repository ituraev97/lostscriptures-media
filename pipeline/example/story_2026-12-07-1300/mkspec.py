import json
L=[
("A mother ties goatskins around her son's arms and neck, so his blind father will think he is his brother. The mother is Rebekah.","hype"),
("Genesis twenty-five. Rebekah is barren for twenty years. Then the twins fight inside her.","normal"),
("She asks God why. And he answers her: two nations are in thy womb. The elder shall serve the younger.","hype"),
("Esau is born red and hairy. Jacob follows, gripping his brother's heel. His name means heel grabber, or supplanter.","normal"),
("Esau is Isaac's favorite. Jacob is Rebekah's. Esau comes home starving, and sells his birthright for red stew.","normal"),
("Decades later, Isaac is old and blind. He tells Esau: bring me venison, and I will bless you before I die.","hype"),
("Rebekah is listening. She tells Jacob: fetch me two kids. I will cook what your father loves.","normal"),
("Jacob fears a curse. Upon me be thy curse, my son, she says. Only obey my voice.","hype"),
("She dresses Jacob in Esau's best clothes, and covers his hands and neck with the skins of the kids.","normal"),
("Isaac hesitates. The voice is Jacob's voice, he says, but the hands are the hands of Esau. He smells the clothes, and blesses him.","hype"),
("Then Esau walks in with his stew. Isaac trembles very exceedingly. He has already blessed another.","hype"),
("Esau cries a great and bitter cry. Bless me, even me also, O my father. Thy brother came with subtilty, Isaac says.","normal"),
("Esau vows to kill Jacob, so Rebekah sends him to her brother Laban. Only a few days, she says.","normal"),
("The text never shows her seeing him again. And the deceiver is deceived. Laban sends Leah in, veiled. His sons show him Joseph's coat, dipped in goat's blood.","hype"),
("The Bible never says if Rebekah was right. It only shows the cost. The son she saved never comes home to her.","hype"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.3,1.0] for l,_ in L],open('segs.json','w'))
json.dump([[l,0.3,1.0] for l,_ in L],open('segs_all.json','w'))
json.dump(list(range(n)),open('keep.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
