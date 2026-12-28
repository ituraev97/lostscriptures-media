import json
S=[
("A young man fell three floors out of a window. In the middle of a sermon. And the preacher was Paul.",.6),
("Acts twenty. Troas, a seaport in Asia Minor. First day of the week, and Paul leaves in the morning. So he preaches until midnight.",.5),
("The upper room is packed. Luke says there were many lights, burning oil lamps. Barclay says the air grew hot and heavy.",.5),
("In the open window sits a young man named Yootikus. In Greek, the name means fortunate.",.6),
("Luke writes it plainly. He was fallen into a deep sleep. And as Paul was long preaching, he sunk down with sleep, and fell down from the third loft.",.5),
("And was taken up dead.",.7),
("Dead. Barnes says the obvious meaning is that the fall killed him. And Luke was a physician. Verse five says we. Luke was in that room.",.5),
("Paul runs down. He falls on him and wraps him in his arms. Just as Elijah did in First Kings seventeen, and Elisha in Second Kings four.",.5),
("Then Paul says, Trouble not yourselves, for his life is in him.",.7),
("Then he goes back upstairs, breaks bread, and talks until break of day.",.5),
("Some scholars say he was only stunned. Luke's word is nekros. A corpse.",.5),
("How old was he? Luke says Neeaneeus, a young man. Some commentators say a lad of eight to fourteen. Verse twelve calls him a pais. A boy.",.5),
("They brought the young man alive, and were not a little comforted. Chrysostom said that night was never forgotten.",.6),
("A long sermon. A sleeping boy. And a room full of lamps became the place where death was undone. Would you have stayed awake?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
