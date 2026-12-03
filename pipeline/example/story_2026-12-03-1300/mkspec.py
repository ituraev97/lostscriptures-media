import json
L=[
("Jesus said, I came not to send peace, but a sword. What did he mean?","hype"),
("Matthew ten. Jesus warns his twelve, think not that I am come to send peace on earth. I came not to send peace, but a sword.","normal"),
("Luke puts it plainly. I tell you, Nay; but rather division.","normal"),
("The division is at home. A man against his father, a daughter against her mother. A man's foes shall be they of his own household.","hype"),
("Those words echo the prophet Micah, written some seven centuries earlier.","normal"),
("In that world, a household usually shared one religion. Follow a new teacher, and you could split the family.","normal"),
("Swords do appear in the story. At the last supper, he says, buy a sword. The disciples say, Lord, here are two swords. He answers, it is enough.","hype"),
("Hours later Peter swings one, and Jesus says, put up again thy sword. All they that take the sword shall perish with the sword.","normal"),
("Before Pilate, he says, my kingdom is not of this world. If it were, my servants would fight.","normal"),
("So what is this sword? Ephesians calls the word of God the sword of the Spirit. Hebrews says it is sharper than any two edged sword.","normal"),
("The same Jesus is the Prince of Peace, and angels sang, on earth peace, good will toward men.","normal"),
("Peace and the sword both stand in the text. Peace with God, yet division among people, because his words force a choice.","hype"),
("The sword was not an order to fight. It was a warning of what the choice could cost.","calm"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.3,1.0] for l,_ in L],open('segs.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
