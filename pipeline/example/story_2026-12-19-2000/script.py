import json
S=[
("He paid men who worked one hour the same as men who worked all day. Is that fair? Matthew twenty.",.5),
("Peter had just asked, we have forsaken all. What shall we have therefore? Jesus said, many that are first shall be last. Then he told a story.",.45),
("A landowner goes out at dawn, about six, to hire workers for his vineyard. He agrees to pay a denarius. A day's wage.",.45),
("He goes out at nine. At noon. At three. Each time he finds men idle in the marketplace. Go into my vineyard, he says.",.45),
("At five, one hour before the end, he finds more. Why stand ye here all the day idle? Because no man hath hired us. Day laborers. No hire, no pay.",.45),
("Evening. Pay them, he tells his steward, beginning from the last unto the first.",.45),
("The men hired at five receive a denarius. A full day's pay for one hour. The men from dawn expect more.",.45),
("But each gets a denarius too. They grumble. These last have wrought but one hour, and thou hast made them equal unto us, which have borne the burden and heat of the day.",.45),
("Friend, I do thee no wrong. Didst not thou agree with me for a denarius? Is thine eye evil, because I am good? Evil eye was an old idiom for envy.",.45),
("So what did Jesus mean? Joachim Jeremias heard an answer to critics of Jesus eating with tax collectors and sinners. The owner stands for God.",.45),
("Klyne Snodgrass notes the many hirings and the equal pay are the unrealistic parts of the story.",.45),
("Matthew frames it on both sides with the same line. First shall be last, in chapter nineteen. And in verse sixteen, the last shall be first.",.45),
("So why the same pay? Peter asked what shall we have. The story answers with what the owner chooses to give. Scot McKnight reads it as a challenge to a justice system based on merit.",.45),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
