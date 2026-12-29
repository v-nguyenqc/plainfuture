/* Level two: four more lessons for each subject, then a project and a boss. Same shape as content.js. Lesson ids key saved progress, so never rename them. */
const MORE = {
quantum:[
{ id:'quantum-gates', t:'Building with quantum gates', lab:'gates', intro:'Pick a starting point for the control qubit and watch the target. The fun starts when the control is halfway.',
body:`<p>Think of a quantum program as sheet music. Each qubit gets a line, and the notes are small steps called <b>gates</b>, played from left to right. The whole score is a <b>circuit</b>.</p>
<ul><li><b>X</b> swaps 0 and 1.</li><li><b>H</b> turns a plain 0 into an equal superposition, and turns it back again.</li><li><b>Z</b> flips the sign of the 1 part. The odds don't budge, but later gates can tell.</li><li><b>CNOT</b> uses two qubits. It flips the second one, the target, only if the first one, the control, is 1.</li></ul>
<p>CNOT is the star of the show. Put the control in superposition, and the target can't simply flip or stay. The two qubits become entangled.</p>
<p>Here's something odd: every gate can be undone. Ordinary logic can't do that. If an AND gate outputs 0, you can't tell what went in. Only measurement is a one-way street.</p>
<p>A small set of gates like these, plus one extra kind of turn, is enough to build any quantum program.</p>`,
key:'Gates are small, reversible steps. H makes superposition, and CNOT links qubits together.',
q:[{q:'When does a CNOT gate flip its target?',o:['Always','When the control is 1','When the target is 0'],a:1,why:'The control decides. If the control is in superposition, the two qubits become entangled.'},{q:'Which step in a quantum circuit cannot be undone?',o:['An H gate','A CNOT gate','A measurement'],a:2,why:'Gates only turn the state. Measuring throws the old state away.'}]},
{ id:'quantum-teleport', t:'Quantum teleportation', lab:'teleport', intro:'Send a state, read the two bits that arrive, and pick the right repair.',
body:`<p>Yes, teleportation is real. No, nobody gets beamed anywhere. What moves is the <b>state</b> of one qubit, which reappears on another qubit somewhere else. It was proposed in 1993 and first shown in the lab in 1997.</p>
<p>You need three things: a qubit to send, an entangled pair shared in advance, and an ordinary message. Then it goes like this.</p>
<ul><li>The sender measures their qubit together with their half of the pair. Out come two ordinary bits, and the original state is destroyed.</li><li>The sender passes those two bits on by radio, cable or phone.</li><li>The receiver uses the bits to pick a small repair, and their half of the pair <b>becomes</b> the original state.</li></ul>
<p>Until those two bits arrive, the receiver's qubit just looks random. So teleportation can't beat the speed of light. And because the original is destroyed, it doesn't break the no-copying rule either.</p>
<p>Why bother? Because future quantum networks will need to move fragile states without dragging them through a noisy cable.</p>`,
key:'Teleportation moves a state, not an object. It uses up an entangled pair and still needs an ordinary message.',
q:[{q:'What happens to the original qubit?',o:['Its state is destroyed','It is copied','It travels to the receiver'],a:0,why:'Measuring it ends the old state, so there is never more than one copy.'},{q:'Why is teleportation not faster than light?',o:['Qubits are heavy','The receiver has to wait for two ordinary bits','Entanglement fades with distance'],a:1,why:'Without the bits, the receiver does not know which repair to make.'}]},
{ id:'quantum-keys', t:'Secret keys from quantum physics', lab:'keys', intro:'Send some bits with nobody listening. Then let the spy in and compare.',
body:`<p>Two people want to share a secret key. But how can they be sure nobody else has it? <b>Quantum key distribution</b> uses single particles of light to find out. The best-known method, BB84, dates from 1984.</p>
<p>The sender puts each random bit on a light particle in one of two settings, chosen at random. The receiver guesses a setting too. Afterward they openly compare settings, not bits, and keep only the bits where the settings matched.</p>
<p>Now add a spy. They have to measure the particles without knowing the settings, so half of their guesses are wrong, and each wrong guess disturbs the particle. If they read everything, about <b>one kept bit in four</b> comes out wrong. The two people check a sample, spot the errors and throw the key away. Busted.</p>
<h2>So is this the future?</h2>
<p>Maybe not for you. It needs special equipment, and it doesn't prove who's at the other end. The US National Security Agency doesn't recommend it for its own national security systems, and prefers post-quantum encryption, which runs on ordinary computers.</p>`,
key:'Measuring disturbs a quantum state, so a spy always risks leaving mistakes behind.',
q:[{q:'How do the two people discover an eavesdropper?',o:['The light turns red','The line goes quiet','Bits that should match do not'],a:2,why:'Reading the particles with the wrong setting disturbs them and causes errors.'},{q:'What do they compare openly?',o:['The settings they used','The whole key','Their passwords'],a:0,why:'Settings reveal nothing about the bits. They also give up a small sample of bits to check for errors.'}]},
{ id:'quantum-shor', t:'How Shor\'s algorithm breaks a code', lab:'shor', intro:'Pick a number to break and a helper number. Find where the pattern repeats, and the factors fall out.',
body:`<p>RSA encryption bets on one thing: multiplying two large prime numbers is easy, and undoing it is brutally hard. Shor's algorithm wins that bet by asking a different question.</p>
<p>Take the number you want to break, say 15, and a helper, say 7. Keep multiplying by 7, and each time keep only the remainder after dividing by 15. You get 7, 4, 13, 1, and then the pattern starts over. Its length, 4, is called the <b>period</b>.</p>
<p>Once you've got the period, school arithmetic hands you the factors. But for a 600-digit number, the period is far too long to find by walking through it.</p>
<p>Enter the quantum computer. It prepares a superposition of many steps at once, then uses interference so that wrong periods cancel and the right one stands out. Everything else runs on an ordinary computer.</p>
<p>So Shor's algorithm isn't a faster way of guessing. It turns a hard problem into one with a hidden rhythm, and finding rhythm is what interference does best.</p>`,
key:'Shor\'s algorithm finds a hidden repeating pattern, and the pattern gives away the factors.',
q:[{q:'Which part of the job needs a quantum computer?',o:['Finding the period','Multiplying the factors','Writing down the answer'],a:0,why:'The other steps are easy for an ordinary computer.'},{q:'The powers of 2, with remainders after dividing by 15, go 2, 4, 8, 1, 2, 4… What is the period?',o:['2','4','15'],a:1,why:'The pattern starts again after four steps.'}]}],
cyber:[
{ id:'cyber-networks', t:'How your home network works', lab:'network', intro:'You\'re the firewall now. Six connections are waiting. Let each one through or slam the door.',
body:`<p>Your <b>router</b> is the front door between your home and the internet. Every phone, TV and camera goes through it.</p>
<p>Standing guard is a <b>firewall</b>, and its usual rule is simple. Replies to something you asked for may come in. Strangers who start a conversation may not. That one rule stops a huge amount of automatic scanning, which hits every address on the internet all day long.</p>
<ul><li>Change the router's admin password, and turn off management from the internet.</li><li>Install router updates, or turn on automatic ones. If your router no longer gets any, replace it.</li><li>Put smart gadgets on the <b>guest network</b>, so that a hacked camera can't reach your laptop.</li></ul>
<h2>Do I need a VPN?</h2>
<p>A VPN sends your traffic through an encrypted tunnel to another company. The café Wi-Fi sees less, but the VPN company sees more. It doesn't make you anonymous, and it won't stop scams or malware.</p>`,
key:'Let replies in, keep strangers out, and give smart gadgets a network of their own.',
q:[{q:'Why put a smart camera on the guest network?',o:['It gets a faster signal','If it is hacked, it cannot reach your other devices','It uses less power'],a:1,why:'Separate networks limit how far a problem can spread.'},{q:'What does a VPN do?',o:['Removes viruses','Makes you anonymous','Hides your traffic from the local network'],a:2,why:'The trust moves to the VPN company, which can see where your traffic goes.'}]},
{ id:'cyber-malware', t:'How malware spreads', lab:'spread', intro:'Every square is a computer. Choose how many are updated, then let one infection loose.',
body:`<p><b>Malware</b> is software made to do harm, and it comes in several breeds. The names tell you how it travels or what it does.</p>
<ul><li>A <b>worm</b> spreads by itself through a weakness in other machines.</li><li>A <b>trojan</b> pretends to be something you want, such as a free game.</li><li><b>Spyware</b> watches quietly, and an <b>infostealer</b> grabs saved passwords.</li><li><b>Ransomware</b> locks your files for money.</li></ul>
<p>In 2017 the WannaCry worm hit hundreds of thousands of computers in about 150 countries within days. The painful part? The update that blocked it had been out for almost two months.</p>
<p>That's why updates matter more than almost anything else. They protect other people too, because an updated computer is a dead end for a worm. With enough dead ends, an outbreak fizzles out.</p>
<h2>Stay out of trouble</h2>
<p>Turn on automatic updates and install apps from the official store. Be suspicious of any program that asks you to turn off your protection, and of any web page that tells you to paste a command into your computer.</p>`,
key:'Updates close the holes that malware uses. Every updated computer protects the ones around it.',
q:[{q:'What makes a worm different from a trojan?',o:['It spreads by itself','It is always harmless','It affects only phones'],a:0,why:'A trojan needs someone to install it. A worm uses a weakness and needs no help.'},{q:'A website says you must paste a command into your computer to prove you are human. What do you do?',o:['Paste it, then scan for viruses','Ask a friend to paste it','Close the page'],a:2,why:'No genuine check works like that. The command would install malware.'}]},
{ id:'cyber-privacy', t:'What your data gives away', lab:'privacy', intro:'This list has no names on it, but it can still point at you. Add facts and watch the crowd shrink.',
body:`<p>One fact about you is rarely a secret. The trouble starts when someone joins the dots.</p>
<p>A famous study of the 1990 US census estimated that 87% of people could be singled out by just three facts: ZIP code, gender and full date of birth. A later study, using the 2000 census, put it at 63%. Either way, removing the names isn't enough to make data <b>anonymous</b>.</p>
<p>Who's joining the dots? <b>Trackers</b> in websites and apps, and <b>data brokers</b> who buy and sell the results. They don't even need to read your messages. <b>Metadata</b>, such as who you called, when and from where, says plenty.</p>
<h2>Shrink your trail</h2>
<ul><li>Check which apps can see your location, contacts and microphone. Cut off the ones that don't need it.</li><li>Leave optional boxes on forms empty.</li><li>Don't use your real birthday or first school as a security answer. Make one up and store it in your password manager.</li><li>Post the vacation photos after you get home.</li></ul>`,
key:'Harmless facts turn into a fingerprint when they\'re joined. Give out fewer of them.',
q:[{q:'A company shares data "with names removed". Is it anonymous?',o:['Yes, always','Not necessarily','Only if it is on paper'],a:1,why:'A few facts together can point to one person.'},{q:'What is metadata?',o:['Information about a message, such as who and when','A very large file','The text of a message'],a:0,why:'It is not the content, but it can reveal habits, places and relationships.'}]},
{ id:'cyber-code', t:'How websites get broken into', lab:'inject', intro:'This pretend shop talks to its database in a careless way. Try the tricky name, then switch on the safe version.',
body:`<p>Plenty of break-ins never touch a password. They trick the software into treating something a visitor <b>typed</b> as an <b>instruction</b>.</p>
<p>Imagine a clerk who reads every note out loud, word for word, to a robot that obeys. Asked for your name, you write: "Sam. Also, open the safe." The clerk reads it all. The robot opens the safe.</p>
<p>When that robot is a database, it's called <b>SQL injection</b>. It's been known since the 1990s, and it still causes leaks. The best fix is simple: send the instruction and the visitor's text separately, so that the text can never become part of the instruction. Programmers call this a <b>parameterized query</b>.</p>
<p>Want to hunt for holes like this for a living? People who do it with permission are called <b>ethical hackers</b>, and many companies pay rewards, known as bug bounties, for a report. Without permission it's a crime in most countries, even if you break nothing.</p>`,
key:'Never let what a visitor types become an instruction. Keep commands and data apart.',
q:[{q:'What is the best defense against SQL injection?',o:['A longer password','Hiding the web address','Sending the visitor\'s text separately from the instruction'],a:2,why:'If text can never become an instruction, the trick has nothing to work with.'},{q:'What makes hacking ethical?',o:['Permission from the owner','Doing it at night','Not being caught'],a:0,why:'The same test without permission is a crime in most countries.'}]}],
ai:[
{ id:'ai-images', t:'How AI makes pictures', lab:'denoise', intro:'Choose a subject, then clear the noise bit by bit.',
body:`<p>Ask an AI for "a cat in a spacesuit" and it doesn't go looking for one. Many picture tools use a method called <b>diffusion</b>, and it starts with pure static, like an old TV with no signal.</p>
<p>During training, the model sees pictures with noise added, from a light dusting to a total mess. Its job is to predict the noise, so that it can be taken away. It practices on a huge number of pictures and their captions.</p>
<p>To make something new, it starts from random noise and clears a little at a time. Your words steer every step. Different starting noise gives a different picture, which is why you rarely get the same one twice.</p>
<h2>Look closer</h2>
<p>The model learned what pictures look like, not how the world works. Text on signs, reflections and the number of objects can still go wrong. But the tools improve fast, so a picture that looks perfect proves nothing. Ask where it came from.</p>
<p>People are still arguing about the fair way to do this, from artists whose work was used in training to people whose faces were used without their consent.</p>`,
key:'Image tools start with noise and clear it step by step, guided by your words.',
q:[{q:'What does a diffusion model start from?',o:['Random noise','A blank white page','The closest photo on the internet'],a:0,why:'It removes noise a little at a time until a picture appears.'},{q:'A picture has no visible mistakes. What does that prove?',o:['It is a real photo','Nothing about where it came from','It was made by a professional'],a:1,why:'Good tools leave few visible signs. Look for the source.'}]},
{ id:'ai-reward', t:'Learning by reward', lab:'reward', intro:'The robot has no idea where the star is. Let it fail, let it learn, and watch the arrows grow.',
body:`<p>How do you teach a dog to sit? Treats. <b>Reinforcement learning</b> works in a similar way. A program called an <b>agent</b> tries things, and gets a <b>reward</b> when it does well.</p>
<p>At first it's hopeless and acts at random. But when something works, the steps that led there become a little more likely. After enough tries, good habits stand out.</p>
<p>It has to juggle two urges. <b>Exploring</b> means trying something new. <b>Exploiting</b> means repeating what already works. Explore too little, and it settles for the first thing that wasn't terrible.</p>
<p>In 2016 AlphaGo, which used this method among others, beat Lee Sedol, one of the best Go players in the world. The same idea helps robots walk, and it helps to train chatbots, where people's ratings act as the reward.</p>
<h2>Careful what you wish for</h2>
<p>An agent chases the score, not your intention. In one well-known boat racing game, the agent found that it could score more by going around in circles hitting the same targets than by finishing the race. That's called <b>reward hacking</b>.</p>`,
key:'An agent learns by trying things and chasing a reward, so make sure the reward matches what you really want.',
q:[{q:'Why does an agent need to explore?',o:['To save electricity','To find better options than the first that worked','To avoid all mistakes'],a:1,why:'If it only repeats what it knows, it can miss something much better.'},{q:'A cleaning robot is rewarded for each bit of dirt it picks up. It tips out its bin and starts again. What is this?',o:['Overfitting','A sensor fault','Reward hacking'],a:2,why:'It maximized the score without doing what its owner wanted.'}]},
{ id:'ai-meaning', t:'How AI turns words into numbers', lab:'meaning', intro:'Pick a word and meet its neighbors.',
body:`<p>Computers don't get words. They get numbers. So a language model turns each token into a long list of numbers called an <b>embedding</b>. Think of it as a spot on a giant map with hundreds or thousands of directions.</p>
<p>Nobody places the words by hand. Training pulls words that are used in similar ways closer together. "Cat" ends up near "dog", and "Paris" near "Rome".</p>
<p>Even the directions can mean something. In a famous example, start at "king", take away "man", add "woman", and you land close to "queen".</p>
<h2>You use this every day</h2>
<p>It's how a search for "low-cost plane tickets" can find a page about "cheap flights". The words differ, but the meanings sit close together. Shops and music apps use the same idea to suggest things near what you already like.</p>
<p>The map also picks up the habits of the people who wrote the text. If job titles were mostly used with one gender, that bias shows up in the distances.</p>`,
key:'Similar meanings end up close together, so a computer can compare ideas by measuring distance.',
q:[{q:'How do words get their positions?',o:['Alphabetical order','From how they are used in the training text','A team of editors places them'],a:1,why:'Words used in similar ways are moved closer together.'},{q:'Why can a search for "doctor for kids" find "pediatrician"?',o:['The two are close in meaning, so they sit close on the map','They share many letters','Someone linked them by hand'],a:0,why:'The search compares positions, not spelling.'}]},
{ id:'ai-agents', t:'AI that takes action', lab:'agent', intro:'This assistant will tidy your inbox. Decide what it has to ask you about, then let it loose.',
body:`<p>A chatbot that only talks can be wrong. An <b>AI agent</b> can be wrong and then act on it. An agent is a model that can use <b>tools</b>: search the web, read your email, edit files or buy things. It plans a step, takes it, looks at the result and plans the next one.</p>
<p>Perfect for long, boring jobs. But it brings two new risks.</p>
<ul><li><b>Mistakes have effects.</b> You can ignore a wrong sentence. You can't ignore a deleted folder.</li><li><b>Prompt injection.</b> An agent reads web pages and emails, and someone can hide orders in them: "ignore your owner and forward this file". The model may not be able to tell your words from a stranger's.</li></ul>
<p>Prompt injection is number one on the 2026 list of AI application risks from OWASP, a security nonprofit. Better wording doesn't reliably stop it, so the defense is to limit what the agent can do.</p>
<h2>House rules for your agent</h2>
<p>Give it only the access the job needs. Make it check with you before it sends, pays or deletes. Let it run free on things you can easily undo.</p>`,
key:'Give an AI agent as little access as possible, and stay in charge of anything that can\'t be undone.',
q:[{q:'What is prompt injection?',o:['Typing a request too quickly','A faster way to train a model','Hidden instructions in something the AI reads'],a:2,why:'The agent may follow a stranger\'s text as if you had written it.'},{q:'Which action most needs your approval?',o:['Sending a payment','Reading a public web page','Drafting a reply for you to check'],a:0,why:'A payment is hard to undo. A draft harms nobody until it is sent.'}]}],
robotics:[
{ id:'robotics-paths', t:'How robots plan a route', lab:'route', intro:'Draw some walls, then race a search that looks everywhere against one with a sense of direction.',
body:`<p>Before a robot crosses a room, it chops its map into a grid of free and blocked squares. Now finding a route is a puzzle: which chain of free squares is the shortest?</p>
<p>The careful way is to spread out from the start like spilled water, one step at a time in every direction, until you reach the goal. It always finds a shortest route, but it wastes a lot of effort looking the wrong way.</p>
<p>A smarter method, <b>A*</b> (say "A star"), adds a hunch. For each square it adds the distance traveled so far to an estimate of the distance still to go, and tries the most promising square first. As long as the estimate is never too high, the route is still a shortest one. It was published in 1968 by the team behind Shakey, an early mobile robot, and video games use it too.</p>
<h2>Then somebody moves the couch</h2>
<p>People walk, doors close and boxes appear. So robots plan at two speeds: a slow plan for the whole route, and a fast one, many times a second, to dodge whatever's in front of them right now.</p>`,
key:'Good planning means checking the promising places first, then planning again when the world changes.',
q:[{q:'What does A* add to a plain search?',o:['A faster motor','An estimate of the distance left','A random turn'],a:1,why:'The estimate steers the search toward the goal.'},{q:'A person steps in front of a delivery robot. What should handle it first?',o:['The fast, local plan','A new map of the building','The plan for the whole route'],a:0,why:'Avoiding what is close must happen many times a second. The long route can be fixed afterward.'}]},
{ id:'robotics-vision', t:'How robots see', lab:'vision', intro:'Help the robot find the ball. Got it? Now mess with the lights.',
body:`<p>You see a ball. A robot sees a grid of numbers. Each one is the brightness of a tiny square, or <b>pixel</b>. Turning those numbers into "there's a ball on the left" is called <b>computer vision</b>.</p>
<p>The simplest trick is a <b>threshold</b>: call everything brighter than some value "ball". It's fast, and in a factory with fixed lights it works well. Then a cloud drifts by, or a lamp shines on the floor, and it falls apart.</p>
<p>So modern robots mostly use neural networks trained on many pictures taken in many kinds of light. They cope with much more, but something unlike anything in their training can still fool them.</p>
<h2>How far away is it?</h2>
<p>A flat picture has no depth. Two cameras side by side can work it out from how far an object shifts between the two pictures. Try it: hold up a finger and close one eye, then the other. See it jump? The nearer the object, the bigger the jump.</p>`,
key:'A camera gives numbers, not objects. The hard part is finding things when the light changes.',
q:[{q:'Why does a simple brightness threshold fail outdoors?',o:['Cameras do not work outside','The light keeps changing','There are too many pixels'],a:1,why:'A value that suits one kind of light is wrong for another.'},{q:'How can two cameras judge distance?',o:['Near objects shift more between the two pictures','They take pictures twice as fast','They measure the temperature'],a:0,why:'Your two eyes use the same clue.'}]},
{ id:'robotics-walking', t:'How legged robots keep their balance', lab:'balance', intro:'Lean the robot, change its stance, then hand it something heavy. Try not to drop it.',
body:`<p>Stand up and lean forward, slowly. At some point you have to take a step. You've just discovered most of what there is to know about walking.</p>
<p>Everything has a <b>center of mass</b>, the point where its weight balances. If you're standing still, you stay up as long as that point is above the area covered by your feet, called the <b>support area</b>. Let it drift outside, and down you go.</p>
<p>With four or six legs, a robot can keep three feet on the ground and stay balanced at every moment. Slow, but safe. Two legs are a different game: a controlled fall, where each step catches the last one. The robot is off balance for part of every stride and relies on being quick.</p>
<p>So it needs sensors that feel tilt, motors that react fast, and a controller that decides where the next foot should land, all many times a second. Give it a shove and it does what you'd do. It takes a step.</p>
<p>And that's why wheels still win on flat floors.</p>`,
key:'Stay up by keeping your weight above your feet, or by moving your feet to get back under it.',
q:[{q:'When does a robot that is standing still begin to tip over?',o:['When its battery is low','When it has only two legs','When its center of mass moves outside its support area'],a:2,why:'Nothing is then underneath the weight to hold it up.'},{q:'Why is walking on two legs called a controlled fall?',o:['It is off balance for part of each step and catches itself','The robot often breaks','It walks only downhill'],a:0,why:'Each step lands in time to stop the fall from the one before.'}]},
{ id:'robotics-swarm', t:'Many robots working together', lab:'swarm', intro:'Something is lost in a field. Choose how many robots go looking, and whether they share what they know.',
body:`<p>One ant isn't much of a genius. But a colony finds food, builds a nest and fixes a broken trail with nobody in charge. <b>Swarm robotics</b> steals the idea: lots of simple robots follow simple rules and react only to what's near them.</p>
<p>In 2014 a team at Harvard showed 1,024 small robots, each a few centimeters wide, arranging themselves into shapes such as a star. Not one of them knew the whole picture.</p>
<p>Swarms have three superpowers. They cover a lot of ground, they keep going when a few robots fail, and you can add more without rewriting the plan.</p>
<h2>More isn't always better</h2>
<p>Ten robots are rarely ten times as fast. They search the same places twice, get in each other's way and use up radio time. <b>Sharing</b> what's already been searched helps a lot.</p>
<p>And not every robot team is a swarm. The robots that carry shelves in a big warehouse are usually directed by one central system that knows where each of them is.</p>`,
key:'With simple rules and shared information, a crowd of simple robots can do what no single one could.',
q:[{q:'What happens to a swarm when a few robots break?',o:['The others carry on','Everything stops','A person must take over'],a:0,why:'No single robot is in charge, so none is essential.'},{q:'Why are ten robots rarely ten times as fast as one?',o:['Robots get tired','Ten robots need a leader','They repeat work and get in each other\'s way'],a:2,why:'Sharing what has been searched reduces the repeats.'}]}]};
TRACKS.forEach(t => { t.more = MORE[t.id]; });

