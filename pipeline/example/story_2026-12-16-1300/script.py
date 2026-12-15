import json
S=[
("A king tore his clothes when he heard a book read aloud. That book had been lost inside the Temple.",.45),
("Second Kings twenty-two. Josiah became king at eight years old. His grandfather Manasseh had put altars to other gods inside the house of the Lord.",.4),
("In Josiah's eighteenth year, the Temple is being repaired. The high priest tells the scribe: I have found the book of the law in the house of the Lord.",.4),
("Shaphan reads it to the king. And Josiah rends his clothes. Great is the wrath of the Lord, he says, because our fathers have not hearkened unto the words of this book.",.4),
("So he sends five men to ask the Lord. Not to Jeremiah. Not to Zephaniah, both prophets then. They go to a woman: Huldah the prophetess.",.4),
("Her message begins: Tell the man that sent you to me. Not the king. The man. The verdict: the words of the book are true, and disaster will come upon this place.",.4),
("But for Josiah: because thine heart was tender, I will gather thee unto thy grave in peace.",.4),
("Josiah does not wait. He reads all the words of the book to the people in the Temple. Out go the vessels of Baal. The Asherah pole is burned in the Kidron valley.",.4),
("Then Passover. Surely there was not holden such a passover from the days of the judges.",.4),
("What was the book? In eighteen oh five, the scholar Wilhelm de Wette argued it was Deuteronomy, or its core. And two gates in the Temple Mount wall are still called the Huldah Gates.",.4),
("But what of her promise of peace? In six hundred nine B.C., Josiah rode out against Pharaoh Necho at Megiddo, and died there.",.4),
("The rabbis answered: the peace was that he never saw Jerusalem fall. A woman told a king that book was real.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.75,2),1.05] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
