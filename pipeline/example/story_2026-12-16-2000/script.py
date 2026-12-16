import json
S=[
("Why did Jesus say a Roman officer had greater faith than all of Israel?",.45),
("Capernaum, on the Sea of Galilee. A centurion's servant, dear unto him, lies sick and ready to die. Matthew eight. Luke seven.",.4),
("He was no Jew. There were no Roman legions in Galilee then, so he most likely served Herod Antipas, whose army was built on Roman lines.",.4),
("In Luke, he sends Jewish elders to plead. He is worthy, they say, for he loveth our nation, and he hath built us a synagogue.",.4),
("In Matthew, the centurion comes himself. Many scholars think both writers drew on one earlier source.",.4),
("Jesus says: I will come. The officer stops him. Lord, I am not worthy that thou shouldest come under my roof. Speak the word only, and my servant shall be healed.",.4),
("For I am a man under authority, having soldiers under me. I say to one, Go, and he goeth. A centurion commanded about eighty men. He knew how orders travel.",.4),
("And Jesus marvelled. Verily I say unto you, I have not found so great faith, no, not in Israel.",.4),
("Then the warning. Many shall come from the east and west, and shall sit down with Abraham, Isaac, and Jacob in the kingdom of heaven. But the children of the kingdom shall be cast out.",.4),
("Go thy way, says Jesus. As thou hast believed, so be it done unto thee. The servant was healed in the selfsame hour. From a distance.",.4),
("At Capernaum today, a white limestone synagogue stands. Beneath it, excavators found black basalt walls from the first century. Some link them to the synagogue Luke says a centurion paid for.",.4),
("The greatest faith Jesus found came from the one man nobody expected.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.75,2),1.05] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
