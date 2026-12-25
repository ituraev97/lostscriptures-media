import json
S=[
("He saw his sons die. Then he never saw anything again.",.5),
("Two prophets told the same king two opposite things. And both came true.",.6),
("This is Zedekiah, the last king of Judah. Nebuchadnezzar of Babylon put him on the throne, and changed his name from Mattanaiah.",.5),
("A Babylonian chronicle says the city fell in five ninety seven B.C., and a king of its own choice was set up. That is Zedekiah.",.5),
("Then he rebelled. Babylon besieged Jerusalem for about a year and a half. Famine grew, and there was no bread.",.5),
("Jeremiah told him, surrender, and the city will live. But Zedekiah feared his own officials. He met Jeremiah in secret.",.5),
("One line stands out. You will see the king of Babylon, eye to eye.",.5),
("But in Babylon, Ezekiel said, I will bring him to Babylon, yet shall he not see it, though he shall die there.",.5),
("See Babylon, and not see Babylon. It sounded like a contradiction.",.6),
("Then the wall was broken. The king slipped out at night, through the gate between two walls, toward the Jordan valley.",.5),
("But Babylon caught him on the plains of Jericho. His army scattered.",.5),
("At Ribla, Nebuchadnezzar passed judgment. Zedekiah's sons were put to death before his eyes. And then his sight was taken.",.6),
("Bound in bronze fetters, he was led to Babylon, and held in prison until the day of his death.",.6),
("He saw the king of Babylon, eye to eye. And he never saw Babylon. As the text tells it, both came true.",.6),
("Skeptical scholars suspect the oracles were polished after the events. Believers see a warning no one could have guessed.",.5),
("Clay seals found in Jerusalem name Jehucal and Gedaliah, officials who wanted Jeremiah silenced. Eye-lat Mazar linked them to those men. Others say the names were common.",.5),
("At Lachish, a letter on a potsherd says, we cannot see Azeeka. Many read it as, Azeeka had fallen.",.5),
("Was this fate, or a king who heard two warnings and trusted neither?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
