import json
S=[
("Why did Jesus say that even the Son does not know the day or the hour?",.6),
("Mark thirteen. Jesus sits on the Mount of Olives, facing the temple. His disciples ask when it will all be thrown down.",.5),
("He describes wars, earthquakes, and a great tribulation. Then he says, This generation shall not pass, till all these things be done.",.6),
("And then comes the verse. But of that day and that hour knoweth no man, no, not the angels which are in heaven, neither the Son, but the Father.",.8),
("Read that again. Not the angels. Not even the Son.",.6),
("In the fourth century, this verse became a weapon. The followers of Arius said the Son was less than the Father, and pointed right here.",.6),
("Athanasius answered that he said it as a man. The not-knowing belongs to the flesh, not to the Word. And it was for our good, so we would stop asking, and keep watch.",.6),
("Augustine went another way. The Son knows, he wrote, but does not reveal it to us, the way a teacher says he does not know what he is holding back.",.6),
("Others looked to Philippians two. He emptied himself, and took the form of a servant. And Luke says Jesus increased in wisdom and stature.",.6),
("Then there is a twist in the text. In Matthew twenty-four, some early manuscripts leave out the words, neither the Son. Ambrose even claimed the Arians had added them. But in Mark, the words stand firm.",.7),
("And notice what Jesus does next. Take ye heed, watch and pray, for ye know not when the time is.",.7),
("After the resurrection, his friends ask about the kingdom. He says, It is not for you to know the times or the seasons, which the Father hath put in his own power.",.7),
("So was it the limit of a man, or a lesson in trust? Churches have argued for sixteen hundred years.",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
