import json
S=[
("One spear. Two bodies. And God rewarded the man who threw it.",.35,'hype'),
("Numbers twenty-five. Israel is camped at Shittim, on the edge of Moab, almost at the Promised Land.",.2,'normal'),
("Moabite women invite the men to feasts for their gods. The people bow down to Baal of Peor. God's anger burns, and a plague begins to kill.",.2,'normal'),
("Moses tells the judges to act. And while the people weep at the tent of meeting, a man of Israel walks past, in plain sight, leading a Midianite woman into his tent.",.2,'normal'),
("Her name is Cozbi. He is Zimri, a prince of the tribe of Simeon. Everyone sees.",.25,'hype'),
("Phinehas, grandson of Aaron the priest, sees it too. He rises. He takes a javelin in his hand. And follows them in.",.3,'hype'),
("One thrust. Both are dead. And the plague stops. Twenty-four thousand have already died.",.3,'hype'),
("Then God speaks. Phinehas hath turned my wrath away. Behold, I give unto him my covenant of peace. A priesthood forever.",.25,'normal'),
("Psalm one hundred six says it again: that was counted unto him for righteousness, unto all generations.",.2,'normal'),
("Why? Later, Numbers thirty-one says the women had followed the counsel of Balaam, and drew Israel into sin at Peor. The whole people was dying.",.2,'normal'),
("But the rabbis were uneasy. The Talmud says zealots may strike in such a moment. Yet if Phinehas had asked the court, they would not have told him to do it.",.25,'normal'),
("Modern scholars ask the harder question. Is this a model of faith, or a warning about violence taken into one's own hands?",.2,'normal'),
("And why does God answer with peace? Some commentators say it was a blessing, so the killer would never become hard.",.25,'calm'),
("Phinehas returns. In Joshua twenty-two, he leads the delegation that stops a civil war between the tribes. In Judges twenty, he stands before the ark.",.2,'normal'),
("The man remembered for one spear is later remembered for stopping a war.",.35,'calm'),
("Follow for more stories from the Bible that most people never hear.",.2,'calm'),
]
json.dump([[a,b,1.0] for a,b,c in S],open('segs.json','w'))
json.dump({"vo":{"lines":[a for a,b,c in S],"names":[f"l_{i:02d}.wav" for i in range(len(S))],"tones":[c for a,b,c in S],"tempo":1.08}},open('spec.json','w'))
print(sum(len(a.split()) for a,b,c in S))
