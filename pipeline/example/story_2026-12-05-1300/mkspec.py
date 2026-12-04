import json
L=[
("A widow veiled her face, sat by the road, and trapped her own father-in-law. And the Bible says she was in the right.","hype"),
("Genesis thirty-eight. Judah's eldest son Er marries a woman named Tamar. Er is wicked in the Lord's sight, and he dies.","normal"),
("Custom said the next brother must give the widow a child. Onan refuses, and he dies too.","normal"),
("Judah tells Tamar to wait in her father's house until Shelah, his youngest, is grown. He never sends for her. He fears Shelah will die as well.","normal"),
("Years later, Judah goes up to Timnath for the sheep shearing. Tamar takes off her widow's clothes, veils her face, and sits by the road.","normal"),
("Judah takes her for a prostitute. She asks for a pledge: his seal, his cord, and his staff.","normal"),
("She goes home. When his friend brings the payment, the woman is gone.","normal"),
("Three months later, Judah hears it. Your daughter-in-law is with child by harlotry. And Judah says: Bring her out, and let her be burnt.","hype"),
("As they drag her out, she sends him a message. By the man who owns these am I with child. Whose are these? The seal, the cord, and the staff.","hype"),
("Judah knows them at once. And he says what no patriarch is expected to say: She hath been more righteous than I.","hype"),
("Because that I gave her not to Shelah my son. Assyrian law of that age said a widow must be given to a son, or freed to remarry. Judah did neither.","normal"),
("She bears twins, Perez and Zerah.","normal"),
("Perez's line leads to King David. Ruth four blesses a bride: like the house of Perez, whom Tamar bore to Judah. Matthew names Tamar in the genealogy of Jesus.","normal"),
("And Judah changed. Years later in Egypt, he offers himself as a slave, in place of his brother Benjamin.","calm"),
("Follow for more stories from the Bible that most people never hear.","calm"),
]
n=len(L)
json.dump({"vo":{"lines":[l for l,_ in L],"names":[f"l_{i:02d}.wav" for i in range(n)],"tones":[t for _,t in L],"tempo":1.1}},open('tts_spec.json','w'),indent=1)
json.dump([[l,0.3,1.0] for l,_ in L],open('segs.json','w'))
print(n,sum(len(l.split()) for l,_ in L))
