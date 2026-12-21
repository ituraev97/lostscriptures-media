import json
S=[
("Five bridesmaids were let in. Five were locked out. And the wise ones refused to share. Why? Matthew twenty-five.",.5),
("Ten virgins took their lamps, and went forth to meet the bridegroom. Five were wise. Five were foolish.",.4),
("The foolish took no oil. The wise took oil in their vessels.",.4),
("Many commentators picture the old custom: at night, the bride's friends go out with torches to meet the groom.",.4),
("But the bridegroom tarried. And they all slumbered and slept. All ten. Wise and foolish.",.4),
("At midnight, a cry. Behold, the bridegroom cometh. Go ye out to meet him.",.4),
("They trim their lamps. The foolish say, Give us of your oil, for our lamps are gone out.",.4),
("The wise say no. Not so, lest there be not enough for us and you. Go ye rather to them that sell, and buy for yourselves.",.4),
("Cold? Ulrich Luz notes a torch burned two hours at most. Split the oil, and all ten could go dark at once.",.4),
("While they went to buy, the bridegroom came. They that were ready went in with him to the marriage. And the door was shut.",.4),
("Afterward came the other virgins. Lord, Lord, open to us. He answered, Verily I say unto you, I know you not.",.4),
("So what is the oil? Chrysostom said mercy and almsgiving, which cannot be gathered at the end. Gregory the Great said good deeds. Luther, faith.",.4),
("The five are called foolish, the word for the foolish builder in Matthew seven. Not wicked. Just not ready.",.4),
("And Lord, Lord echoes Matthew seven. Some scholars hear I know you not as a formula of rejection, not a claim they never met.",.4),
("It sits right after Watch therefore in Matthew twenty-four, and before the talents and the sheep and the goats.",.4),
("Watch therefore, for ye know neither the day nor the hour.",.4),
("A cruel shut door, or a warning? What can never be borrowed?",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
