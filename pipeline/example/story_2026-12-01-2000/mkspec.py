import json
L=[
("Peter denied Jesus three times. So after the resurrection, Jesus asked him three questions.","hype"),
("John twenty-one. Peter has gone back to fishing on the Sea of Galilee. All night, he catches nothing.","normal"),
("At dawn, a stranger on the shore says, cast the net on the right side. And the net fills, with a hundred and fifty-three large fish.","normal"),
("Peter jumps into the sea and swims to shore. And there on the beach, Jesus has built a fire.","normal"),
("Not just any fire. The Greek word is anthrakia. A fire of charcoal.","hype"),
("It appears only twice in the entire New Testament. The first is in John eighteen, in the high priest's courtyard, where Peter stood warming his hands, and denied Jesus.","normal"),
("The second is here. Same kind of fire. Same man. And Jesus is cooking him breakfast.","hype"),
("After they eat, Jesus asks, Simon, son of Jonas, lovest thou me more than these?","normal"),
("In Greek, Jesus uses agapao, a self-giving love. Peter answers with another word, phileo, a friend's love. Yea, Lord, thou knowest that I love thee.","normal"),
("Jesus says, feed my lambs. He asks again. Peter gives the same answer. Jesus says, tend my sheep.","normal"),
("Then the third time, Jesus asks it Peter's way. Phileo. Do you love me, as a friend?","hype"),
("The text says, Peter was grieved. Lord, thou knowest all things. Thou knowest that I love thee.","normal"),
("Three denials at one fire. Three confessions at another. And each time, Jesus gives him back his work. Feed my sheep.","normal"),
("Then Jesus tells him how his story will end.","hype"),
("When thou wast young, thou girdedst thyself. But when thou shalt be old, thou shalt stretch forth thy hands, and another shall gird thee, and carry thee whither thou wouldest not.","normal"),
("John adds, this he spake, signifying by what death Peter should glorify God. Then Jesus says two words. Follow me.","normal"),
("Early Christian writers read it as crucifixion. Tertullian says Peter's death was like his Lord's. And Eusebius, quoting Origen, says Peter was crucified in Rome, head downwards.","normal"),
("The man who failed beside a charcoal fire, followed Jesus to the end.","calm"),
("Failure was not the end of Peter's story. Jesus asked him to love, and to feed.","calm"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
spec={"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}}
json.dump(spec,open('tts_spec.json','w'),indent=1)
print(n,sum(len(l.split()) for l,_ in L))
