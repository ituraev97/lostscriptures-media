import json
S=[
("He owed the king a hundred and fifty thousand years of wages. And the king forgave it all. Matthew eighteen.",.5),
("Peter asks, Lord, how oft shall my brother sin against me? Till seven times?",.4),
("Seven was generous. Rabbinic tradition said to forgive three times, and no more.",.4),
("But Jesus answers, I say not unto thee, Until seven times, but, Until seventy times seven.",.4),
("Scholars hear an echo of Genesis four. Lamech the killer boasted of vengeance, seventy and sevenfold. Jesus reverses it.",.4),
("Then he tells a story. A king settles accounts. One servant owed him ten thousand talents.",.4),
("Ten thousand is the largest number in Greek. A talent, about six thousand days of wages.",.4),
("Sixty million days of work. Over a hundred and fifty thousand years.",.5),
("Josephus says all of Herod's kingdom paid about nine hundred talents a year. This debt was eleven years of everything.",.4),
("He could not pay. So the king ordered him sold, with his wife, children, and all he had.",.4),
("The servant fell down. Lord, have patience with me, and I will pay thee all.",.4),
("And the king was moved with compassion. He forgave him the debt. All of it.",.5),
("But that servant went out and found a fellowservant, who owed him an hundred pence.",.4),
("A hundred days of wages. One six-hundred-thousandth of what he had just been forgiven.",.4),
("He took him by the throat, saying, Pay me that thou owest.",.4),
("The man begged with the very same words, Have patience with me. But he cast him into prison.",.4),
("The king called him back. O thou wicked servant! Shouldest not thou have had compassion, even as I had pity on thee?",.4),
("And he was delivered to the tormentors, the jailers who torture, till he should pay all.",.4),
("So shall my heavenly Father do unto you, if ye forgive not from your hearts.",.4),
("So seventy times seven was never about counting. Anyone forgiven that much cannot keep a ledger.",.4),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.1] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
