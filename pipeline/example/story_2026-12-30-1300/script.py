import json
S=[
("Jesus once told Peter to find the tax money inside a fish. And Matthew never tells us it happened.",.6),
("Matthew seventeen. Capernaum. The men who collect the temple tax stop Peter and ask, Doth not your master pay tribute?",.5),
("This was the half shekel from Exodus thirty, given for the sanctuary. Every man twenty years old and above paid it.",.5),
("Peter says, Yes. But inside the house, Jesus speaks first. Of whom do kings take tribute? Of their own children, or of strangers?",.6),
("Peter says, Of strangers. And Jesus says, Then are the children free.",.7),
("The king's son owes nothing to the king's house. And yet he pays. Lest we should offend them.",.6),
("Then comes the strange part. Go thou to the sea, and cast an hook, and take up the fish that first cometh up.",.5),
("And when thou hast opened his mouth, thou shalt find a piece of money. That take, and give unto them for me and thee.",.7),
("That piece of money is a stater. Four drachmas. Exactly enough for two. Jesus, and Peter.",.5),
("Now notice what Matthew leaves out. He never says Peter went. He never says a fish was caught. He never shows the coin. The story just stops.",.7),
("Readers have wondered why. Jerome and Bede said Jesus paid to show he was no tax rebel.",.6),
("And that tax had a dark future. After the temple fell in seventy, Josephus writes, Vespasian ordered every Jew to pay two drachmas a year to the Capitol, what they once paid to the temple.",.6),
("The tax Jesus chose to pay in Capernaum would one day be collected for a pagan god.",.7),
("One coin. One fish. One sentence we never see finish. Would you have gone to the lake?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
