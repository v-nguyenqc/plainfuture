# Plainfuture

Learn the foundations of quantum computing, cybersecurity, AI and robotics—without a technical background.

Plainfuture is a beginner-friendly website for curious people who want to understand how emerging technology works. The lessons focus on clear explanations, practical examples and essential concepts rather than advanced math or code.

## What you can learn

| Subject | First lesson | Something to try |
| --- | --- | --- |
| Quantum computing | [What is a qubit?](lessons/quantum-computing/what-is-a-qubit.html) | Set up a qubit and check it |
| Cybersecurity | [How to spot a phishing email](lessons/cybersecurity/how-to-spot-a-phishing-email.html) | Find five warning signs in a made-up scam email |
| AI | [How does a chatbot come up with its answers?](lessons/ai/how-chatbots-come-up-with-answers.html) | Write with a chatbot that has read twelve sentences |
| Robotics | [How do robots sense the world?](lessons/robotics/how-robots-sense-the-world.html) | Drive a robot across a dark room |

## Project status

Plainfuture is just getting started. The homepage and the first four lessons are ready:

- [x] Homepage
- [x] Quantum computing lesson
- [x] Cybersecurity lesson
- [x] AI lesson
- [x] Robotics lesson

## Project layout

```text
plainfuture/
├── index.html               Homepage
├── css/styles.css           Colors, type and layout for every page
├── js/
│   ├── home.js              Homepage sentences, expert and plain versions
│   ├── quiz.js              "Check yourself" questions in every lesson
│   └── qubit.js, phishing.js, chatbot.js, robot.js
│                            One activity each
├── images/                  Illustrations and site icon
├── fonts/                   Fonts and their licenses
└── lessons/
    ├── quantum-computing/
    ├── cybersecurity/
    ├── ai/
    ├── robotics/
    └── _template/           Starting point for a new lesson
```

## View the site locally

1. Click **Code → Download ZIP** on the repository page.
2. Extract the downloaded ZIP file.
3. Open `index.html` in your browser.

No build tools or dependencies are required.

## Publish the site with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then save.

The site will appear at `https://v-nguyenqc.github.io/plainfuture/` after a few minutes.

## Add a lesson

1. Copy `lessons/_template/lesson.html` into the folder for its subject and name the file after the question it answers.
2. Follow the note at the top of the page's main section to set the subject color and menu link.
3. Write the short answer first, then replace the example sections, questions and sources.
4. Add a link to the new lesson from `index.html`.

Keep each lesson to one question and about five minutes. Explain every expert word where it first appears, and link to the sources you used.

## Contributing

Contributions are welcome. You can help by:

- Writing or improving beginner-friendly lessons
- Checking examples and explanations for accuracy
- Improving readability and accessibility
- Finding and fixing typos or broken links

To contribute, open an issue or submit a pull request that describes the change and the page it affects.

## Feedback

Found a mistake or a confusing explanation? Please open an issue and include:

- The page or section that needs improvement
- What you found unclear or inaccurate
- Any suggested correction or example

## Fonts

Plainfuture uses [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next) and [STIX Two Text](https://github.com/stipub/stixfonts), both under the SIL Open Font License. The license texts are in `fonts/`.
