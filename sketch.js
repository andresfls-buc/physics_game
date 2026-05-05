let obj1, obj2;
let running = false;

function setup() {
  createCanvas(600, 200);
}

function draw() {
  background(220);

  if (!obj1 || !obj2) return;

  if (running) {
    obj1.x += obj1.v;
    obj2.x += obj2.v;

    // Detect collision
    let distance = abs(obj1.x - obj2.x);

    // prevent objects from overlapping
    if (distance <= obj1.r + obj2.r) {
      let overlap = obj1.r + obj2.r - distance;

      if (overlap > 0) {
        obj1.x -= overlap / 2;
        obj2.x += overlap / 2;
      }
      collide();
      running = false;
    }
  }

  // Draw objects
  fill("blue");
  circle(obj1.x, 120, obj1.r * 2);

  fill("red");
  circle(obj2.x, 120, obj2.r * 2);
}

function startSimulation() {
  let m1 = parseFloat(document.getElementById("m1").value);
  let v1 = parseFloat(document.getElementById("v1").value);

  let m2 = parseFloat(document.getElementById("m2").value);
  let v2 = parseFloat(document.getElementById("v2").value);

  obj1 = { x: 100, v: v1, m: m1, r: 20 };
  obj2 = { x: 400, v: v2, m: m2, r: 20 };

  running = true;
}

function collide() {
  let v1 = obj1.v;
  let v2 = obj2.v;
  let m1 = obj1.m;
  let m2 = obj2.m;

  let newV1 = ((m1 - m2) / (m1 + m2)) * v1 + ((2 * m2) / (m1 + m2)) * v2;
  let newV2 = ((m2 - m1) / (m1 + m2)) * v2 + ((2 * m1) / (m1 + m2)) * v1;

  obj1.v = newV1;
  obj2.v = newV2;

  running = true; // continue motion after collision
}
