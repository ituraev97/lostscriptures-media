import json
S=[
("Peter swore he would die for Jesus. Hours later, he swore he had never met him. Three times.",.35,'hype'),
("Luke twenty-two. At the Last Supper, Peter boasts: Lord, I am ready to go with thee, both into prison, and to death.",.2,'normal'),
("Jesus answers: Satan hath desired to have you, that he may sift you as wheat. But I have prayed for thee, that thy faith fail not.",.2,'normal'),
("Hours later, Jesus is arrested. Peter follows at a distance, into the high priest's courtyard. The night is cold. The servants light a charcoal fire.",.2,'normal'),
("A servant girl stares at Peter in the firelight. This man was also with him. Peter says: Woman, I know him not.",.2,'normal'),
("Soon another accuses him. Man, I am not. An hour passes. A third insists: his accent gives him away. He is a Galilean.",.2,'hype'),
("Peter begins to curse, and to swear. I know not the man.",.2,'hype'),
("Immediately, a rooster crows. Some scholars link this to the Roman night watch called the cockcrow. Mark says it crowed twice.",.25,'normal'),
("And then, in Luke alone: the Lord turned, and looked upon Peter.",.3,'hype'),
("Jesus is being led across the courtyard, bound. Peter is close enough to meet his eyes. Not a word. Just a look.",.25,'calm'),
("Peter remembers. He goes out, and weeps bitterly.",.3,'calm'),
("What did that look mean? Scholars differ. Some hear rebuke. Many hear sorrow, and love. He had already prayed for him.",.2,'normal'),
("John adds one detail. Peter denied him beside a charcoal fire. That word appears only twice in the whole New Testament.",.2,'normal'),
("The second time is after the resurrection. Jesus lights a charcoal fire on the shore, and asks Peter three times: Lovest thou me? Three denials. Three questions.",.2,'hype'),
("Feed my sheep. The man who failed became the rock of the church.",.3,'calm'),
("Follow for more stories from the Bible that most people never hear.",.2,'calm'),
]
json.dump([[a,b,1.0] for a,b,c in S],open('segs.json','w'))
json.dump({"vo":{"lines":[a for a,b,c in S],"names":[f"l_{i:02d}.wav" for i in range(len(S))],"tones":[c for a,b,c in S],"tempo":1.08}},open('spec.json','w'))
print(sum(len(a.split()) for a,b,c in S))
