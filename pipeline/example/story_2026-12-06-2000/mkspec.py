import json
L=[
("A father hands his son a loaf of bread and a skin of water, and sends him into the desert. The father is Abraham. The son is Ishmael.","hype"),
("Genesis sixteen. Sarai has no child after ten years in Canaan, so she gives Abram her Egyptian slave, Hagar.","normal"),
("It was a real custom. Contracts from Noozy and Hammurabi's laws both describe it.","normal"),
("Hagar conceives and looks down on Sarai. Sarai is harsh with her, and Hagar runs.","hype"),
("By a spring in the wilderness, an angel finds her. Call your son Ishmael, he says, because the Lord has heard your suffering.","normal"),
("And Hagar does what no one else in the Bible does. She gives God a name. El Roy. The God who sees me.","hype"),
("Fourteen years later, Sarah has Isaac. At his weaning feast she sees Ishmael mocking.","normal"),
("Cast out this slave woman and her son, Sarah says. He will not share the inheritance with my Isaac.","hype"),
("The text says it was very grievous in Abraham's sight. But God says: listen to Sarah. Ishmael too will become a nation.","normal"),
("So at dawn Abraham takes bread and a skin of water, puts it on Hagar's shoulder, and sends her away. Ishmael is about sixteen.","hype"),
("In the wilderness of Beersheba the water runs out. She leaves the boy under a shrub. Let me not see the death of the child, she says.","normal"),
("Then God hears. Not Hagar. The boy. Ishmael means God hears. The angel calls: God has heard the voice of the lad where he is.","hype"),
("God opens her eyes, and she sees a well of water. The boy drinks.","normal"),
("Abraham sent Hagar away with bread. But the only person in the Bible who ever gives God a name is the woman he sent into the desert.","hype"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.3,1.0] for l,_ in L],open('segs.json','w'))
json.dump([[l,0.3,1.0] for l,_ in L],open('segs_all.json','w'))
json.dump(list(range(n)),open('keep.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
