/* Robot demo. The room is a grid of 12 by 8 squares.
   Laser light stops at solid things but passes through glass. Touch finds both. */
(function () {
  const SVG = "http://www.w3.org/2000/svg";
  const SIZE = 50, COLS = 12, ROWS = 8;
  const START = { x: 1, y: 3 }, DOCK = { x: 10, y: 3 };
  const things = [
    { name: "Sofa", x: 3, y: 0, w: 3, h: 1 },
    { name: "Table", x: 3, y: 5, w: 2, h: 2 },
    { name: "Plant", x: 9, y: 6, w: 1, h: 1 },
    { name: "Shelf", x: 10, y: 0, w: 2, h: 1 },
    { name: "Glass", x: 7, y: 2, w: 1, h: 4, glass: true }
  ];

  const room = document.getElementById("room");
  const layers = {};
  ["things", "rays", "dots", "bumps"].forEach(function (id) { layers[id] = document.getElementById(id); });
  const robotShape = document.getElementById("robot");
  const status = document.getElementById("robot-status");
  const lights = document.getElementById("lights");
  let robot, moves, knocks, seen, bumped, lit = false;

  function shape(type, attributes, parent) {
    const el = document.createElementNS(SVG, type);
    Object.entries(attributes).forEach(function (a) { el.setAttribute(a[0], a[1]); });
    parent.append(el);
    return el;
  }
  function thingAt(x, y) {
    return things.find(function (t) { return x >= t.x && x < t.x + t.w && y >= t.y && y < t.y + t.h; });
  }
  function outside(x, y) { return x < 0 || y < 0 || x >= COLS || y >= ROWS; }
  function sensors() { return document.querySelector('input[name="sensors"]:checked').value; }
  function hasLaser() { return sensors() !== "touch"; }
  function hasTouch() { return sensors() !== "laser"; }

  function scan() {
    layers.rays.replaceChildren();
    if (!hasLaser()) return;
    const cx = robot.x + 0.5, cy = robot.y + 0.5;
    for (let degrees = 0; degrees < 360; degrees += 5) {
      const dx = Math.cos(degrees * Math.PI / 180), dy = Math.sin(degrees * Math.PI / 180);
      let far = 0, x = cx, y = cy;
      while (true) {
        far += 0.02;
        const nx = cx + dx * far, ny = cy + dy * far;
        const thing = thingAt(nx, ny);
        if (outside(nx, ny) || (thing && !thing.glass)) break;
        x = nx; y = ny;
      }
      const px = (x * SIZE).toFixed(1), py = (y * SIZE).toFixed(1);
      shape("line", { class: "ray", x1: cx * SIZE, y1: cy * SIZE, x2: px, y2: py }, layers.rays);
      const key = Math.round(x * 8) + "," + Math.round(y * 8);
      if (!seen.has(key)) {
        seen.add(key);
        shape("circle", { class: "dot", cx: px, cy: py, r: 3.5 }, layers.dots);
      }
    }
  }

  function markBump(dx, dy) {
    const key = robot.x + "," + robot.y + "," + dx + "," + dy;
    if (bumped.has(key)) return;
    bumped.add(key);
    const x = (robot.x + 0.5 + dx * 0.5) * SIZE, y = (robot.y + 0.5 + dy * 0.5) * SIZE;
    shape("line", { class: "bump", x1: x - dy * 17, y1: y - dx * 17, x2: x + dy * 17, y2: y + dx * 17 }, layers.bumps);
  }

  function place() {
    robotShape.setAttribute("transform", "translate(" + (robot.x + 0.5) * SIZE + " " + (robot.y + 0.5) * SIZE + ")");
  }

  function move(dx, dy) {
    const x = robot.x + dx, y = robot.y + dy;
    const thing = thingAt(x + 0.5, y + 0.5);
    moves += 1;
    if (outside(x, y) || thing) {
      knocks += 1;
      if (hasTouch()) {
        markBump(dx, dy);
        status.textContent = thing && thing.glass && hasLaser()
          ? "Bump. The laser says this way is clear, but touch says something is here. Together, they've found the glass."
          : "Bump. The touch sensor marks something here.";
      } else {
        status.textContent = thing && thing.glass
          ? "The wheels turn but the robot goes nowhere. The laser says the way is clear. With no sense of touch, the robot can't tell what's wrong."
          : "The robot is stuck against something the laser can already see.";
      }
      return;
    }
    robot = { x: x, y: y };
    place();
    scan();
    if (x === DOCK.x && y === DOCK.y) {
      status.textContent = "Docked in " + moves + " moves, with " + (knocks === 1 ? "1 bump" : knocks + " bumps") + ". Turn on the lights to compare the room with what the robot worked out.";
    } else {
      status.textContent = hasLaser()
        ? "The laser swept the room again and added what it saw to the map."
        : "Clear so far. With only touch, the robot knows nothing about what's ahead.";
    }
  }

  function reset() {
    robot = { x: START.x, y: START.y };
    moves = 0; knocks = 0; seen = new Set(); bumped = new Set();
    layers.dots.replaceChildren();
    layers.bumps.replaceChildren();
    place();
    scan();
    status.textContent = hasLaser()
      ? "The laser has already drawn part of the room. Drive the robot to its charger on the right."
      : "The robot can only feel. Drive it to its charger on the right.";
  }

  things.forEach(function (t) {
    const inset = t.glass ? 17 : 3;
    shape("rect", {
      class: t.glass ? "glass" : "thing",
      x: t.x * SIZE + inset, y: t.y * SIZE + 3, width: t.w * SIZE - inset * 2, height: t.h * SIZE - 6
    }, layers.things);
    const label = shape("text", {
      class: "thing-name" + (t.glass ? " glass-name" : ""),
      x: (t.x + t.w / 2) * SIZE, y: t.glass ? t.y * SIZE - 8 : (t.y + t.h / 2) * SIZE + 6
    }, layers.things);
    label.textContent = t.name;
  });

  const steps = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  document.querySelectorAll("[data-move]").forEach(function (button) {
    button.addEventListener("click", function () { move(...steps[button.dataset.move]); });
  });
  room.addEventListener("keydown", function (event) {
    const step = steps[event.key.replace("Arrow", "").toLowerCase()];
    if (!step || event.key.indexOf("Arrow") !== 0) return;
    event.preventDefault();
    move(...step);
  });
  document.querySelectorAll('input[name="sensors"]').forEach(function (input) { input.addEventListener("change", reset); });
  document.getElementById("restart").addEventListener("click", reset);
  lights.addEventListener("click", function () {
    lit = !lit;
    room.classList.toggle("lit", lit);
    lights.textContent = lit ? "Turn off the lights" : "Turn on the lights";
  });

  reset();
})();
