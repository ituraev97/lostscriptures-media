import json
S=[
("He prayed for the men who nailed him to a cross. And some of the oldest manuscripts leave that prayer out.",.5),
("So did Jesus really say it?",.6),
("In Luke, at the place called Calvary, they crucified him, with two criminals.",.5),
("Then said Jesus, Father, forgive them; for they know not what they do.",.6),
("And right after that, the soldiers divided his clothes, and cast lots.",.5),
("Now look at the manuscripts. Papyrus seventy five, from around the year two hundred, does not have the prayer. Neither does Codex Vaticanus, from the fourth century.",.5),
("But Codex Alexandrinus has it, and so do most later copies.",.5),
("And the prayer is early. Church writers quote it as far back as the second century, including Irenaeus.",.5),
("Hegesippus, as Eusebius reports, has James, the brother of Jesus, pray almost the same words as he is killed.",.5),
("And in Acts, Stephen prays as he is stoned, Lord, lay not this sin to their charge.",.5),
("So why would some copies omit it? Bruce Metzger noted that the destruction of Jerusalem in A.D. seventy might have made the prayer seem unanswered.",.5),
("Others turn it around. Two scholars, Whitlark and Parsons, suggest it was added later, to make seven sayings from the cross.",.5),
("Modern editions disagree. The Nestle Aland text brackets it. The Tyndale House Greek New Testament prints it as original.",.5),
("And who are they? The Roman soldiers? The crowd? Nathan Eubank found that early Christians often read it as a prayer for the Jewish people. Others hear a prayer for everyone.",.5),
("Did Luke write it, or did the church remember it? Scholars still disagree.",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