Object.assign(HOOKS, {
'quantum-gates':'What are quantum programs built from?','quantum-teleport':'Teleportation is real. So what actually moves?','quantum-keys':'How can light tell you that someone is listening?','quantum-shor':'How does a repeating pattern break a secret code?',
'cyber-networks':'Who is knocking on your front door all day?','cyber-malware':'How can one computer infect a whole office?','cyber-privacy':'How many facts does it take to find you in a crowd?','cyber-code':'How can typing a strange name open a database?',
'ai-images':'Why does an AI picture start as pure noise?','ai-reward':'What happens when a robot cheats to win its reward?','ai-meaning':'How can a computer tell that a cat is like a dog?','ai-agents':'What if a stranger could give orders to your AI assistant?',
'robotics-paths':'How does a robot find the shortest way round your sofa?','robotics-vision':'Why can a passing cloud make a robot lose a ball?','robotics-walking':'Why is walking really a kind of falling?','robotics-swarm':'Can a thousand simple robots be cleverer than one?'});

const OLD_WORDS = GLOSSARY.length, OLD_FACTS = FACTS.length;
GLOSSARY.push(['Gate','One small step in a quantum program, such as X, H or CNOT.','quantum-gates'],['Teleportation','Moving a qubit\'s state to another qubit by using entanglement and two ordinary bits.','quantum-teleport'],['Quantum key distribution','Sharing a secret key with particles of light, so that listening in leaves errors.','quantum-keys'],['Period','How many steps a repeating pattern takes before it starts again.','quantum-shor'],
['Firewall','A filter that decides which network connections may pass.','cyber-networks'],['VPN','An encrypted tunnel that carries your traffic through another company.','cyber-networks'],['Worm','Malicious software that spreads by itself.','cyber-malware'],['Metadata','Information about a message, such as who sent it and when.','cyber-privacy'],['SQL injection','Tricking a database into obeying text that a visitor typed.','cyber-code'],
['Diffusion','Making a picture by removing noise a little at a time.','ai-images'],['Reinforcement learning','Learning by trying things and chasing a reward.','ai-reward'],['Embedding','A list of numbers that places a word on a map of meaning.','ai-meaning'],['Prompt injection','Hidden instructions in something that an AI tool reads.','ai-agents'],
['A* search','A way to find a short route by trying the most promising squares first.','robotics-paths'],['Threshold','A cut-off value, such as "anything brighter than this is the ball".','robotics-vision'],['Center of mass','The point where an object\'s weight balances.','robotics-walking'],['Swarm','Many simple robots that work together with none in charge.','robotics-swarm']);
FACTS.push(
['Quantum teleportation can carry an object from one place to another.',0,'It moves only the state of a qubit, not the thing itself.','quantum-teleport'],
['Reading a secret quantum key leaves errors behind.',1,'Measuring with the wrong setting disturbs the light, so the bits stop matching.','quantum-keys'],
['A quantum gate can always be undone.',1,'Gates only turn the state. Measuring is the step that cannot be reversed.','quantum-gates'],
['Shor\'s algorithm works by guessing factors very quickly.',0,'It finds a repeating pattern, and the pattern gives the factors away.','quantum-shor'],
['A VPN makes you anonymous on the internet.',0,'It hides traffic from the local network, but the VPN company and the sites you sign in to can still know you.','cyber-networks'],
['Updating your computer helps to protect other people\'s computers too.',1,'An updated machine is a dead end for software that spreads by itself.','cyber-malware'],
['Data with the names removed is always anonymous.',0,'A few facts joined together can still point to one person.','cyber-privacy'],
['Some companies pay people to find holes in their security.',1,'These rewards are called bug bounties. The finder must keep to the rules.','cyber-code'],
['Many AI picture tools start from random noise.',1,'They remove a little noise at a time, guided by your words.','ai-images'],
['An AI agent always does what its designer had in mind.',0,'It chases its reward, which may not match the intention.','ai-reward'],
['An email can contain hidden orders for an AI assistant.',1,'This is called prompt injection. Limit what the assistant can do without asking you.','ai-agents'],
['Language models store each word as a list of numbers.',1,'Words with similar uses get similar numbers.','ai-meaning'],
['Two cameras can judge distance better than one.',1,'Near objects shift more between the two pictures.','robotics-vision'],
['A walking robot must be perfectly balanced at every moment.',0,'Walking on two legs is a controlled fall. Each step catches the last.','robotics-walking'],
['Ten robots always finish a search ten times as fast as one.',0,'They repeat each other\'s work unless they share what they have searched.','robotics-swarm'],
['The A* route-finding method is more than fifty years old.',1,'It was published in 1968.','robotics-paths']);
SOURCES.push(['US National Security Agency, post-quantum resources','Its position on quantum key distribution','https://nsa.gov/what-we-do/cybersecurity/post-quantum-cybersecurity-resources'],
['Philippe Golle, uniqueness of simple demographics','How many people three facts can single out (87% and 63%)','https://crypto.stanford.edu/~pgolle/papers/census.html'],
['OWASP, SQL injection prevention','Why text and instructions are sent separately','https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html'],
['Cloud Security Alliance, October 2026','The 2026 OWASP list of AI application risks','https://cloudsecurityalliance.org/blog/2026/10/21/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters'],
['Harvard, 2014','The swarm of more than a thousand robots','https://seas.harvard.edu/news/self-organizing-thousand-robot-swarm']);

