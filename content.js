/* All course content lives here. To add a lesson, copy a block and give it a new id.
   Lesson ids are used to remember progress, so do not rename them.
   body: HTML. lab: a name from labs.js. intro: one line shown above the demo, if the body has no "Try it" part. a: index of the correct answer, from 0. */
const TRACKS = [
{ id:'quantum', name:'Quantum computing', short:'Quantum',
  intro:'Computers that play by the rules of atoms. Spin a qubit, link two together and find out what the hype gets wrong.',
  need:'No physics needed. If you can picture a coin toss, you\'re ready.',
  lessons:[
  { id:'quantum-qubits', t:'Meet the qubit', lab:'qubit', intro:'Start at 0 and hit H. The arrow swings halfway, so 100 runs should land close to 50 and 50. Now hit H again. Surprised?',
    body:`<p>Your phone runs on bits, and every bit is a 0 or a 1. A quantum computer runs on <b>qubits</b>. Read one and you still get a plain 0 or 1. The magic is in what happens before you look.</p>
<p>Picture an arrow. That's the qubit's <b>state</b>. Point it at 0 and you'll read 0 every time. Point it at 1 and you'll read 1 every time. Point it somewhere in between and you've got a <b>superposition</b>, where the angle sets the odds of each answer.</p>
<p>You've probably heard that a qubit is "0 and 1 at the same time". Catchy, but a bit off. The arrow really holds an amount of 0 and an amount of 1, called <b>amplitudes</b>. Square an amplitude and you get the chance of reading that answer.</p>`,
    key:'A qubit is an arrow, not a tiny dial. Its angle sets the odds, but you only ever read 0 or 1.',
    q:[{q:'You read a qubit that is in an equal superposition. What do you see?',o:['A value of 0.5','Either 0 or 1, with equal chance','Both 0 and 1 together'],a:1,why:'A reading always gives 0 or 1. The superposition only sets how likely each one is.'},
       {q:'In the lab, what does pressing H twice from 0 do?',o:['Returns it to 0 every time','Makes it completely random','Turns it into 1'],a:0,why:'H undoes itself. If the first H had simply made the qubit random, a second one could not bring back a certain 0.'}]},
  { id:'quantum-measurement', t:'Look and it changes', lab:'hidden', intro:'Measure as many copies as you like. Each qubit gives up just one clue, so can you crack the hidden angle?',
    body:`<p>Reading a qubit is called <b>measurement</b>, and it's nothing like peeking at a face-down card. If the arrow sits between 0 and 1, measuring forces it to pick one. Look again right away and you'll get the same answer, because the arrow now points there. The old angle? Gone for good.</p>
<p>That one quirk shapes everything about quantum computing.</p>
<ul><li><b>You can't see the whole state.</b> One look at one qubit gives you one bit. That's it.</li><li><b>You have to repeat.</b> Programs usually run hundreds or thousands of times, and the pattern is the answer. Each run is called a <b>shot</b>.</li><li><b>You can't copy an unknown qubit.</b> The no-cloning theorem forbids it. No backups, but it's also what makes some quantum security possible.</li></ul>
<p>And nobody has to be watching. A little heat or a passing vibration can knock the state over too. Engineers call that <b>decoherence</b>, and it's why many quantum computers are kept colder than outer space.</p>`,
    key:'Measuring gives you one plain answer and wipes out the superposition. That\'s why quantum programs run again and again.',
    q:[{q:'A qubit in superposition is measured and gives 1. You measure it again at once. What do you get?',o:['0 or 1 at random','1','Always 0'],a:1,why:'The first measurement left the qubit in state 1, so the second reading agrees.'},
       {q:'Why do quantum programs run many times?',o:['The pattern of answers is what carries the result','The computer needs to warm up','Each run makes the qubits more accurate'],a:0,why:'One run gives one sample. Many runs show which answers are likely.'}]},
  { id:'quantum-entanglement', t:'Entanglement: linked for real', lab:'bell', intro:'Put two ordinary coins up against an entangled pair. Check each row by itself first, then compare them.',
    body:`<p>Two qubits can share a single state, so that neither one has a definite state of its own. That's <b>entanglement</b>. In the simplest case, each qubit looks like a fair coin toss, yet the two results always match. Next door or across the galaxy, it makes no difference.</p>
<p>"So what?" you might say. Put a pair of gloves in two boxes, open one, and you know what's in the other. Fair point. But measure the qubits at different angles and they match more often than any plan made in advance could manage. That's called breaking a <b>Bell inequality</b>. Experiments have confirmed it many times, and the work earned the 2022 Nobel Prize in Physics.</p>
<p>One myth to drop: entanglement does <b>not</b> send messages faster than light. Each person sees only random results. The pattern shows up when they compare notes, and for that they need an ordinary message.</p>`,
    key:'Entangled qubits give random results that are linked. The link is real, but it can\'t carry a message by itself.',
    q:[{q:'Can two people use entanglement alone to send a message instantly?',o:['Yes, if the qubits are close','Yes, over any distance','No, each side sees only random results'],a:2,why:'The link shows up only after the results are compared, which needs a normal signal.'},
       {q:'What shows that entangled qubits are not just like a pair of gloves?',o:['They match when measured the same way','The matches at different angles beat any pre-arranged plan','They are smaller than gloves'],a:1,why:'Same-angle matches could be planned in advance. The results at different angles could not.'}]},
  { id:'quantum-algorithms', t:'Where the speed comes from', lab:'grover', intro:'Here\'s Grover\'s search with eight boxes. Run two rounds, then measure. Feeling greedy? See what a third round does.',
    body:`<p>"A quantum computer tries every answer at once!" You'll hear it everywhere. If that were the whole story, it'd be useless, because measuring would just hand you one of those answers at random.</p>
<p>The real trick is <b>interference</b>. Amplitudes can be positive or negative, so they can add up or cancel out, like ripples on a pond. A good quantum algorithm sets things up so that the paths to wrong answers cancel and the paths to right answers grow. Then you measure, and the odds are on your side.</p>
<p>The catch is that we only know how to do this for certain problems:</p>
<ul><li><b>Simulating nature.</b> Molecules and materials play by quantum rules, so quantum machines are a natural fit.</li><li><b>Shor's algorithm</b> (1994) finds the factors of huge numbers far faster than any known ordinary method.</li><li><b>Grover's algorithm</b> (1996) searches a jumbled list of a million items in about a thousand steps. Handy, but a much smaller win than Shor's.</li></ul>
<p>For email, video, spreadsheets and most everyday software, no quantum advantage is known. Expect quantum machines to work alongside your laptop, not replace it.</p>`,
    key:'Quantum speed comes from making wrong answers cancel out. It only works for some problems.',
    q:[{q:'What lets a quantum algorithm favor the right answer?',o:['Interference between amplitudes','A faster processor clock','Reading all answers at once'],a:0,why:'Wrong paths cancel and right paths add up, so the right answer becomes likely.'},
       {q:'Which job is the best fit for a quantum computer?',o:['Streaming a film','Editing a spreadsheet','Simulating a molecule'],a:2,why:'Molecules follow quantum rules, which are very hard for ordinary computers to simulate.'}]},
  { id:'quantum-today', t:'Quantum computers right now', lab:'repair', intro:'Pit one lonely qubit against a team that votes. Then make the qubits worse and find the point where teamwork stops working.',
    body:`<p>Real qubits come in several flavors: tiny superconducting circuits, single charged atoms held in electric fields, and neutral atoms held in place by laser light. They all have one thing in common. They mess up far more often than an ordinary chip.</p>
<p>The fix is <b>error correction</b>. Many shaky physical qubits team up to act as one more reliable <b>logical qubit</b>. So when a headline brags about a giant qubit count, ask which kind they mean and how often it makes errors.</p>
<h2>Will it break the internet?</h2>
<p>A big, reliable quantum computer could run Shor's algorithm and crack RSA and elliptic-curve encryption, which protect much of the internet. No publicly known machine can do it today. But the size needed keeps shrinking on paper: from tens of millions of physical qubits a few years ago to about one million in a 2025 paper, and some 2026 papers go lower still. The lowest numbers rely on hardware that nobody has built yet.</p>
<p>The good news is that the replacements are ready. The US standards agency NIST published its first three post-quantum standards in August 2024. In October 2026 it finalized a timetable that discourages the older methods after 2030 and disallows them after 2035 under its standards. Why the rush? Because someone can grab encrypted data today and unlock it later.</p>`,
    key:'Judge a quantum computer by its mistakes, not just its qubit count. And the switch to quantum-safe encryption has already begun.',
    q:[{q:'What is a logical qubit?',o:['A qubit simulated on a laptop','Many physical qubits working as one more reliable qubit','A qubit that stores only 1'],a:1,why:'Error correction spreads one piece of quantum information across many imperfect qubits.'},
       {q:'Why change encryption before a large quantum computer exists?',o:['Data saved today could be unlocked later','Old encryption has already stopped working','New encryption needs a quantum computer'],a:0,why:'This is often called "harvest now, decrypt later". The new methods run on ordinary computers.'}]}
]},
{ id:'cyber', name:'Cybersecurity', short:'Cybersecurity',
  intro:'Think like a hacker and stay one step ahead. Spot scams, crack a code and lock down your own accounts.',
  need:'No tech background needed. You can use most of this tonight.',
  lessons:[
  { id:'cyber-thinking', t:'Think like a defender', lab:'defend', intro:'You can\'t do it all, so pick your battles.',
    body:`<p>Nobody is impossible to hack. The goal is to protect what matters from the people likely to want it, at a cost that makes sense. The pros call this <b>threat modeling</b>, and it comes down to four questions.</p>
<ul><li>What do I have that's worth protecting?</li><li>Who might want it, and how would they try?</li><li>What happens if they pull it off?</li><li>What's a sensible thing to do about it?</li></ul>
<p>Almost everything that goes wrong fits one of three buckets, known as the <b>CIA triad</b> (no spies involved). <b>Confidentiality</b> means only the right people can see something. <b>Integrity</b> means nobody has secretly changed it. <b>Availability</b> means it's there when you need it. A leaked medical record breaks the first. A doctored invoice breaks the second. A locked-up hospital system breaks the third.</p>
<h2>Start with your email</h2>
<p>Your most valuable account probably isn't your bank. It's your email, because every "forgot my password" link lands there. Whoever controls your inbox can often take the rest. If you lock down only one account, make it that one.</p>
<p>Then add <b>layers</b>. Each one will fail sometimes, so you want another right behind it.</p>`,
    key:'Figure out what matters most, protect that first, and never bet everything on one layer.',
    q:[{q:'A criminal changes the bank details on an invoice before you pay it. What has been broken?',o:['Availability','Integrity','Confidentiality'],a:1,why:'The information was changed without permission, which is a loss of integrity.'},
       {q:'Why is your email account usually the first one to protect?',o:['It can be used to reset your other passwords','It holds the most photos','It is the oldest account'],a:0,why:'Reset links go to your inbox, so control of email often leads to control of everything else.'}]},
  { id:'cyber-passwords', t:'Passwords and passkeys', lab:'password', intro:'Drag the length and watch the time explode. Then give the attacker a faster machine.',
    body:`<p>Forget the movie hacker typing guesses in a dark room. Real attackers take passwords leaked from one site and try them everywhere else. It's called <b>credential stuffing</b>, and it's why reusing a password is riskier than picking a slightly weak one.</p>
<p>When a site gets breached, attackers may also grab scrambled copies of passwords, called <b>hashes</b>, and guess billions of times on their own machines. Length is your best weapon here, because every extra random character multiplies their work.</p>
<p>Even the official advice has caught up. NIST now says that sites should ask for at least 15 characters when a password is the only protection, shouldn't force mixtures of symbols, and shouldn't make you change passwords on a schedule. Change one when there's a sign it has leaked.</p>
<h2>Your three-step upgrade</h2>
<ul><li>Get a <b>password manager</b> to create and remember a different password for every site.</li><li>Turn on <b>two-step sign-in</b>, starting with email. An app or security key beats a text message.</li><li>Grab a <b>passkey</b> wherever it's offered. It works only on the real site, so a fake page gets nothing.</li></ul>`,
    key:'Use a long, different password for every site, let a manager remember them, and add a second step.',
    q:[{q:'What is the main danger of using one password on several sites?',o:['It wears out','You will forget it','One leak opens all of those accounts'],a:2,why:'Attackers automatically try leaked passwords on many other sites.'},
       {q:'Why do passkeys resist fake websites?',o:['They work only on the site they were made for','They are longer than passwords','They change every day'],a:0,why:'Your device checks the site before it responds, so a lookalike address gets nothing useful.'}]},
  { id:'cyber-phishing', t:'Spot the scam', lab:'phish', intro:'Five red flags are hiding in this message. Tap every part that smells wrong.',
    body:`<p><b>Phishing</b> is a message that pretends to be from someone you trust, so that you'll click, pay or share something. It plays on feelings, not stupidity. Smart people fall for it when they're tired, busy or worried.</p>
<p>Bad spelling used to give scammers away. Not anymore. AI tools write clean messages in any language, so look at what the message <b>wants</b> and how it makes you <b>feel</b>.</p>
<ul><li><b>Urgency:</b> "within 24 hours", "final notice".</li><li><b>An odd address:</b> the name looks right, but the address behind it doesn't.</li><li><b>A weird request:</b> gift cards, a new bank account, a sign-in code.</li><li><b>Secrecy:</b> "don't tell anyone about this".</li></ul>
<h2>The one habit that beats most scams</h2>
<p>Never use the link or phone number in the message. Open the app, type the address yourself, or call a number you already have. It works on cloned voices too: if a relative calls in a panic asking for money, hang up and call them back.</p>
<p>And no real bank or support team needs you to read out a sign-in code. Ever.</p>`,
    key:'When a message pushes you to act fast, stop. Then reach the sender another way.',
    q:[{q:'Your bank texts you about a problem and gives a number to call. What is the safest step?',o:['Reply and ask if it is real','Call the number on the back of your card','Call the number in the text'],a:1,why:'Use contact details you already trust. A scammer controls everything inside their own message.'},
       {q:'A message has perfect spelling. What does that tell you?',o:['Very little','It is probably genuine','It was written by a bank'],a:0,why:'Clean writing is easy to produce now, so it is not a sign of safety.'}]},
  { id:'cyber-encryption', t:'How encryption keeps secrets', lab:'cipher', intro:'Scramble a message, then switch sides and crack it by trying every key.',
    body:`<p><b>Encryption</b> scrambles a message so that only someone with the right <b>key</b> can read it. The recipe can be public. The key can't.</p>
<p>One famous old method, linked to Julius Caesar, slides every letter along the alphabet. It has just 25 useful keys, so you could crack it over breakfast. Modern encryption such as AES-256 has so many possible keys that trying them all is out of reach.</p>
<p>But how do you share a key with a stranger? With <b>public-key encryption</b>, you get a pair. Anyone can lock a message with your public key, but only your private key opens it. Your browser uses related math to agree on a fresh secret with every site you visit.</p>
<h2>What the padlock really means</h2>
<p>The "https" in a web address means that your connection is encrypted and you reached the address shown. It doesn't mean the site is honest. Scam sites use https too.</p>
<p><b>End-to-end encryption</b> goes further. Only the people in the conversation hold the keys, so even the company carrying the message can't read it. It won't help if someone unlocks your phone, though.</p>`,
    key:'Strong encryption protects the message on its way. It can\'t tell you whether the person at the other end is honest.',
    q:[{q:'A website address starts with https. What do you know?',o:['The business is trustworthy','The site has no viruses','The connection to that address is encrypted'],a:2,why:'It protects the connection. A dishonest site can have it too.'},
       {q:'Why is the letter-shift cipher so weak?',o:['It has too few keys','Letters are easy to read','It is too old to run on computers'],a:0,why:'With 25 keys to try, a person can break it on paper.'}]},
  { id:'cyber-incident', t:'You got hacked. Now what?', lab:'incident', intro:'Live through a bad evening while nothing is at stake.',
    body:`<p>It happens to careful people too. What you do in the first hour matters, and a plan made today beats one made in a panic.</p>
<h2>Someone took over an account</h2>
<ul><li>Use a device you trust. Change the password and sign out everywhere else.</li><li>Check the recovery email, phone number and mail forwarding rules. Attackers add their own so that they can sneak back in.</li><li>Turn on two-step sign-in, then change every other account that shared the password.</li></ul>
<h2>You sent money or card details</h2>
<p>Call your bank right now, using the number on your card. Speed can make the difference in stopping a payment. Then report it to your national fraud service or the police. Feeling embarrassed is normal, and scammers count on it to keep people quiet.</p>
<h2>Ransomware locked your device</h2>
<p><b>Ransomware</b> scrambles your files and demands money. Get the device off the network and get help before you pay, because paying doesn't guarantee you'll see your files again. Your best defense is a <b>backup</b>. Think <b>3-2-1</b>: three copies, on two kinds of storage, with one kept somewhere else. A backup that's always plugged in can get scrambled too.</p>
<h2>Do these tonight</h2>
<p>Turn on automatic updates, start one backup, and add two-step sign-in to your email. Done? You're ahead of most people.</p>`,
    key:'Move fast, start with your bank or email, and keep a backup that isn\'t always plugged in.',
    q:[{q:'You get back into a hacked email account. What is easy to miss?',o:['The font settings','Forwarding rules the attacker added','The number of unread emails'],a:1,why:'A hidden forwarding rule can keep sending your mail to the attacker after you change the password.'},
       {q:'Which backup is most likely to survive ransomware?',o:['A copy in another folder on the same computer','A drive that is always plugged in','A drive kept unplugged and updated regularly'],a:2,why:'Ransomware can reach anything connected. A disconnected copy is out of its reach.'}]}
]},
{ id:'ai', name:'Artificial intelligence', short:'AI',
  intro:'Look inside the tools everyone is talking about. Train your own model, see how chatbots think up words and catch them when they bluff.',
  need:'No math and no coding. You\'ll train a model by pressing a button.',
  lessons:[
  { id:'ai-learning', t:'How machines learn', lab:'neuron', intro:'Three numbers decide where the dividing line goes. Train it to split apples from lemons, then drop a fruit somewhere awkward and train again.',
    body:`<p>Normally, a person writes the rules and the computer follows them. <b>Machine learning</b> flips that around. You bring the examples, and the computer finds rules that fit. Great news when the rules are hard to write down. Try explaining, exactly, how you tell a cat from a dog.</p>
<p>What comes out is a <b>model</b>: a calculation full of adjustable numbers called <b>parameters</b>. Training it is one simple loop.</p>
<ul><li>Make a guess with the current numbers.</li><li>Measure how wrong it was. That score is called the <b>loss</b>.</li><li>Nudge every number a little in the direction that lowers the loss.</li><li>Do it again, often millions of times.</li></ul>
<p>That nudging step is called <b>gradient descent</b>. Imagine walking down a mountain in thick fog, feeling the slope under your feet and always stepping downhill.</p>`,
    key:'Training means guess, check how wrong you were, adjust, and repeat. A lot.',
    q:[{q:'What is the "loss" during training?',o:['Data that was deleted','A score for how wrong the model is','The cost of electricity'],a:1,why:'Training tries to make this score smaller.'},
       {q:'You add a lemon in the middle of the apples. Why can the model in the lab never get everything right?',o:['One straight line cannot separate them','It needs a faster computer','It has not seen enough apples'],a:0,why:'This model can draw only a straight line. More complex shapes need a more complex model.'}]},
  { id:'ai-networks', t:'Inside a neural network', lab:'layers', intro:'Train with one neuron, then two, then more. Watch the shape change, and keep an eye on how it does with new dots.',
    body:`<p>The model in the last lesson was a single artificial <b>neuron</b>. It multiplies each input by a <b>weight</b>, adds everything up and passes the total through a simple function. By itself, all it can draw is a straight line. Not very impressive.</p>
<p>Now connect lots of them in <b>layers</b> and you've got a <b>neural network</b>. Each layer builds on what the last one found. In a network trained on photos, early layers often react to edges, middle ones to textures and shapes, and later ones to whole objects. Nobody programs that. It appears because it helps lower the loss.</p>
<p>Lots of layers make a network <b>deep</b>, and that's all "deep learning" means. The brain inspired the name, but don't take it too far. These are calculations, not living cells.</p>
<h2>Learning, or just memorizing?</h2>
<p>A big network can simply memorize its examples, like a student who learns the answer key and not the subject. That's <b>overfitting</b>. To catch it, developers hide some examples and test on those. A model that scores 99% on its training data and 60% on new data hasn't learned what you wanted. So when someone brags about accuracy, ask what it was tested on.</p>`,
    key:'Layers build big ideas out of simple ones. The only score that counts is on data the network has never seen.',
    q:[{q:'A model is excellent on training data and poor on new data. What happened?',o:['It overfitted','It is too simple','It ran out of memory'],a:0,why:'It memorized details of the examples and missed the general pattern.'},
       {q:'Who decides what each layer of a deep network looks for?',o:['A programmer writes it for each layer','The user picks it','Training finds it'],a:2,why:'The patterns emerge because they help reduce the error.'}]},
  { id:'ai-language', t:'How chatbots write', lab:'words', intro:'Temperature sets how adventurous the choices are. Try it low, then crank it up.',
    body:`<p>Behind every chatbot is a <b>large language model</b>, and it plays one game over and over: given the text so far, what comes next?</p>
<p>It works in pieces called <b>tokens</b>, which are words or parts of words. It gives every possible token a probability, picks one, adds it to the text, and starts again. That's how your answer appears, one piece at a time.</p>
<p>Most of these models use a design called the <b>transformer</b>, published in 2017. Its superpower is <b>attention</b>, which lets the model weigh how much each earlier word matters. Take "the trophy did not fit in the suitcase because it was too big". Attention helps link "it" to the trophy.</p>
<p>After a first round of training on huge amounts of text, developers train the model further to follow instructions and to be helpful and safe. Many chatbots can also search the web or run tools.</p>
<p>Predicting text well takes a lot of knowledge, so these models can explain, translate and write code. Just remember the goal is a <b>likely</b> sentence, and likely isn't always true.</p>`,
    key:'A chatbot builds its answer one piece at a time by picking likely next words.',
    q:[{q:'What does a higher temperature do?',o:['Makes unlikely words more likely to be picked','Makes answers more accurate','Makes the model run faster'],a:0,why:'It flattens the probabilities, so the output is more varied and less predictable.'},
       {q:'What is attention in a transformer?',o:['A check that the user is still reading','A way to weigh which earlier words matter','A limit on message length'],a:1,why:'It lets the model connect related words even when they are far apart.'}]},
  { id:'ai-limits', t:'When AI gets it wrong', lab:'trust', intro:'Six answers from a chatbot. How far would you trust each one?',
    body:`<p>AI doesn't fail like other software. There's no error message. It just gets things wrong in a calm, confident voice.</p>
<ul><li><b>Made-up facts.</b> A chatbot can invent a quote, a court case or a web link that looks completely real. It's often called <b>hallucination</b>.</li><li><b>Bias.</b> A model learns from human records, including the unfair ones. A hiring tool trained on past decisions can repeat past discrimination.</li><li><b>Missing news.</b> What a model knows stops at a <b>cutoff date</b>, unless it can look things up.</li><li><b>Convincing fakes.</b> AI can copy voices and faces. A video isn't proof by itself anymore.</li></ul>
<h2>Match the check to the risk</h2>
<p>Naming a cat? Don't bother checking. Summarizing a long report? Take a quick look at the original. For health, legal or money decisions, use AI to prepare your questions, then decide with a reliable source or a professional.</p>
<p>Asking the chatbot "are you sure?" is a weak check. It might change a right answer or defend a wrong one. Open the source instead.</p>
<h2>Watch what you share</h2>
<p>Treat a chatbot like any online service. Check its privacy settings before you paste in medical details, passwords or your boss's documents.</p>`,
    key:'Sounding sure isn\'t the same as being right. The more a mistake would cost, the more you should check outside the chat.',
    q:[{q:'A chatbot gives you a court case that supports your argument. What next?',o:['Ask it if it is sure','Use it, because the details are specific','Find the case in a legal database'],a:2,why:'Specific details can be invented. Only an outside source can confirm them.'},
       {q:'Why might an AI hiring tool be unfair?',o:['Computers prefer some names','It learned from past decisions that were unfair','It has no training data'],a:1,why:'Models copy patterns in their examples, including the bad ones.'}]},
  { id:'ai-using', t:'Get great results from AI', lab:'brief', intro:'Add one ingredient at a time and watch the reply transform.',
    body:`<p>Picture a brilliant new coworker on their first day. They can do almost anything, but they know nothing about you. That's your AI tool. So brief it like one, with four ingredients.</p>
<ul><li><b>The goal:</b> what you want and what it's for.</li><li><b>The background:</b> who'll read it and what they already know.</li><li><b>The limits:</b> length, tone, budget, things to avoid.</li><li><b>An example</b> of what good looks like, if you've got one.</li></ul>
<h2>Spot the difference</h2>
<p class="say"><b>Vague:</b> Write about my bakery.</p>
<p class="say"><b>Clear:</b> Write a 60-word notice for my bakery's window. We are closed March 3 to 10 for a new oven. Regulars will read it, so keep it warm and plain. Do not offer a discount.</p>
<p>The first answer is just a draft. Push back like you would with a person: "shorter, and lose the last line". For a big job, ask for a plan first and fix that before the writing starts.</p>
<h2>Keep your own skills sharp</h2>
<p>Learning something? Ask the tool to quiz you or give you a hint, not the full answer. Doing the hard part yourself is how it sticks. And if your school or workplace has rules about AI, check them before you start.</p>`,
    key:'Give the goal, the background, the limits and an example. Then treat the reply as a draft.',
    q:[{q:'Which request will probably get the best result?',o:['"Plan a trip."','"Plan the best trip ever, make it amazing."','"Plan two days in Lisbon for two adults and a toddler, with little walking."'],a:2,why:'It gives the tool facts to work with. Extra enthusiasm does not.'},
       {q:'You are studying for an exam. Which use helps you learn most?',o:['Ask it to quiz you and explain your mistakes','Ask it to write your answers','Ask it for a one-line summary'],a:0,why:'Recalling an answer yourself strengthens memory far more than reading one.'}]}
]},
{ id:'robotics', name:'Robotics', short:'Robotics',
  intro:'Machines that sense, think and move. Drive a robot arm, teach a cart to stop and find out why socks are harder than chess.',
  need:'No tools and no engineering. All the robots are on your screen.',
  lessons:[
  { id:'robotics-basics', t:'What makes a robot a robot', lab:'loop', intro:'Drop a chair in the way and see which robot copes.',
    body:`<p>Not even the experts agree on one definition. But most robots share the same loop: <b>sense, think, act</b>. Measure the world, decide what to do, move, then measure again.</p>
<p>Your dishwasher follows a fixed program, so it doesn't make the cut. A robot vacuum that spots a chair and steers around it? That's closing the loop.</p>
<p>Look inside any robot and you'll find the same basic parts.</p>
<ul><li><b>Sensors</b> collect information, such as distance, touch or images.</li><li>A <b>controller</b> is the computer that decides.</li><li><b>Actuators</b>, usually motors, make it move.</li><li>A <b>power source</b> limits how long and how hard it works.</li><li>An <b>end effector</b> is the tool at the end of an arm, such as a gripper, a welder or a paint gun.</li></ul>
<h2>Where are all the robots?</h2>
<p>Everywhere, but most don't look like people. About five million industrial robots were working in factories in 2025, according to the International Federation of Robotics. Most of them are arms, bolted down or running on tracks. Others carry shelves in warehouses, help surgeons, milk cows and explore Mars.</p>
<p>The shape follows the job. Wheels love flat floors. Legs handle stairs and rubble, but they burn more energy and are harder to control. And why build human shapes? Because our buildings and tools were made for human bodies.</p>`,
    key:'A robot senses, decides and acts in a loop. Its shape follows its job.',
    q:[{q:'Which of these is an actuator?',o:['A camera','A motor','A battery level display'],a:1,why:'Actuators create movement. A camera is a sensor.'},
       {q:'What does a robot vacuum do that a simple dishwasher program does not?',o:['Uses electricity','Contains a motor','Changes its actions based on what it senses'],a:2,why:'Reacting to the world is what closes the sense, think, act loop.'}]},
  { id:'robotics-sensors', t:'How robots sense the world', lab:'fusion', intro:'Let the wheels slip and watch the robot get lost. Then give it a second sense.',
    body:`<p>A robot knows only what its sensors tell it, and every sensor lies in its own special way.</p>
<ul><li><b>Cameras</b> are cheap and rich in detail, but darkness, glare and glass trip them up.</li><li><b>Lidar</b> measures distance by timing laser light. It's precise, until fog or a shiny surface shows up.</li><li><b>Ultrasonic</b> sensors time an echo, just like bats. They can see glass, but soft fabric swallows the sound.</li><li><b>Encoders</b> count how far a wheel or joint has turned.</li><li><b>Inertial sensors</b> feel turning and acceleration, like your inner ear.</li><li><b>Force and touch</b> sensors tell a gripper how hard it's squeezing.</li></ul>
<h2>Wait, where am I?</h2>
<p>A robot could count wheel turns to track its position. That's <b>odometry</b>. But wheels slip, and small errors pile up until the robot is hopelessly lost. So robots mix several sensors and trust each one according to how reliable it is. That's <b>sensor fusion</b>.</p>
<p>A new building brings a real brain-teaser. You need a map to know where you are, and you need to know where you are to draw the map. Robots do both at once with a method called <b>SLAM</b>, short for simultaneous localization and mapping. Many robot vacuums use it to learn your home.</p>`,
    key:'No sensor is perfect, so robots combine several and keep correcting themselves.',
    q:[{q:'A robot counts wheel turns to find its position. What goes wrong over time?',o:['Small errors add up','The wheels get bigger','The map changes color'],a:0,why:'Every slip adds a little error, and nothing corrects it unless another sensor helps.'},
       {q:'You need to detect a clean glass door. Which sensor is the best choice?',o:['An ordinary camera','An ultrasonic sensor','A wheel encoder'],a:1,why:'Sound bounces off glass well, while light mostly passes through it.'}]},
  { id:'robotics-arms', t:'How a robot arm reaches', lab:'arm', intro:'Move the cup and watch the software find the angles. Swap the elbow, then push the cup out of reach.',
    body:`<p>When you grab a cup, you think about the cup, not your elbow. A robot arm doesn't get that luxury. Its motors sit at the joints, so something has to turn "go to the cup" into joint angles.</p>
<p>The problem runs in two directions.</p>
<ul><li><b>Forward kinematics:</b> I know the angles, so where's the hand? One answer, easy to calculate.</li><li><b>Inverse kinematics:</b> I know where the hand should be, so what are the angles? Much harder. There may be several answers, or none.</li></ul>
<p>Try it on yourself. Hold your hand still and move your elbow up and down. Same hand position, different arm. Those are several answers to the same question.</p>
<p>Each independent way of moving is a <b>degree of freedom</b>. A hand needs six to reach any position at any angle: three for place and three for direction. That's why many factory arms have six joints. A seventh gives room to reach around things, just like your own arm.</p>`,
    key:'Inverse kinematics turns "put the hand there" into joint angles. There can be several answers, or none.',
    q:[{q:'You know the target position and want the joint angles. What is this called?',o:['Forward kinematics','Sensor fusion','Inverse kinematics'],a:2,why:'You are working backwards from the hand to the joints.'},
       {q:'Why do many factory arms have six joints?',o:['Six is enough to reach any position at any angle','Six motors are cheaper than five','Each joint does one job in the factory'],a:0,why:'Three cover position and three cover direction, within the space the arm can reach.'}]},
  { id:'robotics-control', t:'Smooth moves', lab:'control', intro:'Get the cart to the mark, fast, without overshooting. You set the push and the brake. This version leaves out the integral part.',
    body:`<p>Tell a motor "go there" and it'll probably miss. Loads change, joints rub and batteries fade. So robots use <b>feedback</b>: measure the gap between where you are and where you should be, act to shrink it, and repeat hundreds of times a second.</p>
<p>The most common recipe is <b>PID control</b>, found in everything from drones to ovens. It has three parts.</p>
<ul><li><b>Proportional:</b> push harder when the gap is bigger.</li><li><b>Integral:</b> if a small gap refuses to close, slowly add more push.</li><li><b>Derivative:</b> ease off as you approach quickly, like a brake.</li></ul>
<p>It's all about balance. Too little push and the robot crawls. Too much and it shoots past, swings back and shakes.</p>
<p>You've done this yourself in a strange shower, turning the handle too far each way because the water takes time to respond. Congratulations, you're a slightly bad controller.</p>`,
    key:'Keep measuring the gap and correcting it, with enough push to be quick and enough brake to stop cleanly.',
    q:[{q:'A robot keeps swinging back and forth past its target. What should you try?',o:['More brake (derivative)','More push (proportional)','Turning off the sensor'],a:0,why:'The derivative part damps the motion. More push would make the swinging worse.'},
       {q:'What does feedback mean here?',o:['Users leaving reviews','Using measurements to correct the movement','Playing a sound at the end'],a:1,why:'The robot compares its measured position with its goal and adjusts.'}]},
  { id:'robotics-people', t:'Robots around people', lab:'safety', intro:'Set the speed and the sensor so that the arm always stops in time. Then hand it a knife.',
    body:`<p>A computer beat the world chess champion in 1997, yet a robot that can tidy any kitchen is still a research project. This is <b>Moravec's paradox</b>. What feels hard to us, like chess, can be easy for machines, while what a toddler does, like picking up a sock, is very hard. The real world is messy, and no two socks lie the same way.</p>
<h2>How robots pick up new skills</h2>
<p>Many factory robots repeat exact programmed moves. Newer ones also learn, either by copying a person's <b>demonstrations</b> or by practicing millions of times in a <b>simulation</b>. The second way has a catch called the <b>sim-to-real gap</b>: skills that shine in a perfect virtual world can flop when the real floor is slippery.</p>
<h2>Staying safe</h2>
<p>Powerful robots usually work behind fences or light curtains that stop them when someone comes near. <b>Collaborative robots</b>, or cobots, are built to share a space with people by limiting speed and force. Even so, you have to judge the whole job. A gentle arm holding a knife isn't gentle.</p>
<h2>Don't get fooled by the video</h2>
<p>Next time an amazing robot clip shows up, ask three things. Is it sped up? Is a person steering it off camera? How many tries did it take? And with home robots, ask where the camera images go.</p>`,
    key:'Everyday tasks are the hard ones for robots. Judge a robot by how it handles mess, not by its best video.',
    q:[{q:'What does Moravec\'s paradox say?',o:['Robots will always beat people','Tasks easy for people can be very hard for machines','Chess is harder than walking'],a:1,why:'Sensing and moving feel easy to us, but they are very hard to build.'},
       {q:'A skill works in simulation and fails on a real robot. What is this called?',o:['Overheating','The three laws','The sim-to-real gap'],a:2,why:'Simulations miss details such as friction, wear and lighting.'}]}
]}];

