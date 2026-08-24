/* ------------------------------------------------------------------
   POOKALAM #2 - marigold ring border (orange/yellow/red-white daisy)
   + 8-petal paisley "eye" flower center in maroon/orange/yellow
-------------------------------------------------------------------*/

let SIZE = 700;
let CX, CY;

const ORANGE   = '#e8871e';
const YELLOW   = '#f2c11c';
const GOLD     = '#f7d247';
const RED      = '#c21f2c';
const WHITE    = '#f7f4ea';
const MAROON   = '#7a1620';
const DKMAROON = '#5c0f18';
const GREEN    = '#2e3d1f';

function setup() {
  createCanvas(SIZE, SIZE);
  CX = SIZE / 2; CY = SIZE / 2;
  angleMode(DEGREES);
  noStroke();
  noLoop();
}

function draw() {
  background('#8a7a6a');
  push();
  translate(CX, CY);

  drawPetalRing(340, 300, ORANGE, 60);   // outer marigold ring
  drawPetalRing(300, 262, YELLOW, 56);   // second marigold ring
  drawDaisyRoseRing(262, 40);            // red rose + white daisy ring
  drawSolidRing(228, 0, GREEN);          // thin green base peeking under flowers
  drawPetalRing(224, 178, ORANGE, 44);   // inner marigold ring
  drawPetalRing(180, 60, YELLOW, 0);     // solid-ish yellow bed behind center motif

  drawCenterFlower();

  pop();
}

// ---------- helpers ----------------------------------------------

function drawSolidRing(rOuter, rInner, col) {
  fill(col);
  beginShape();
  for (let a = 0; a <= 360; a += 5) vertex(rOuter * cos(a), rOuter * sin(a));
  endShape(CLOSE);
}

// a ring made of overlapping little "pom-pom" circles (marigold look)
function drawPetalRing(rOuter, rInner, col, n) {
  let rMid = (rOuter + rInner) / 2;
  let puffR = (rOuter - rInner) / 2 * 1.15;
  if (n === 0) {
    // solid filled disc (used as a flat colour bed)
    fill(col);
    beginShape();
    for (let a = 0; a <= 360; a += 5) vertex(rOuter * cos(a), rOuter * sin(a));
    endShape(CLOSE);
    return;
  }
  let shade = lerpColor(color(col), color(0), 0.12);
  for (let i = 0; i < n; i++) {
    let a = i * (360 / n);
    let x = rMid * cos(a);
    let y = rMid * sin(a);
    fill(i % 2 === 0 ? col : shade);
    circle(x, y, puffR * 2);
  }
}

// alternating red rose / white daisy ring
function drawDaisyRoseRing(rMid, n) {
  for (let i = 0; i < n; i++) {
    let a = i * (360 / n);
    let x = rMid * cos(a);
    let y = rMid * sin(a);
    push();
    translate(x, y);
    rotate(a);
    if (i % 2 === 0) {
      drawRose(15);
    } else {
      drawDaisy(15);
    }
    pop();
  }
}

function drawRose(r) {
  fill(RED);
  circle(0, 0, r * 2.1);
  fill(lerpColor(color(RED), color(0), 0.25));
  circle(0, 0, r * 1.1);
}

function drawDaisy(r) {
  fill(WHITE);
  for (let a = 0; a < 360; a += 45) {
    push();
    rotate(a);
    ellipse(0, -r * 0.65, r * 0.7, r * 1.3);
    pop();
  }
  fill(GOLD);
  circle(0, 0, r * 0.8);
}

// ---------- center 8-petal paisley flower --------------------------

function drawCenterFlower() {
  for (let i = 0; i < 8; i++) {
    push();
    rotate(i * 45);
    drawPaisleyPetal();
    pop();
  }
  // yellow center circle with maroon ring
  fill(MAROON);
  circle(0, 0, 78);
  fill(GOLD);
  circle(0, 0, 62);
}

// one pointed "leaf/paisley" petal with a maroon outline band,
// an orange swirl fill, and an inner spiral scroll
function drawPaisleyPetal() {
  let len = 168;   // tip distance from center
  let wid = 62;    // half-width of petal

  // outer maroon petal (pointed leaf / ogee shape)
  fill(MAROON);
  drawLeafShape(34, wid, len);

  // inner orange petal (slightly smaller, same shape)
  let len2 = len - 20, wid2 = wid - 16;
  fill(ORANGE);
  drawLeafShape(30, wid2, len2);

  // maroon paisley swirl scrolls
  drawScroll(-1, len2);
  drawScroll(1, len2);
}

// draws a symmetric pointed leaf shape using manually-sampled
// bezier curves (avoids bezierVertex, which differs across p5 versions)
function drawLeafShape(baseY, wid, len) {
  let steps = 20;
  beginShape();
  vertex(0, -baseY);
  // right side curve: (0,-baseY) -> control(wid*0.55,-baseY) -> control(wid,-len*0.45) -> (0,-len)
  for (let i = 1; i <= steps; i++) {
    let t = i / steps;
    let x = bezierPoint(0, wid * 0.55, wid, 0, t);
    let y = bezierPoint(-baseY, -baseY, -len * 0.45, -len, t);
    vertex(x, y);
  }
  // left side curve: (0,-len) -> control(-wid,-len*0.45) -> control(-wid*0.55,-baseY) -> (0,-baseY)
  for (let i = 1; i <= steps; i++) {
    let t = i / steps;
    let x = bezierPoint(0, -wid, -wid * 0.55, 0, t);
    let y = bezierPoint(-len, -len * 0.45, -baseY, -baseY, t);
    vertex(x, y);
  }
  endShape(CLOSE);
}
function drawScroll(dir, len2) {
  push();
  translate(0, -len2 * 0.62);
  fill(MAROON);
  beginShape();
  let steps = 40;
  for (let i = 0; i <= steps; i++) {
    let t = i / steps;
    let ang = t * 300;
    let r = 6 + t * 20;
    let x = dir * r * cos(ang) * 0.55 + dir * 14;
    let y = r * sin(ang) * 0.55;
    vertex(x, y);
  }
  for (let i = steps; i >= 0; i--) {
    let t = i / steps;
    let ang = t * 300;
    let r = (6 + t * 20) * 0.45;
    let x = dir * r * cos(ang) * 0.55 + dir * 14;
    let y = r * sin(ang) * 0.55;
    vertex(x, y);
  }
  endShape(CLOSE);
  pop();
}