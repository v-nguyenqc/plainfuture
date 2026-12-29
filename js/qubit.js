/* Qubit demo. "lean" is the chance, in percent, that checking the qubit gives 1. */
(function () {
  const slider = document.getElementById("lean");
  const leanText = document.getElementById("lean-text");
  const fill = document.getElementById("fill");
  const digit = document.getElementById("digit");
  const status = document.getElementById("qubit-status");
  const check = document.getElementById("check");
  const fresh = document.getElementById("fresh");
  const many = document.getElementById("many");
  const rows = [document.getElementById("row-0"), document.getElementById("row-1")];
  const total = document.getElementById("total");

  let result = null;      /* null while the qubit is still a blend */
  let repeats = 0;
  let tally = [0, 0];

  function draw() {
    const lean = Number(slider.value);
    const level = result === null ? lean : result * 100;
    leanText.textContent = lean + "% chance of 1";
    fill.style.transform = "translateY(" + (200 - level * 2) + "px)";
    digit.textContent = result === null ? "" : result;
    digit.setAttribute("fill", result === 1 ? "white" : "#1f1b5e");
    fresh.disabled = result === null;

    const sum = tally[0] + tally[1];
    rows.forEach(function (row, i) {
      row.style.setProperty("--share", (sum ? 100 * tally[i] / sum : 0) + "%");
      row.querySelector("span").textContent = tally[i] + (tally[i] === 1 ? " time" : " times");
    });
    total.textContent = sum === 0 ? "No fresh qubits checked yet."
      : sum === 1 ? "1 fresh qubit checked." : sum + " fresh qubits checked.";
  }

  function measure() { return Math.random() * 100 < Number(slider.value) ? 1 : 0; }

  function prepare() {
    result = null;
    repeats = 0;
    status.textContent = "This qubit is a blend of 0 and 1. Nobody has checked it yet.";
  }

  check.addEventListener("click", function () {
    if (result === null) {
      result = measure();
      tally[result] += 1;
      status.textContent = "You got " + result + ". The blend is gone. Check it again and see what happens.";
    } else {
      repeats += 1;
      status.textContent = "Still " + result + ". " + (repeats > 1
        ? "It will keep saying " + result + " until you make a fresh blend."
        : "Once checked, a qubit sticks with its answer.");
    }
    draw();
  });

  fresh.addEventListener("click", function () { prepare(); draw(); check.focus(); });

  many.addEventListener("click", function () {
    for (let i = 0; i < 100; i += 1) tally[measure()] += 1;
    prepare();
    status.textContent = "Each of the 100 gave a plain 0 or 1. Together, they show how the blend leans.";
    draw();
  });

  slider.addEventListener("input", function () {
    tally = [0, 0];
    prepare();
    draw();
  });

  prepare();
  draw();
})();
