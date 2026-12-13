import json
S=[
("Jesus told dozens of parables. Only one gives a character a name. And it is not a king. It is a beggar covered in sores.",.4),
("Luke sixteen. There was a certain rich man, clothed in purple and fine linen, who fared sumptuously every day. Purple was the dye of kings.",.3),
("And at his gate lay a beggar named Lazarus, full of sores, desiring to be fed with the crumbs. Moreover the dogs came and licked his sores.",.35),
("Lazarus is a form of Eleazar, which means: God helps. The rich man gets no name at all. Later tradition called him Dives, but that is only the Latin word for rich.",.4),
("Both men die. Angels carry Lazarus to Abraham's bosom. The rich man is buried, and in Hades he lifts up his eyes, being in torments.",.35),
("He cries out: Father Abraham, send Lazarus, that he may dip the tip of his finger in water, and cool my tongue. Even now, he treats the beggar as a servant.",.4),
("Abraham answers: Son, remember. Between us and you there is a great gulf fixed.",.4),
("So he begs for his five brothers. Send Lazarus to warn them. Abraham says: They have Moses and the prophets. If they hear not Moses and the prophets, neither will they be persuaded, though one rose from the dead.",.4),
("Scholars know older tales with the same twist: an Egyptian story of Setne and Si-Osiris, and a Jewish tale of a tax collector, Bar Ma'jan. Bauckham warned that one parallel has dominated the debate.",.35),
("In John eleven, a man named Lazarus really is raised from the dead. The chief priests plot to kill him too.",.4),
("So why the name? Maybe because in this story, God knows the one man the world never looked at.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,b,1.05] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
