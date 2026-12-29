/* Phishing demo. Each selectable part of the email has data-clue="name".
   The explanations live here. "harmless" parts are not warning signs on their own. */
(function () {
  const clues = {
    sender: ["The sender's address", "Parcelwell's real site is parcelwell.example. This came from parcelwell-redelivery.example, which is a different site that anyone could have set up."],
    greeting: ["No name", "“Dear customer” suggests the same message went to thousands of people. A company you have an account with usually knows your name."],
    deadline: ["A two-hour deadline", "Rushing you is the main trick. If you're hurrying, you're not checking."],
    payment: ["A small payment", "The fee is tiny so you won't think twice. What the scammer wants is your card number."],
    link: ["Where the button goes", "The button leads to parcelwell.example.track-77.example. The part that counts is at the end: track-77.example. That isn't Parcelwell."]
  };
  const harmless = {
    logo: "The logo proves nothing either way. Anyone can copy a logo, so it's not a clue, but it's not a reason to trust the email.",
    footer: "Small print like this is easy to copy. It isn't a warning sign, but it isn't proof that the email is real."
  };

  const list = document.getElementById("clue-list");
  const status = document.getElementById("email-status");
  const reveal = document.getElementById("reveal");
  const target = document.getElementById("link-target");
  const spots = document.querySelectorAll(".spot");
  const totalClues = Object.keys(clues).length;
  const found = new Set();

  function add(name) {
    if (found.has(name)) return;
    found.add(name);
    const item = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = clues[name][0];
    item.append(title, clues[name][1]);
    list.append(item);
    const spot = document.querySelector('[data-clue="' + name + '"]');
    spot.classList.add("found");
    spot.setAttribute("aria-pressed", "true");
    if (name === "link") target.hidden = false;
  }

  function count() {
    const left = totalClues - found.size;
    if (left === 0) {
      status.textContent = "That's all five. Any one of them is reason enough to stop and check.";
      reveal.hidden = true;
    } else {
      status.textContent = "Found " + found.size + " of " + totalClues + ".";
    }
  }

  spots.forEach(function (spot) {
    spot.setAttribute("aria-pressed", "false");
    spot.addEventListener("click", function () {
      const name = spot.dataset.clue;
      if (harmless[name]) {
        spot.classList.add("harmless");
        spot.setAttribute("aria-pressed", "true");
        status.textContent = harmless[name];
        return;
      }
      if (found.has(name)) return;
      add(name);
      count();
    });
  });

  reveal.addEventListener("click", function () {
    Object.keys(clues).forEach(add);
    count();
  });
})();
