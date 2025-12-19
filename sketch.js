let n = 0;
let c = 6; // base seed size
let rotationAngle = 0; // for slow rotation
let totalSeeds = 2000; // max seeds on screen

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  noStroke();
}

function draw() {
  background(20); // dark background
  translate(width / 2, height / 2); // center

  rotationAngle += 0.1; // slow rotation

  // Draw seeds
  for (let i = 0; i < n; i++) {
    let angle = i * 137.5 + rotationAngle; // golden angle + rotation
    let r = c * sqrt(i);
    let x = r * cos(angle);
    let y = r * sin(angle);

    // Hypnotic size pulsation
    let size = c * (0.5 + 0.5 * sin(i * 0.2 + frameCount * 0.05));

    // Color gradient effect
    let col = color(map(i, 0, totalSeeds, 50, 255), 200, 150 + 100 * sin(frameCount * 0.02 + i * 0.1), 220);
    fill(col);
    ellipse(x, y, size, size);
  }

  // Slowly increase n to grow spiral outward
  if (n < totalSeeds) {
    n += 2; // growth speed
  } else {
    // Once full, rotate indefinitely
    n = totalSeeds;
  }
}
