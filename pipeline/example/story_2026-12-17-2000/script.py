import json
S=[
("Jesus once told a story where a crook gets praised. Not punished. Praised.",.45),
("Luke sixteen. A rich man hears that his manager is wasting his goods. Hand over the books, he says. You will be steward no longer.",.4),
("The manager thinks fast. I cannot dig. To beg, I am ashamed.",.4),
("So he calls in his master's debtors, one by one. How much do you owe? A hundred measures of oil. Sit down quickly, and write fifty.",.4),
("And you? A hundred measures of wheat. Write eighty. Scholars estimate that is about nine hundred gallons of oil, and a thousand bushels of wheat.",.4),
("He is cooking the books. Then comes the line nobody expects. The master commended the unjust steward, because he had done wisely.",.45),
("Commended. Why? One reading, discussed by the scholar Joseph Fitzmyer in nineteen sixty four, starts with the Law. It forbade charging fellow Israelites interest.",.4),
("If the debts hid interest, or the manager's own cut, he only wrote off what he had added. The debtors owe him a favor, and the village sees a generous master.",.4),
("But Jesus is not praising the fraud. He praises the shrewdness. The children of this world are in their generation wiser than the children of light.",.4),
("A man facing a deadline who acts, while he still can. Make to yourselves friends of the mammon of unrighteousness, that when ye fail, they may receive you into everlasting habitations.",.4),
("Mammon is the Aramaic word for money. Use it for people, he says, because money will fail you. Ye cannot serve God and mammon.",.4),
("Luke adds that the Pharisees, who loved money, heard all this and sneered at him.",.4),
("And the very next story he tells is of a rich man, and a beggar named Lazarus lying at his gate.",.4),
("Fitzmyer opens his study by saying few passages in the Gospels are more puzzling. A crook was praised, for using his money while he still could.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
