/* Real-life stories and the careers page. Every fact here comes from the page in src (listed in SOURCES too), checked in December 2026.
   STORIES: s = the setup, q/o/a = the guess (a: index of the right answer, from 0), end = what happened, why = the lesson in it, go = a lesson id.
   Story ids are saved with progress, so never rename them. */
const STORIES = [
{ id:'wannacry', track:'cyber', t:'The $10 off switch', when:'May 2017', tease:'A computer worm tears through hospitals. A young researcher stops it by accident.',
  s:['On May 12, 2017, screens around the world turned into ransom notes. A worm called WannaCry was jumping from computer to computer, locking files and demanding money. Within a day it had hit more than 200,000 systems.','The UK’s health service was among the worst hit. Doctors had to turn patients away, and some emergency rooms closed.','Then a security researcher named Marcus Hutchins spotted something odd in the code. Before locking a computer, the worm tried to reach a web address made of gibberish. Nobody owned it.'],
  q:'What did he do next?', o:['Paid the ransom to get the key','Bought the web address','Wrote a stronger worm to fight back'], a:1,
  end:['He bought it, for about $10, hoping to track how the worm was spreading. He had no idea what would happen next: WannaCry was built to stop if that address ever answered. He had found the off switch by accident.','In just two days, it blocked about a million more infections.'],
  why:'The hole WannaCry used had been fixed almost two months earlier. Updated computers were already safe.', go:'cyber-malware', src:[['Kaspersky','https://www.kaspersky.com/blog/wannacry-history-lessons/45234/'],['TechCrunch','https://techcrunch.com/2019/07/08/the-wannacry-sinkhole/511']] },
{ id:'heist', track:'cyber', t:'The typo that saved millions', when:'February 2016', tease:'Hackers try to steal almost a billion dollars. Then someone misspells a word.',
  s:['Thieves had been hiding inside the computers of Bangladesh’s central bank. They recorded what staff typed, and walked away with the passwords for the system that banks use to send money to each other.','Then they struck. About three dozen requests went out in the bank’s name, asking for roughly $951 million.','The first transfers worked, and $101 million left the account.'],
  q:'What made another bank get suspicious?', o:['A password that was too short','A transfer sent on a holiday','A spelling mistake'], a:2,
  end:['One transfer was meant for a “foundation”. The hackers typed “fandation”. A bank along the route, Deutsche Bank, stopped to ask about it, and that $20 million was saved.','The other $81 million went to the Philippines, and most of it was never recovered.'],
  why:'Stolen passwords opened the door. A person who noticed something odd, and asked, helped to close it.', go:'cyber-thinking', src:[['ISACA Journal','https://www.isaca.org/resources/isaca-journal/issues/2023/volume-6/lessons-learned-from-the-bangladesh-bank-heist'],['CNBC','https://www.cnbc.com/2016/03/10/how-a-hackers-typo-helped-stop-a-billion-dollar-bank-heist.html']] },
{ id:'move37', track:'ai', t:'The move no human would play', when:'March 2016', tease:'An AI plays a move so strange that it looks like a mistake.',
  s:['Go is an ancient board game with simple rules and a mind-boggling number of possible positions. In March 2016 Lee Sedol, one of the greatest players alive, sat down in Seoul to play five games against a program called AlphaGo.','In game two, AlphaGo played its 37th move. By its own estimate, there was a 1 in 10,000 chance that a human would have picked it.'],
  q:'How did the match end?', o:['Lee won 5 to 0','AlphaGo won 4 to 1','They tied'], a:1,
  end:['AlphaGo won game two, and the match, 4 to 1. That odd move turned out to be brilliant.','But Lee had an answer. In game four he played a 1 in 10,000 move of his own, move 78, and won. It was his only victory of the match.'],
  why:'AlphaGo learned partly by playing against itself, so it wasn’t limited to copying people. It found ideas of its own.', go:'ai-reward', src:[['Google','https://blog.google/topics/machine-learning/what-we-learned-in-seoul-with-alphago/']] },
{ id:'fakecases', track:'ai', t:'The court cases that never happened', when:'June 2023', tease:'A lawyer lets a chatbot do the research. The judge looks up the cases.',
  s:['A man was suing an airline in New York, and his lawyers needed past court cases to back him up. One of them asked ChatGPT, which delivered exactly that: case names, quotes, everything.','There was a problem. Nobody could find those cases anywhere. The lawyer had even asked ChatGPT if they were real.'],
  q:'What did ChatGPT say?', o:['That they were real','That it wasn’t sure','That it had made them up'], a:0,
  end:['It said yes, and even named the legal databases where they could supposedly be found. They weren’t there. ChatGPT had invented them.','In June 2023 the judge fined two lawyers and their firm $5,000.'],
  why:'A chatbot can’t vouch for itself. If it matters, open the original source.', go:'ai-limits', src:[['Bloomberg Law','https://news.bloomberglaw.com/litigation/chatgpt-phony-legal-filing-case-gets-lawyers-a-5-000-fine'],['CBS News','https://www.cbsnews.com/news/lawyer-chatgpt-court-filing-avianca']] },
{ id:'ingenuity', track:'robotics', t:'The little helicopter that wouldn’t quit', when:'2021 to 2024', tease:'NASA sends a tiny helicopter to Mars for a handful of test flights.',
  s:['Flying on Mars sounds impossible, because there’s barely any air to push against. NASA wanted to try anyway, so it sent a small helicopter named Ingenuity along with a rover.','Nobody could steer it live from Earth. Radio signals take minutes to get there, so it had to fly itself.','On April 19, 2021, it lifted off. The plan was up to five test flights in 30 days.'],
  q:'How many flights did it make?', o:['5','19','72'], a:2,
  end:['Seventy-two. It kept flying for almost three years and spent more than two hours in the air, scouting ahead for the rover.','Its last flight was on January 18, 2024, when a rotor blade was damaged on landing.'],
  why:'With no pilot, a robot has to sense, decide and act for itself, many times a second.', go:'robotics-basics', src:[['NASA JPL','https://www.jpl.nasa.gov/news/after-three-years-on-mars-nasas-ingenuity-helicopter-mission-ends/']] },
{ id:'surgery', track:'robotics', t:'Surgery from across an ocean', when:'September 2001', tease:'The patient is in France. The surgeon is in New York.',
  s:['On September 7, 2001, a 68-year-old woman in Strasbourg, France, needed her gallbladder removed. Her surgeon, Jacques Marescaux, was in New York.','He sat at a console and moved the controls. Across the Atlantic, robot arms copied his hands while he watched on video. A team stayed at the patient’s side.','The big worry was delay. If the picture arrived too late, he’d be cutting blind. Tests had shown that anything over about a third of a second wasn’t safe.'],
  q:'How long was the delay?', o:['About a sixth of a second','About one second','About five seconds'], a:0,
  end:['About 155 milliseconds, or roughly a sixth of a second.','The operation went well and took less than an hour.'],
  why:'This robot didn’t think for itself. A person made every decision, and the machine carried their hands across an ocean.', go:'robotics-people', src:[['Scientific American','https://www.scientificamerican.com/article/first-complete-trans-atla/'],['Wikipedia','https://en.wikipedia.org/wiki/Lindbergh_operation']] },
{ id:'nobel', track:'quantum', t:'The circuit that broke the rules', when:'1984 to 2025', tease:'Three physicists build something big that acts like a single particle.',
  s:['Quantum rules were supposed to be for tiny things, such as atoms and electrons. Big things behave normally. You can’t walk through a wall.','In the mid-1980s John Clarke, Michel Devoret and John Martinis tested that idea in Berkeley, California. They built an electrical circuit with trillions of atoms in it and watched it very carefully.'],
  q:'What did the circuit do?', o:['It behaved like one quantum particle','It melted','It acted like any other circuit'], a:0,
  end:['All those atoms acted together, like one giant quantum particle. The circuit even “tunneled”: it slipped through a barrier it didn’t have the energy to climb over.','Forty years later, in 2025, the three shared the Nobel Prize in Physics.'],
  why:'If a circuit can be quantum, you can build a qubit out of one. Superconducting quantum computers grew from this idea.', go:'quantum-today', src:[['Berkeley Lab','https://newscenter.lbl.gov/2026/01/08/how-john-clarkes-nobel-prize-winning-research-paved-the-way-for-quantum-computing/']] },
{ id:'micius', track:'quantum', t:'The video call guarded by physics', when:'September 2017', tease:'Vienna calls Beijing, and a satellite delivers the secret key.',
  s:['On September 29, 2017, the heads of the Austrian and Chinese academies of sciences had a video call. It looked like any other. It wasn’t.','The secret key that protected it had come from space. A satellite called Micius, about 500 kilometers up, had sent single particles of light down to the ground.'],
  q:'What would happen if a spy grabbed those particles?', o:['Nothing. Nobody would know','The particles would change','The satellite would shut down'], a:1,
  end:['Measuring a quantum particle disturbs it, so a spy would leave errors behind. The two sides could check for those errors before they used the key.','It was the first quantum-protected video call between continents.'],
  why:'Most encryption relies on hard math. This key relied on a law of nature.', go:'quantum-keys', src:[['Austrian Academy of Sciences','https://www.oeaw.ac.at/en/news/austrian-and-chinese-academies-of-sciences-successfully-conducted-first-inter-continental-quantum-video-call']] }];

