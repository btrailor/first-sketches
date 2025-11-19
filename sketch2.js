function setup() {
  createCanvas(400, 400); // Create 400x400 pixel canvas
  background(220); // Gray background (0=black, 255=white)
}

// draw() runs repeatedly (60 times per second by default)
function draw() {
  fill(60, 350, 50, 50); // Code here runs continuously
  rect(mouseX, mouseY, 50, 50); // Draw circle at mouse position
}
