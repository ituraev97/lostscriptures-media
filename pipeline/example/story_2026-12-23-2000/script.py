import json
S=[
("Mary Magdalene was never called a prostitute. Not once, in the entire Bible.",.5),
("So where did the story come from? Start with the text. Luke eight, verses one to three.",.4),
("Jesus travels from town to town, and women travel with him. Mary, called Magdalene, out of whom went seven devils.",.4),
("That is all Luke says. Seven devils. Not one word about sex, or scandal, or her past.",.5),
("The confusion starts a chapter earlier. Luke seven. At a Pharisee's table, a woman in the city, which was a sinner, washes his feet with her tears.",.4),
("Luke never names her. And he never says what her sin was.",.5),
("Then John twenty. Before dawn, Mary Magdalene stands weeping at the empty tomb. The risen Jesus speaks her name.",.4),
("She is the first witness of the resurrection. Go to my brethren, he tells her. And she goes. I have seen the Lord.",.4),
("Mark puts her at the cross, and at the tomb with spices. Mark fifteen forty. Sixteen one.",.5),
("So how did she become a prostitute? Around the year five ninety one, Pope Gregory the First preaches a homily, number thirty three.",.4),
("He says Mary of the seven devils, the sinner of Luke seven, and Mary of Bethany are one woman. Three women, merged into one.",.4),
("He reads the seven devils as every vice. Later preachers called her the penitent, and artists painted her that way.",.5),
("In nineteen sixty nine, the Roman calendar dropped the title of penitent from Mary Magdalene.",.4),
("In twenty sixteen, the Vatican raised her day, July twenty second, to a feast, the rank of the apostles.",.4),
("It named her apostle to the apostles, a title that goes back to Hippolytus in the third century.",.5),
("The gospels never say she was a prostitute. They say she followed, she stayed at the cross, and she was first at the tomb.",.5),
("She was a witness. A sermon made her something else.",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