/* Jobs. as = the job the US Bureau of Labor Statistics counts it under, so its numbers can be compared. Pay: median, May 2025. Growth: 2025 to 2035. */
const OOH = 'https://www.bls.gov/ooh/', IT = OOH + 'computer-and-information-technology/', ENG = OOH + 'architecture-and-engineering/';
const JOBS = {
quantum:{ hook:'Small field, big puzzles. You don’t have to be a physicist to join in.',
  jobs:[
  ['Quantum researcher','Dream up better qubits and test wild ideas in the lab.','physicists','$172,250','+7%','Usually a doctorate',OOH + 'life-physical-and-social-science/physicists-and-astronomers.htm'],
  ['Quantum software developer','Write the programs and tools that run on quantum machines.','software developers','$135,980','+10%','Usually a bachelor’s degree',IT + 'software-developers.htm'],
  ['Quantum hardware engineer','Build the chips, wiring and electronics around the qubits.','computer hardware engineers','$161,740','+9%','Usually a bachelor’s degree',ENG + 'computer-hardware-engineers.htm']],
  start:['quantum-gates','quantum-shor'], next:['Learn some <b>Python</b>. Most quantum tools use it.','Get comfortable with <b>vectors and matrices</b>. That’s the math behind every gate.','Write your first real quantum circuit.'], link:['IBM’s Basics of Quantum Information course','https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information'] },
cyber:{ hook:'Be the reason the bad guys have a bad day.',
  jobs:[
  ['Security analyst','Hunt for break-ins, fix weak spots and lead the response when something goes wrong.','information security analysts','$129,180','+21%','Usually a bachelor’s degree. Some get in with training and certificates',IT + 'information-security-analysts.htm'],
  ['Network administrator','Keep an organization’s network running, fast and locked down.','network and computer systems administrators','$99,130','-4%','Usually a bachelor’s degree',IT + 'network-and-computer-systems-administrators.htm'],
  ['IT support specialist','Solve people’s computer problems. A good way to learn how everything fits together.','computer support specialists','$62,890','-3%','Some college, or a high school diploma and certificates',IT + 'computer-support-specialists.htm']],
  start:['cyber-networks','cyber-code'], next:['Learn how <b>networks</b> and <b>Linux</b> work.','Practice on puzzles that are <b>made to be hacked</b>, and never on real systems without permission.','Go for a <b>beginner certificate</b> in IT or security.'], link:['picoCTF, hacking puzzles from Carnegie Mellon University','https://picoctf.org/'] },
ai:{ hook:'Teach machines, then teach people how to use them well.',
  jobs:[
  ['Data scientist','Dig through data, find the pattern and explain what it means.','data scientists','$120,230','+35%','Usually a bachelor’s degree',OOH + 'math/data-scientists.htm'],
  ['AI researcher','Invent new ways for machines to learn.','computer and information research scientists','$140,300','+22%','Usually a master’s degree',IT + 'computer-and-information-research-scientists.htm'],
  ['AI app developer','Turn models into apps that people love to use.','software developers','$135,980','+10%','Usually a bachelor’s degree',IT + 'software-developers.htm']],
  start:['ai-networks','ai-agents'], next:['Learn <b>Python</b>, the favorite language of AI.','Brush up on <b>statistics</b>, so you can tell a real pattern from luck.','Build one small thing that solves a <b>problem you have</b>.'], link:['Elements of AI, a free course with no programming needed','https://www.elementsofai.com/'] },
robotics:{ hook:'Your code gets arms, legs and wheels.',
  jobs:[
  ['Robotics engineer','Design robots, build them and work out why they fell over.','mechanical engineers','$104,110','+11%','Usually a bachelor’s degree',ENG + 'mechanical-engineers.htm'],
  ['Robot technician','Install, test and repair robots, with your hands on real machines.','electro-mechanical technicians','$73,900','+3%','Usually a two-year degree',ENG + 'electro-mechanical-technicians.htm'],
  ['Robot electronics engineer','Design the motors, sensors and circuits that bring a robot to life.','electrical and electronics engineers','$125,040','+8%','Usually a bachelor’s degree',ENG + 'electrical-and-electronics-engineers.htm']],
  start:['robotics-vision','robotics-paths'], next:['Build something small with a <b>starter electronics kit</b>, one motor and one sensor.','Learn <b>Python</b> first, then some <b>C++</b>.','Join a <b>robotics club</b> or competition near you.'], link:['First steps with ROS 2, free software for building robots','https://docs.ros.org/en/jazzy/First-Steps.html'] }};
{
const have = new Set(SOURCES.map(s => s[2])), add = (n, d, u) => { if (!have.has(u)) { have.add(u); SOURCES.push([n, d, u]); } };
for (const s of STORIES) for (const [n, u] of s.src) add(n, 'Story: ' + s.t, u);
for (const j of Object.values(JOBS).flatMap(x => x.jobs)) add('US Bureau of Labor Statistics, ' + j[2], 'Pay, education and outlook', j[6]);
}