const GLOSSARY = [
['Actuator','A part that makes a robot move, usually a motor.','robotics-basics'],
['Amplitude','A number that says how much of 0 or 1 is in a qubit\'s state. Squaring it gives the chance.','quantum-qubits'],
['Attention','The part of a transformer that weighs how much each earlier word matters.','ai-language'],
['Backup, 3-2-1','Three copies, on two kinds of storage, with one kept somewhere else.','cyber-incident'],
['CIA triad','Confidentiality, integrity and availability: the three things security protects.','cyber-thinking'],
['Cobot','A robot built to share a workspace with people.','robotics-people'],
['Credential stuffing','Trying leaked passwords on many other sites.','cyber-passwords'],
['Decoherence','Loss of a quantum state through contact with the outside world.','quantum-measurement'],
['Degree of freedom','One independent way in which something can move.','robotics-arms'],
['Encryption','Scrambling information so that only someone with the key can read it.','cyber-encryption'],
['Entanglement','Two or more qubits sharing one state, so that their results are linked.','quantum-entanglement'],
['Error correction','Using many imperfect qubits as one more reliable qubit.','quantum-today'],
['Gradient descent','Improving a model by small steps that lower its error.','ai-learning'],
['Hallucination','A made-up statement that an AI tool presents as fact.','ai-limits'],
['Hash','A scrambled fingerprint of a password that cannot easily be reversed.','cyber-passwords'],
['Interference','Amplitudes adding up or canceling out, which gives quantum algorithms their power.','quantum-algorithms'],
['Inverse kinematics','Working out joint angles from where the hand should be.','robotics-arms'],
['Large language model','A model trained on huge amounts of text to predict what comes next.','ai-language'],
['Lidar','A sensor that measures distance by timing laser light.','robotics-sensors'],
['Neural network','Layers of simple calculations that learn from examples.','ai-networks'],
['Overfitting','Memorizing the examples and missing the general pattern.','ai-networks'],
['Passkey','A sign-in method that works only on the site it was made for, with no password to steal.','cyber-passwords'],
['Phishing','A message that pretends to be from someone you trust.','cyber-phishing'],
['PID control','A common method for steady movement: push, correct and brake.','robotics-control'],
['Post-quantum encryption','Encryption for ordinary computers that is designed to resist quantum ones.','quantum-today'],
['Qubit','The basic unit of a quantum computer. Reading it gives 0 or 1.','quantum-qubits'],
['Ransomware','Malicious software that locks your files and demands payment.','cyber-incident'],
['SLAM','Drawing a map and finding your place on it at the same time.','robotics-sensors'],
['Superposition','A qubit state that lies between 0 and 1.','quantum-qubits'],
['Temperature','A setting for how adventurous a language model\'s word choices are.','ai-language'],
['Threat model','A short answer to what you are protecting, from whom, and how.','cyber-thinking'],
['Token','A word or part of a word that a language model works with.','ai-language'],
['Transformer','The model design behind most chatbots, published in 2017.','ai-language'],
['Two-step sign-in','A second check after your password, such as a code or security key.','cyber-passwords']];

