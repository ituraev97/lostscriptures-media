import json
S=[
("Turn the other cheek. For two thousand years, people have heard it as: be a doormat. Some scholars say it meant the opposite.",.4),
("The Sermon on the Mount. Jesus quotes a law everyone knew: an eye for an eye. In Exodus, it capped revenge. Then he goes further.",.3),
("Resist not evil. Whosoever shall smite thee on thy right cheek, turn to him the other also.",.4),
("Picture the blow. Hit a right cheek with your right hand, and it must be a backhand. Scholar Walter Wink argued that was how a master put a servant in his place.",.3),
("Turn the other cheek, and he cannot backhand you again. A blow to the left takes a fist, the way you strike an equal. He must treat you as one.",.4),
("Next. If any man sue thee at the law, and take away thy coat, let him have thy cloak also. Wink read it as protest: stand bare in court, and the shame lands on the taker.",.3),
("Third. Whosoever shall compel thee to go a mile, go with him twain. Compel was a Roman word: soldiers could force locals to carry their packs. Simon of Cyrene was compelled to carry the cross.",.35),
("Wink thought Roman rules capped it at one mile. Go two, and the soldier is in trouble. Other scholars call that too clever. The text never mentions a backhand.",.4),
("Now John eighteen. An officer strikes Jesus in the face. He does not offer the other cheek. He says: If I have spoken evil, bear witness of the evil. But if well, why smitest thou me?",.4),
("He does not hit back. He does not stay silent either. He makes the man who struck him answer for it.",.4),
("So which is it, surrender or defiance? Scholars still argue. But most readings agree he would not repay evil with evil.",.4),
("Turn the other cheek. Maybe it was never about being weak.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,b,1.05] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
