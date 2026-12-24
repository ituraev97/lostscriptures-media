import json
S=[
("On the night Jesus was born, the first people told were not priests, or kings. They were shepherds.",.4),
("Why them?",.6),
("A census, ordered by Caesar Augustus, sends Joseph to Bethlehem, the city of David.",.4),
("Mary gives birth, wraps the baby in swaddling clothes, and lays him in a manger, because there was no room in the inn.",.4),
("That word, inn, is kataluma. Luke uses it again for the guest room of the Last Supper. Some scholars think it was a crowded family home.",.5),
("Out in the fields near Bethlehem, shepherds are keeping watch over their flock by night.",.4),
("An angel of the Lord appears, and the glory of the Lord shines round about them. They were sore afraid.",.4),
("Fear not. Behold, I bring you good tidings of great joy. Unto you is born this day, in the city of David, a Saviour.",.5),
("And the sign? Not a palace. A babe wrapped in swaddling clothes, lying in a manger.",.5),
("Then a multitude of the heavenly host appears. Glory to God in the highest, and on earth peace.",.4),
("The shepherds say, Let us now go even unto Bethlehem. They come with haste, and find the babe.",.4),
("All who heard it wondered. But Mary kept these things, and pondered them in her heart.",.5),
("So why shepherds? A popular answer says they were despised outcasts. Scholar Joachim Jeremias argued that, citing rabbinic texts.",.4),
("But critics say much of that evidence is from the later Talmud. And Moses and David were shepherds too.",.4),
("Bethlehem is David's town. The boy who tended sheep there became Israel's king. Micah five two says a ruler would come from Bethlehem.",.4),
("Alfred Edersheim guessed these were Temple flocks, near Migdal Eder. That is his inference. The Mishnah only uses that tower as a boundary marker.",.5),
("What Luke says is simple. The news came first to working people, at night, in a field. The sign was an ordinary baby in a feed trough.",.5),
("Later, Jesus calls himself the good shepherd.",.5),
("Why do you think the angels chose shepherds?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
