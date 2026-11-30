import json
L=[
("The man who baptized Jesus sat in prison, and sent friends to ask him a question. Are you really the one?","hype"),
("Even John doubted.","hype"),
("Matthew eleven. John is locked in Herod's fortress, Machaerus, above the Dead Sea. Josephus names the place.","normal"),
("This is the man who pointed at Jesus and said, behold the Lamb of God.","normal"),
("Now he is in chains, and he hears about the miracles. He sends two disciples.","normal"),
("Art thou he that should come, or do we look for another?","hype"),
("Why would John ask? He had preached an axe at the root of the trees, and fire. Instead, Jesus was healing the sick, while Herod's dungeon stayed shut.","normal"),
("Jesus does not scold him. He says, go and tell John what you hear and see.","normal"),
("The blind receive sight. The lame walk. The lepers are cleansed. The deaf hear. The dead are raised.","normal"),
("These are words from Isaiah, thirty-five and sixty-one. And a Dead Sea Scroll found near Qumran lists the same signs for the coming Messiah.","normal"),
("John would know every line. But notice what Jesus leaves out. Isaiah also says, open the prison to them that are bound.","hype"),
("So he adds one more sentence. Blessed is he, whosoever shall not be offended in me.","hype"),
("Not a rebuke. A tender warning. The Messiah John was waiting for would not look the way John expected.","normal"),
("Then, as the messengers walk away, Jesus turns to the crowd, and speaks about John.","normal"),
("What went ye out into the wilderness to see? A reed shaken with the wind? A man in soft clothing?","normal"),
("No. A prophet, and more than a prophet. Among those born of women, there is not a greater than John.","hype"),
("The man in the dungeon just doubted, and Jesus calls him the greatest. And he says, this is Elijah, who was to come.","normal"),
("Then he adds, the crowd is hard to please. John came neither eating nor drinking, and they said, he has a demon. The Son of man came eating and drinking, and they said, a drunkard.","normal"),
("Wisdom is justified of her children.","calm"),
("John never left that fortress. Herod had him beheaded.","calm"),
("Doubt did not disqualify him. Jesus called him great, in the same breath.","calm"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
spec={"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}}
json.dump(spec,open('tts_spec.json','w'),indent=1)
print(n,sum(len(l.split()) for l,_ in L))