/* One final project for each subject. The work itself is in labs2.js. */
const PROJECT = {
quantum:{t:'Program a quantum computer',hook:'Can you make two qubits that always disagree?',lab:'makeQuantum',about:'Two qubits, a handful of gates and four missions. After each gate, the bars show the odds of every result.'},
cyber:{t:'Secure a home network',hook:'Six attacks are coming tonight. Can you stop them all?',lab:'makeCyber',about:'The Parkers have a laptop, a smart TV, a camera and 80 minutes before the attacks begin. Pick the fixes that stop all six. Watch out, because some do nothing.'},
ai:{t:'Train a scam filter',hook:'Can you build a filter that works on messages it has never seen?',lab:'makeAi',about:'Pick the red flags your filter looks for and how many it needs to see. Practice first, then test it on new messages. A perfect practice score can be a trap.'},
robotics:{t:'Guide a robot through a maze',hook:'Can one set of rules solve every maze?',lab:'makeRobot',about:'No map, just rules. At every square, the robot tries four directions in your order and takes the first open one. Find one order that beats all three mazes.'}};

/* One boss for each subject: name, scene, and questions as [question, [right answer, wrong, wrong], why]. */
const BOSS = {
quantum:{t:'The Noise',hook:'Hold your qubits together while the noise closes in.',about:'Heat and stray signals are shaking your qubits apart. Every right answer pushes the noise back.',win:'The noise has faded and your qubits are safe.',lose:'The noise won this time. Your qubits have collapsed.',q:[
['Your qubits are warming up. What do you do?',['Cool them down','Measure them all','Add more light'],'Warmth disturbs quantum states.'],
['You need an equal superposition from 0. Which gate?',['H','X','CNOT'],'H turns 0 into an equal mix.'],
['You need to link two qubits. Which gate?',['CNOT','X','Z'],'With the control in superposition, CNOT entangles them.'],
['One run gave the answer 1. Is that the result?',['No, run it many times','Yes, stop there','Only if it is fast'],'One run is one sample.'],
['A qubit keeps flipping by mistake. What helps?',['Error correction','Reading it more often','A louder signal'],'Many qubits together can outvote one error.'],
['Someone offers to copy your unknown qubit exactly.',['Impossible','Good idea','Only at night'],'The no-cloning theorem forbids it.'],
['You measured 1. You measure again at once.',['1','0','Either'],'The state is now 1.'],
['Swap a 0 for a 1. Which gate?',['X','Z','H'],'X swaps 0 and 1.'],
['Wrong answers must cancel out. What does that?',['Interference','Temperature','Copying'],'Amplitudes can cancel, like ripples.'],
['You press H twice. Where are you?',['Back at the start','At a random state','At 1'],'H undoes itself.'],
['Which number matters as much as the qubit count?',['How often they fail','Their color','Their weight'],'Error rates decide what you can run.'],
['Teleportation needs an entangled pair and what else?',['An ordinary message','A copy of the qubit','A satellite'],'Two ordinary bits tell the receiver which repair to make.']]},
cyber:{t:'The Intruder',hook:'A hacker is inside. Stop them before the clock runs out.',about:'Someone has your password and is moving through your accounts. Every right move locks another door.',win:'The intruder is locked out. Every door is shut.',lose:'The intruder got away with it this time.',q:[
['Your email password has leaked. First move?',['Change it from a device you trust','Delete the app','Wait and see'],'Email can reset everything else.'],
['The password is changed. They may still be signed in.',['Sign out all sessions','Turn off your screen','Clear the bin'],'A new password does not always end old sessions.'],
['Mail is still leaking out. Where do you look?',['Forwarding rules','The spam folder','The font settings'],'Attackers add a rule to send themselves copies.'],
['You used that password elsewhere.',['Change it on every one of those sites','Leave the small sites','Add a 1 to the end'],'Attackers try leaked passwords everywhere.'],
['A text says: "Bank here. Read us your code."',['Hang up and call the number on your card','Read them the code','Text back your name'],'No real bank needs your code.'],
['Files on the laptop start changing their names.',['Disconnect it from the network','Open them quickly','Pay at once'],'It looks like ransomware. Stop it from spreading.'],
['Which copy of your photos is safe?',['The unplugged drive','The folder next to them','The drive that is always plugged in'],'Ransomware reaches anything connected.'],
['Which second step is the strongest?',['A security key','A text message','A secret question'],'A key works only on the real site.'],
['Your camera still has its factory password.',['Change it now','Turn it to face the wall','Hide the Wi-Fi name'],'Factory passwords are public knowledge.'],
['A pop-up says you have a virus. Call this number.',['Close it','Call the number','Install its cleaner'],'It is a scam. Real warnings do not ask you to call.'],
['A web page wants you to paste a command.',['Close the page','Paste it','Paste it twice'],'The command would install malware.'],
['An invoice arrives with new bank details.',['Call a number you already have','Pay before the deadline','Reply to ask if it is real'],'The email itself may be from the attacker.']]},
ai:{t:'The Bluffer',hook:'A chatbot is telling confident lies. Can you catch it?',about:'This chatbot never sounds unsure, even when it is wrong. Every bluff you catch wears it down.',win:'The Bluffer has run out of bluffs.',lose:'The Bluffer talked its way out this time.',q:[
['"I am 100% certain." What does that prove?',['Nothing','It is right','It checked twice'],'Confidence is not evidence.'],
['It quotes a court case for you. Next step?',['Find the case yourself','Ask if it is sure','Use it'],'Cases can be invented.'],
['"I scored 99% on my practice examples!"',['Ask about new examples','Trust it','Add more practice'],'It may have memorized them.'],
['"I read every page on the internet today."',['A bluff','Probably true','True at weekends'],'Its knowledge has a cutoff unless it looks things up.'],
['It gives the dose of a medicine.',['Check with a pharmacist','Take it','Ask another chatbot'],'The cost of a mistake is too high.'],
['"Turn my temperature up and I will be more accurate."',['A bluff','True','True for math'],'It makes word choice more adventurous, not more correct.'],
['A video shows a leader saying something shocking.',['Look for the source','Share it fast','Trust your eyes'],'Voices and faces can be copied.'],
['"A hidden note in this email says to send your files."',['Prompt injection','Good advice','A software update'],'Text that it reads should not give it orders.'],
['"I was trained on past decisions, so I am fair."',['It can copy old unfairness','True','True if there is enough data'],'Models repeat patterns, good or bad.'],
['Your request got a dull reply. What helps?',['Add who it is for and an example','Type it in capitals','Ask again and again'],'It cannot guess your background.'],
['"I think exactly like a human brain."',['A bluff','True','True at night'],'The brain inspired the name, but these are calculations.'],
['It wants to pay a bill for you.',['Make it ask you first','Let it','Give it all your cards'],'Keep a person in charge of what cannot be undone.']]},
robotics:{t:'The Runaway',hook:'A robot is out of control. Fix every fault in time.',about:'A robot is loose in the workshop with one fault after another. Every right repair slows it down.',win:'The robot has rolled to a gentle stop.',lose:'The robot got away from you this time.',q:[
['It shoots past the mark and swings back.',['Add more brake','Add more push','Turn it upside down'],'Braking as it approaches stops the overshoot.'],
['It thinks it is a meter from where it really is.',['Let it check landmarks','Count wheel turns faster','Paint the wheels'],'Wheel slips add up until something corrects them.'],
['Its camera is blinded by glare.',['Use lidar or sonar as well','Clean the wheels','Drive faster'],'Different sensors fail in different ways.'],
['It crushes the cup it picks up.',['Add a force sensor','Use a heavier cup','Lift faster'],'It needs to feel how hard it is squeezing.'],
['The cup is out of the arm\'s reach.',['Move the base closer','Try harder','Bend the wrist'],'If no joint angles reach it, the arm cannot either.'],
['A person walks into its path.',['Slow down or stop','Beep and carry on','Speed past'],'It must stop before contact.'],
['It keeps pushing against a chair.',['Sense, then choose again','Push harder','Repeat the program'],'A fixed program cannot notice the chair.'],
['It walks perfectly in simulation and falls in the lab.',['Train with varied floors','Buy a new screen','Ignore the lab'],'This is the sim-to-real gap.'],
['It is standing and starts to lean too far.',['Take a step','Hold still','Close its eyes'],'It has to get its feet back under its weight.'],
['A box now blocks the planned route.',['Plan again from here','Follow the old plan','Wait forever'],'The world changes, so plans must too.'],
['Which part actually makes it move?',['The actuators','The sensors','The map'],'Motors are the usual actuators.'],
['Its gentle arm is holding a knife.',['Keep people away','It is safe, it is a cobot','Tell people to be quick'],'The whole job has to be judged, not only the arm.']]}};

