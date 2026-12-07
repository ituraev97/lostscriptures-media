import json
L=[
("Rachel stole her father's gods, hid them in a saddle, and sat on them. Her husband swore the thief must die. He did not know it was her.","hype"),
("Genesis thirty-one. Twenty years Jacob has served his uncle Laban, who changed his wages ten times. Now God says: go home.","normal"),
("While Laban is away shearing sheep, Jacob slips out with his wives, his children, his flocks. And Rachel takes her father's gods.","normal"),
("The Hebrew word is terafim. Small household idols.","normal"),
("Laban rides seven days to catch them. God warns him in a dream: say nothing to Jacob, good or bad.","normal"),
("Still he demands: Why hast thou stolen my gods? Jacob has no idea. With whomsoever thou findest thy gods, let him not live.","hype"),
("Laban searches Jacob's tent. Leah's. The servants'. Then Rachel's.","normal"),
("The idols are in a camel saddle, and she sits on it. Let it not displease my lord that I cannot rise up. The custom of women is upon me.","hype"),
("Later law says anything such a woman sits on is unclean. Laban will not touch it. He finds nothing.","normal"),
("Why did she take them? Scholars disagree. Some pointed to tablets from Nuzi, linking household gods to inheritance. Others doubt it. The sisters said their father devoured their money.","normal"),
("The irony: Laban once tricked Jacob with a veiled bride. Now his daughter tricks him, and his gods cannot even stand up.","hype"),
("Jacob explodes: By day the drought consumed me, and the frost by night. They heap up stones, and part in peace.","normal"),
("But the oath was spoken. In Genesis thirty-five, Jacob buries the foreign gods under an oak. Then, on the road to Bethlehem, Rachel dies in childbirth.","normal"),
("The text never says the curse killed her. But Genesis Rabbah, and Rashi, read it that way.","hype"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
print(n,sum(len(l.split()) for l,_ in L))
