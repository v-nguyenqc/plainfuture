/* A very small chatbot. For every pair of words in the sentences below, it counts which
   word came next, then writes by picking a next word according to those counts.
   Change the sentences and its writing changes too. */
(function () {
  const reading = [
    "The moon goes around our planet.",
    "The earth goes around a star.",
    "Mars goes around a star.",
    "The sun is a star.",
    "The earth is a planet.",
    "Mars is a planet.",
    "The moon is made of rock.",
    "The sun is made of hot gas.",
    "The moon is very cold at night.",
    "The sun is very hot.",
    "The earth has one moon.",
    "Mars has two moons."
  ];
  const LONGEST = 18;

  /* Learn: follows["the moon"] = { goes: 1, is: 2 } */
  const follows = {};
  const split = function (text) { return text.toLowerCase().replace(".", " .").split(" "); };
  const lastTwo = function (list) { return ["START", "START"].concat(list).slice(-2).join(" "); };
  reading.forEach(function (text) {
    const all = split(text);
    all.forEach(function (word, i) {
      const before = lastTwo(all.slice(0, i));
      follows[before] = follows[before] || {};
      follows[before][word] = (follows[before][word] || 0) + 1;
    });
  });

  const sentence = document.getElementById("sentence");
  const options = document.getElementById("options");
  const optionsTitle = document.getElementById("options-title");
  const status = document.getElementById("chat-status");
  const pick = document.getElementById("pick");
  const finish = document.getElementById("finish");
  const again = document.getElementById("again");
  let words = [];

  document.getElementById("reading-list").append(...reading.map(function (text) {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));

  function written() {
    const text = words.join(" ").replace(" .", ".").replace(/\bmars\b/g, "Mars");
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  function isDone() { return words[words.length - 1] === "." || words.length >= LONGEST; }

  function choices() {
    return Object.entries(follows[lastTwo(words)]).sort(function (a, b) { return b[1] - a[1]; });
  }

  function chooseByChance() {
    const list = choices();
    let ticket = Math.random() * list.reduce(function (sum, c) { return sum + c[1]; }, 0);
    for (const choice of list) {
      ticket -= choice[1];
      if (ticket < 0) return choice[0];
    }
    return list[0][0];
  }

  function verdict() {
    if (words[words.length - 1] !== ".") return "It went on and on. It only ever looks at the last two words, so it can go in circles.";
    if (reading.includes(written())) return "It rebuilt a sentence from its reading, word for word. Start again and you may get something new.";
    return "Nobody wrote that sentence. It isn't in the bot's reading. Is it true? The bot has no way to tell.";
  }

  function draw() {
    sentence.textContent = written();
    if (!isDone()) {
      const gap = document.createElement("span");
      gap.className = "gap";
      if (words.length) sentence.append(" ");
      sentence.append(gap);
    }
    options.replaceChildren();
    const done = isDone();
    pick.disabled = done;
    finish.disabled = done;
    again.disabled = words.length === 0;
    optionsTitle.hidden = done;

    if (done) {
      status.textContent = verdict();
      return;
    }
    const list = choices();
    const sum = list.reduce(function (s, c) { return s + c[1]; }, 0);
    const recent = words.slice(-2).join(" ").replace(/\bmars\b/, "Mars");
    optionsTitle.textContent = recent
      ? "What came after “" + recent + "” in its reading"
      : "How sentences started in its reading";
    list.forEach(function (choice) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "bar";
      row.style.setProperty("--share", 100 * choice[1] / sum + "%");
      const word = document.createElement("b");
      word.textContent = choice[0] === "." ? "end the sentence" : choice[0] === "mars" ? "Mars" : choice[0];
      const share = document.createElement("span");
      share.textContent = choice[1] + " of " + sum;
      row.append(word, share);
      row.addEventListener("click", function () { add(choice[0], true); });
      options.append(row);
    });
  }

  function add(word, byHand) {
    words.push(word);
    status.textContent = byHand ? "You chose. A chatbot makes this choice itself, over and over." : "It picked by chance. Longer bars get picked more often.";
    draw();
    if (byHand) (options.querySelector("button") || again).focus();
  }

  pick.addEventListener("click", function () {
    add(chooseByChance(), false);
    if (isDone()) again.focus();
  });
  finish.addEventListener("click", function () {
    while (!isDone()) words.push(chooseByChance());
    draw();
    again.focus();
  });
  again.addEventListener("click", function () {
    words = [];
    status.textContent = "Choose the first word, or let the bot pick.";
    draw();
    pick.focus();
  });

  draw();
})();
