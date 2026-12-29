/* Homepage translator: swaps an expert's sentence for the plain version.
   To change a sentence, edit the pairs below. Each pair is [expert words, plain words]. */
(function () {
  const subjects = {
    quantum: {
      pairs: [
        ["A qubit", "A quantum bit"],
        ["exists in a superposition of basis states", "can be a blend of 0 and 1"],
        ["until measurement.", "until you check it."]
      ],
      link: "lessons/quantum-computing/what-is-a-qubit.html",
      linkText: "Learn what a qubit is"
    },
    cyber: {
      pairs: [
        ["Phishing", "A fake message"],
        ["is a social engineering vector", "tricks you, not your computer,"],
        ["for credential exfiltration.", "into giving up your password."]
      ],
      link: "lessons/cybersecurity/how-to-spot-a-phishing-email.html",
      linkText: "Learn to spot a phishing email"
    },
    ai: {
      pairs: [
        ["A large language model", "A chatbot"],
        ["samples each token", "picks one word at a time,"],
        ["from a learned distribution.", "using patterns from its reading."]
      ],
      link: "lessons/ai/how-chatbots-come-up-with-answers.html",
      linkText: "Learn how chatbots answer"
    },
    robotics: {
      pairs: [
        ["Autonomous robots", "Robots on their own"],
        ["fuse multimodal sensor data", "combine sight, touch and distance"],
        ["for state estimation.", "to work out where they are."]
      ],
      link: "lessons/robotics/how-robots-sense-the-world.html",
      linkText: "Learn how robots sense the world"
    }
  };

  const hero = document.getElementById("hero");
  const who = document.getElementById("who");
  const say = document.getElementById("say");
  const translate = document.getElementById("translate");
  const lessonLink = document.getElementById("lesson-link");
  const announce = document.getElementById("announce");
  const tabs = document.querySelectorAll(".switcher button");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  let current = "quantum";
  let isPlain = false;
  let timers = [];

  function fill(element, subject, plain) {
    element.replaceChildren();
    subjects[subject].pairs.forEach(function (pair, i) {
      const part = document.createElement("span");
      part.textContent = plain ? pair[1] : pair[0];
      if (plain) part.className = "plain";
      if (i) element.append(" ");
      element.append(part);
    });
  }

  function labels() {
    who.textContent = isPlain ? "In plain words:" : "An expert would say:";
    translate.textContent = isPlain ? "Show the expert version" : "Say it in plain words";
    lessonLink.href = subjects[current].link;
    lessonLink.textContent = subjects[current].linkText;
  }

  function change(plain) {
    isPlain = plain;
    timers.forEach(clearTimeout);
    timers = [];
    labels();
    if (calm.matches) {
      fill(say, current, plain);
    } else {
      Array.from(say.children).forEach(function (part, i) {
        timers.push(setTimeout(function () {
          part.textContent = subjects[current].pairs[i][plain ? 1 : 0];
          part.className = (plain ? "plain " : "") + "just-changed";
          timers.push(setTimeout(function () { part.classList.remove("just-changed"); }, 160));
        }, i * 260));
      });
    }
    announce.textContent = who.textContent + " " +
      subjects[current].pairs.map(function (p) { return p[plain ? 1 : 0]; }).join(" ");
  }

  /* Keep room for the longest sentence so the page doesn't jump */
  function reserveSpace() {
    const ruler = say.cloneNode(false);
    ruler.removeAttribute("id");
    ruler.style.cssText = "position:absolute;visibility:hidden;min-height:0;width:" + say.offsetWidth + "px";
    say.after(ruler);
    let tallest = 0;
    Object.keys(subjects).forEach(function (subject) {
      [false, true].forEach(function (plain) {
        fill(ruler, subject, plain);
        tallest = Math.max(tallest, ruler.offsetHeight);
      });
    });
    ruler.remove();
    say.style.minHeight = tallest + "px";
  }

  translate.addEventListener("click", function () { change(!isPlain); });

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      timers.forEach(clearTimeout);
      current = tab.dataset.subject;
      isPlain = false;
      hero.dataset.subject = current;
      document.body.dataset.subject = current;
      tabs.forEach(function (t) { t.setAttribute("aria-pressed", String(t === tab)); });
      fill(say, current, false);
      labels();
      announce.textContent = who.textContent + " " + say.textContent;
    });
  });

  fill(say, current, false);
  labels();
  document.querySelectorAll("[data-js-only]").forEach(function (el) { el.hidden = false; });
  reserveSpace();
  window.addEventListener("resize", reserveSpace);
  if (document.fonts) document.fonts.ready.then(reserveSpace);
})();
