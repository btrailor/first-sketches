function setup() {
  createCanvas(400, 400);
  background(220);
}

function draw() {
  // Don't clear background - creates trails
  fill(random(255), random(255), random(255)); //random color
  rect(mouseX, mouseY, 50, 50);
}