const SOURCES = [
['NIST, digital identity guidelines (SP 800-63B-4)','Password length, symbols and scheduled changes','https://pages.nist.gov/800-63-4/sp800-63b/authenticators'],
['NIST, post-quantum cryptography project','The first post-quantum encryption standards','https://csrc.nist.gov/projects/post-quantum-cryptography'],
['Security Boulevard, October 2026','NIST\'s final timetable for retiring older encryption','https://securityboulevard.com/2026/10/nist-finalizes-timeline-to-phase-out-quantum-vulnerable-cryptography/'],
['Physics World, 2026','Falling estimates of the qubits needed to break encryption','https://physicsworld.com/a/new-findings-shorten-the-road-to-cryptographically-relevant-quantum-computers/'],
['International Federation of Robotics, World Robotics 2026','The number of robots working in factories','https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally']];

/* "Where do I start?" Each answer adds points to subjects. The style answer picks the lesson within the winner. */
const STARTER = [
{ q:'What are you here for?', o:[['Keeping my money and accounts safe',{cyber:3}],['Getting more out of AI',{ai:3}],['Finding out how robots work',{robotics:3}],['Understanding quantum at last',{quantum:3}]]},
{ q:'Which question bugs you most?', o:[['How do chatbots know what to say?',{ai:2}],['How does a robot find its way around?',{robotics:2}],['Will quantum computers break encryption?',{quantum:2,cyber:1}],['Is this message a scam?',{cyber:2}]]},
{ q:'How do you like to learn?', style:true, o:[['Show me something I can use today','use'],['Let me play with it','play'],['Give me the big picture','idea']]},
{ q:'How much do you know already?', o:[['I\'m brand new','new'],['I\'ve picked up a little','new'],['I know the basics','more']]}];
const FIRST = {
quantum:{use:'quantum-today',play:'quantum-qubits',idea:'quantum-qubits',more:'quantum-algorithms'},
cyber:{use:'cyber-phishing',play:'cyber-passwords',idea:'cyber-thinking',more:'cyber-encryption'},
ai:{use:'ai-using',play:'ai-learning',idea:'ai-language',more:'ai-networks'},
robotics:{use:'robotics-people',play:'robotics-arms',idea:'robotics-basics',more:'robotics-control'}};
