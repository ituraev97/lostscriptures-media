import json
S=[
("She said, It is well. Her son was lying dead upstairs. Why would she say that?",.6),
("Second Kings four. A notable woman of Shunem builds the prophet Elisha a little room on the wall. A bed, a table, a stool, and a candlestick.",.5),
("She has no son, and her husband is old. Elisha promises, About this season, thou shalt embrace a son. She says, Do not lie unto thine handmaid.",.5),
("Years later the boy goes out to the reapers, and cries, My head, my head. He sits on her knees till noon. Then he dies.",.6),
("She lays him on the prophet's bed, shuts the door, and asks for a donkey. Her husband asks why. She says only, It shall be well.",.5),
("She rides for Mount Carmel. Elisha sees her coming. He sends Gehazi. Is it well with the child? And she says, It is well.",.5),
("Then she seizes his feet. Elisha says, Let her alone. Her soul is vexed within her, and the LORD hath hid it from me.",.5),
("Gehazi lays the staff on the boy's face. Neither voice, nor hearing.",.5),
("Elisha shuts the door, and prays. He lies on the child, mouth to mouth, eyes to eyes, hands to hands. The boy sneezes seven times, and opens his eyes.",.5),
("Take up thy son. She lifts him, and walks out.",.6),
("So what did she mean? In Hebrew it is shalom. Peace. Spurgeon heard faith. Coffman heard a guarded answer. She never says, my son is dead.",.5),
("Later, famine. Elisha warns her to leave for seven years. She returns to find her house and fields taken, and appeals to the king.",.5),
("At that very moment, Gehazi is telling the king about the boy raised from the dead. The king restores everything, even seven years of harvest.",.6),
("Denial, or faith? She took the worst day of her life straight to the prophet.",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
