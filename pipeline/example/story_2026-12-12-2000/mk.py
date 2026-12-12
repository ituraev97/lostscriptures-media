import json
S=[
("They handed Jesus a coin to trap him. His answer closed the trap in one sentence.",.35,'hype'),
("Tuesday of the last week. Jesus is teaching in the Temple courts, and the chief priests are looking for a way to seize him.",.2,'normal'),
("So they send a delegation. Disciples of the Pharisees, and the Herodians. Two groups that rarely stood side by side.",.2,'normal'),
("They open with flattery. Master, we know that thou art true. Then the question. Is it lawful to give tribute unto Caesar, or not?",.3,'normal'),
("It was a perfect trap. Rome's poll tax began in the year six, and Judas of Galilee led a revolt against it. Acts says he perished.",.25,'normal'),
("Say yes, and the crowds who loved him would turn on a man who paid the invader. Say no, and the Herodians could carry him to the Roman governor as a rebel.",.3,'hype'),
("But Jesus knows. Why tempt ye me, ye hypocrites? Show me the tribute money.",.3,'hype'),
("He does not reach into his own purse. They have to produce it. And they do. A denarius, about a laborer's pay for one day.",.3,'normal'),
("He holds it up. Whose is this image and superscription?",.35,'calm'),
("The face is the emperor Tiberius. The letters call him son of the divine Augustus. And his accusers were the ones carrying it.",.3,'normal'),
("Caesar's, they answer. Then Jesus says: Render therefore unto Caesar the things which are Caesar's, and unto God the things that are God's.",.35,'hype'),
("When they heard it, they marvelled, and left him, and went their way.",.3,'calm'),
("What did he mean? Scholars still argue. Some hear a command to pay the tax. Some hear a line between two kingdoms.",.25,'normal'),
("Around the year two hundred, the writer Tertullian answered it this way: the image of Caesar is on the coin. The image of God, Genesis one, is on every person.",.3,'normal'),
("He never gave a price list. He only told them to look at the face.",.4,'calm'),
("Follow for more stories from the Bible that most people never hear.",.2,'calm'),
]
json.dump([[a,b,1.05] for a,b,c in S],open('segs.json','w'))
json.dump({"vo":{"lines":[a for a,b,c in S],"names":[f"l_{i:02d}.wav" for i in range(len(S))],"tones":[c for a,b,c in S],"tempo":1.08}},open('spec.json','w'))
print(sum(len(a.split()) for a,b,c in S))
