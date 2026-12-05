import json
L=[
("In one chapter of Genesis, an entire city is wiped out because of what happened to one girl. And Dinah never says a word.","hype"),
("Genesis thirty-four. Jacob camps outside Shechem. His only daughter, Dinah, goes out to see the daughters of the land.","normal"),
("Shechem, the prince of the city, sees her. And the text says: he took her, lay with her, and humbled her.","hype"),
("Then it turns strange. He falls in love, speaks tenderly to her, and tells his father: get me this girl as my wife.","normal"),
("Hamor offers Jacob a deal: marry our daughters, take ours, and the land is yours.","normal"),
("Her brothers answer with a trap. We cannot give our sister to an uncircumcised man. But if every male among you is circumcised, we will become one people.","normal"),
("The whole city agrees. Every man, from the prince to the poorest, is cut.","normal"),
("On the third day, while they are still in pain, two of Dinah's brothers, Simeon and Levi, take up their swords.","hype"),
("They walk into the city and kill every man, Hamor and Shechem included. Then they take Dinah out of Shechem's house.","hype"),
("The other brothers loot the town. Flocks, wealth, wives, children, all carried off.","normal"),
("Jacob is horrified. You have made me stink among the people of this land, he says. I am few, and they will destroy me.","normal"),
("The brothers get the last word of the chapter: Should he treat our sister like a harlot?","hype"),
("Jacob never forgets it. On his deathbed he says of Simeon and Levi: Cursed be their anger, for it was fierce.","normal"),
("Later writers split. Jubilees and Judith praise the sword. The rabbis argued for centuries: justice, or slaughter?","normal"),
("And Dinah, the girl it was all for? She is the only one in the chapter who never gets a line.","hype"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.3,1.0] for l,_ in L],open('segs.json','w'))
json.dump([[l,0.3,1.0] for l,_ in L],open('segs_all.json','w'))
json.dump(list(range(n)),open('keep.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