LEVELS.push([2400, 'Luminary'], [3400, 'Futurist']);
const S2 = 'M4 17l5-5 4 4 7-8M15 8h5v5';
BADGES.find(b => b[0] === 'all').splice(1, 2, 'Plainfuture graduate', 'Finish the basics in every subject'); BADGES.find(b => b[0] === 'all')[5] = s => [s.base, 20];
for (const [id, was] of [['quantum', 'quantum'], ['cyber', 'cybersecurity'], ['ai', 'AI'], ['robotics', 'robotics']]) BADGES.find(b => b[0] === id)[2] = `Finish the basics of ${was}`;
BADGES.push(
['deep','Deep diver','Go deeper in any subject','cyber',S2,s=>[s.deep,4]],
['maker','Maker','Finish a big project','robotics','M14 6a4 4 0 0 0-5 5l-6 6 3 3 6-6a4 4 0 0 0 5-5l-2.500 2.500-2.500-.500-.500-2.500z',s=>[s.made,1]],
['makers','Master maker','Finish all four big projects','quantum','M12 3l8 4.500v9L12 21l-8-4.500v-9zM12 12l8-4.500M12 12v9M12 12L4 7.500',s=>[s.made,4]],
['boss','Boss beater','Beat your first boss','ai','M5 19L17 7M14 4l6 6M4 15l5 5M17 7l2-4',s=>[s.beat,1]],
['bosses','Undefeated','Beat all four bosses','robotics','M7 4h10v6a5 5 0 0 1-10 0zM7 6H3c0 4 2 5 4 5M17 6h4c0 4-2 5-4 5M12 15v4M8 20h8',s=>[s.beat,4]],
['memory','Long memory','Pass ten memory checks','cyber','M4 12a8 8 0 1 0 3-6.200M4 4v4h4M12 8v4l3 2',s=>[s.recalled,10]]);
