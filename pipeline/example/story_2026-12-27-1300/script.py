import json
S=[
("A king sat by his winter fire, and fed a scroll of God's word into the flames, one piece at a time. Why?",.5),
("This is Jehoiakim, king of Judah, around six hundred and four B.C.",.5),
("Babylon was rising, and Jeremiah warned that Jerusalem would fall.",.5),
("Jeremiah was shut out of the temple. So he dictated his warnings to his scribe, Baruch, who wrote them on a scroll.",.5),
("On a fast day, Baruch read it aloud in the temple, to the whole crowd.",.5),
("The officials were alarmed. They told Baruch, Go and hide, you and Jeremiah.",.5),
("They took the news to the king. It was winter, and a fire burned in the brazier before him.",.5),
("As the secretary Jehudi read three or four columns, the king cut them off with a scribe's knife, and threw them into the fire. Until the whole scroll was gone.",.5),
("Three officials begged him not to. He refused. And neither the king nor his servants were afraid, or tore their clothes.",.5),
("A generation earlier, King Josiah heard a scroll read, and he tore his clothes.",.5),
("Then the king ordered his own son, Jerahmeel, to arrest Baruch and Jeremiah. But the text says, the Lord hid them. Jeremiah simply dictated it all again.",.5),
("Is there outside evidence? The Babylonian Chronicle says Nebuchadnezzar captured Ashkelon in the month of Kislev, the ninth month. Some scholars link that threat to the fast.",.5),
("Clay seals bear some of these names. Gemariah's came from a Jerusalem dig. Baruch's and the king's son's came from the antiquities market, so scholars still argue about them.",.5),
("Jehoiakim died around five ninety eight, as Babylon closed in. His son reigned three months. The story's point is that burning the scroll did not change what it said.",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
