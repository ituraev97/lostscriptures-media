import json
S=[
("Jesus said, whoever is not with me is against me.",.4),
("Jesus also said, whoever is not against us is for us.",.4),
("Two sentences. Exact opposites. Which one did he mean?",.5),
("Luke eleven, twenty three. Matthew twelve, thirty.",.4),
("Jesus has just driven out a demon. His critics say his power comes from Beelzebub, the prince of demons.",.4),
("He answers with a strong man guarding his palace, until a stronger one binds him.",.4),
("Then he says, He that is not with me is against me. He is speaking to people who call his work satanic.",.5),
("Now Mark nine. The disciples have been arguing about who is greatest.",.4),
("John says, Master, we saw a man casting out devils in thy name, and we forbade him, because he followeth not us.",.4),
("Jesus answers, Forbid him not. Luke nine fifty. He that is not against us is for us.",.5),
("Look at the pronouns. Luke eleven says with me. Mark nine says against us.",.4),
("One is loyalty to Jesus. The other is belonging to a group.",.4),
("Scholar Ian Paul says John confused following Jesus with following the disciples.",.4),
("Scot McKnight sorts it by person. Sworn enemies, and unaffiliated sympathizers.",.5),
("Numbers eleven. Eldad and Medad prophesy in the camp. Joshua says, forbid them.",.4),
("Moses answers, would God that all the Lord's people were prophets.",.5),
("It is no blank check. In Acts nineteen, seven sons of Skeeva use his name without faith, and the spirit overpowers them.",.5),
("Mark adds, a cup of water given in his name will not lose its reward. But whoever makes a little one stumble, better a millstone and the sea.",.5),
("Then Luke nine, fifty one. He sets his face to go to Jerusalem.",.5),
("Romans knew both rules. Cicero, in forty six B.C., says Caesar counted as his own everyone not against him, unlike Pompey's side.",.5),
("Two rules. One against evil. One against fences between disciples.",.5),
("Which rule do we use on other people?",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a.replace('Skeeva','Skeeva'),round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
