/* "Check yourself" questions.
   In the HTML, each option has data-why (shown when picked).
   The right option also has data-right. */
(function () {
  document.querySelectorAll(".question").forEach(function (question) {
    const verdict = question.querySelector(".verdict");
    question.addEventListener("change", function (event) {
      const picked = event.target;
      const isRight = picked.hasAttribute("data-right");
      question.querySelectorAll("label").forEach(function (label) { label.classList.remove("right"); });
      if (isRight) picked.closest("label").classList.add("right");
      verdict.textContent = (isRight ? "Yes. " : "Not quite. ") + picked.dataset.why;
    });
  });
})();
