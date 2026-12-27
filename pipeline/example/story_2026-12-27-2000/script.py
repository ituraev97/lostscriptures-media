import json
S=[
("Call no man your father upon the earth. Jesus said that. So why do millions of Christians say Father to a priest?",.5),
("Did he ban the word?",.6),
("Look at the scene. In Matthew twenty three, in Jerusalem, Jesus turns on the scribes and Pharisees.",.5),
("They love the chief seats in the synagogues, and to be called of men, Rabbi, Rabbi.",.5),
("Then he turns to his own followers. Be not ye called Rabbi, for one is your Master, and all ye are brethren.",.5),
("And call no man your father upon the earth, for one is your Father, which is in heaven.",.6),
("Then comes the point. He that is greatest among you shall be your servant.",.5),
("But read it as a flat ban, and there is a problem. Stephen, in Acts seven, says, Men, brethren, and fathers, hearken. He calls Abraham our father.",.5),
("Paul tells the Corinthians, in Christ Jesus I have begotten you through the gospel. And in Romans four, Abraham is the father of us all.",.5),
("Even Jesus says, Honour thy father and thy mother.",.5),
("So what did he mean? Many scholars say the target is status. Titles that lift one person above the rest.",.5),
("Catholic and Orthodox writers add that Jesus used exaggeration, and that Paul was a spiritual father, so a priest is no rival to God.",.5),
("Many Protestants hear a caution against titles that raise clergy above the people, and so they avoid calling a pastor Father.",.5),
("And Abba? Jesus prays it in Mark fourteen. Joachim Jeremias called it a child's word. James Barr said it was just the ordinary word for father.",.5),
("So is it a ban on a word, or a warning about pride? Christians still disagree.",.5),
("Follow for more stories from the Bible that most people never hear.",.2),
]
json.dump([[a,round(b*.6,2),1.0] for a,b in S],open('segs.json','w'))
print(sum(len(a.split()) for a,b in S))
