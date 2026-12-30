import json
S=[
("A good king. Fifty-two years on the throne. Then one step into the temple, and God struck him with leprosy. Why?",.6),
("Second Chronicles twenty-six. Uzziah is sixteen when he becomes king. He did that which was right in the sight of the Lord.",.5),
("He beats the Philistines. He builds towers, and war engines to shoot arrows and great stones.",.6),
("Then comes the verse. But when he was strong, his heart was lifted up to his destruction.",.8),
("One day he walks into the temple, to burn incense.",.6),
("Eighty priests rush in. It appertaineth not unto thee, Uzziah, to burn incense. Go out of the sanctuary.",.6),
("The king is furious. And while he rages at the priests, the leprosy rises up in his forehead.",.7),
("They thrust him out. Yea, himself hasted also to go out, because the Lord had smitten him.",.7),
("He lives in a separate house until he dies, and is buried in the field beside the kings, for they said, He is a leper.",.6),
("So why so harsh? The law kept incense for the sons of Aaron. Korah's men died holding censers.",.6),
("Chronicles says the root was pride, and the king answered with rage, not repentance. When Hezekiah's heart was lifted up too, he humbled himself, and wrath did not fall.",.6),
("The book of Kings never says why. Josephus adds an earthquake that split the temple, and a ray of sunlight on the king's face.",.7),
("Then Isaiah. In the year that king Uzziah died, I saw also the Lord sitting upon a throne. The house was filled with smoke.",.8),
("Centuries later, someone moved his bones. A tablet found in nineteen thirty-one reads: To this place were brought the bones of Uzziah, king of Judah. Do not open.",.7),
("Was it the incense, or the heart behind it?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
