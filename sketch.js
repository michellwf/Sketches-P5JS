var snowflakes = [];
var snowfls2 = [];
var fft;
var img;
var img2;
var Light = [];
var taxix = -800;
var isPlaying = true;

function preload() {
  img = loadImage("snowflake.png");
  img2 = loadImage("christmas.png");
  mySound = loadSound("NEWYORK.mp3");
  font = loadFont("CLAUSTEN.TTF");
}

function setup() {
  createCanvas(750, 600);
  colorMode(HSB, 360, 100, 100, 100);
  angleMode(DEGREES);

  for (var i = 0; i < 50; i++) {
    Light[i] = new Lights();
  }

  
  fft = new p5.FFT();
  mySound.setVolume(0.5);
  mySound.loop();
  
}


function draw() {
  noStroke();
  background(213, 47, 44, 100);

  //floor
  push();
  rectMode(CENTER);
  fill(203, 6, 97, 100);
  rect(500, 580, 1000, 150);
  pop();

  push();

  push();
  for (var b = 0; b < 10; b++) {
    fill(216, 60, 27, random(30, 50));
    rect(100 * b + 30, height / 2 - 80, 80, random(210, 280));
  }
  pop();

  push();
  for (var r = 0; r < 10; r++) {
    fill(216, 60, 27, random(30, 100));
    rect(100 * r, height / 2 - 45, 50, 250);
  }
  pop();

  push();
  for (var t = 0; t < 3; t++) {
    fill(192, 24, 85, 100);
    rect(335 * t, height / 2 + 15, 100, 190);
  }
  pop();

  lines(400, 80);
  lines(10, 50);
  lines(682, 50);

  building5(-20, 0);

  //building 1
  rockefeller(110, 80);

  //building 2
  empire(-150, 50);

  //tree
  tree(100, 30);

  //building 3
  building3(235, 0);

  //snow
  if (random(1) < 0.5) {
    snowflakes.push(new Snow());
  }

  translate(width / 2, 0);

  for (let i = 0; i < snowflakes.length; i++) {
    snowflakes[i].update();
    snowflakes[i].display();

    if (snowflakes[i].done() == true) {
      snowflakes.splice(i, 1);
    }
  } //END OF SNOW

  //taxi
  push();
  taxi(taxix, 180);
  taxix += 3;
  if (taxix > 350) {
    taxix = -800;
  }
  pop();

  //star//
  push();
  fill(33, 65, 95, 100);
  star(-22, 220, 8, 10, 5);
  pop();

  //LIGHTS
  for (var i = 0; i < 50; i++) {
    Light[i].update();
    Light[i].display();
  }

  // Get amplitude spectrum
  var spectrum = fft.analyze(mySound);
  var amp = fft.getEnergy(400, 2600);

  //////SNOWFLAKE ON MOUSE PRESSED
  for (let i = snowfls2.length - 1; i >= 0; i--) {
    snowfls2[i].move();
    snowfls2[i].display(amp);

    if (snowfls2[i].y > height) {
      snowfls2.splice(i, 1);
    }
  }

  //MESSAGE
  image(img2, -245, 30, 500, 125);

  push();
  fill(348,92,70,100);
  textSize(17);
  textFont(font)
  text("Click anywhere and Let it Snow", -140, 560);
  text("Press A to stop/play the music", -135, 580);
  pop();
}

//functions //FUNCTIONS

function keyPressed() {
  if (key === 'A' || key === 'a') { // Check if the "A" key is pressed
    if (isPlaying) {
      mySound.pause(); // Pause the sound
    } else {
      mySound.play(); // Resume playing
    }
    isPlaying = !isPlaying; // Toggle the state
  }
}

function mousePressed() {
  var mySnowflake = new Snowfl(mouseX, mouseY, img);
  snowfls2.push(mySnowflake); // Add it to the array
}

function building5(x, y) {
  push();
  translate(x, y);
  push();
  rectMode(CENTER);
  fill(56, 7, 100, 100);
  rect(width / 2 - 255, height / 2 + 80, 110, 250);
  ellipse(width / 2 - 255, height / 2 - 35, 110);
  fill(33, 58, 77, 100);
  translate(85, 40);
  for (var s = 0; s < 5; s++) {
    rect(18 * s, height / 2 + 20, 12, 30, 10);
    rect(18 * s, height / 2 - 45, 11, 50);
    rect(18 * s, height / 2 + 80, 8, 50);
  }
  pop();
  pop();
}

function lines(x, y) {
  push();
  translate(x, y);
  fill(66, 20, 97, 100);
  stroke(255);
  strokeWeight(3);
  for (var n = 0; n < 5; n++) rect(18 * n, height / 2 - 45, 8, 160);
  pop();
}

function taxi(x, y) {
  push();

  translate(x, y);

  push();
  fill(39, 64, 99, 100);
  rect(width / 2, height / 2, 150, 50, 15);
  rect(width / 2 + 30, height / 2 - 40, 80, 50, 10);
  fill(186, 21, 91, 100);
  rect(width / 2 + 45, height / 2 - 30, 50, 20);
  fill(0);
  push();
  translate(35, 45);
  ellipse(width / 2, height / 2, 40);
  fill(194, 0, 78, 100);
  ellipse(width / 2, height / 2, 20);
  pop();

  push();
  translate(115, 45);
  ellipse(width / 2, height / 2, 40);
  fill(194, 0, 78, 100);
  ellipse(width / 2, height / 2, 20);
  pop();
  pop();

  push();
  fill(0);
  for (var q = 0; q < 6; q++) {
    rect(20 * q + 400, height / 2 + 10, 10);
  }
  pop();

  push();
  fill(0);
  for (var e = 0; e < 6; e++) {
    rect(20 * e + 390, height / 2 + 20, 10);
  }
  pop();
  pop();
}

function building3(x, y) {
  push();
  translate(x, y);
  push();
  fill(25, 13, 96, 100);
  rectMode(CENTER);
  rect(width / 2, height / 2 + 90, 130, 230);
  translate(width / 2 - 65, height / 2 - 64);
  beginShape();
  vertex(0, 39);
  vertex(130, 0);
  vertex(130, 39);
  endShape();
  pop();

  push();
  translate(-5, 280);
  for (var l = 0; l < 9; l++) {
    fill(19, 27, 89, 100);
    if (l % 2 == 0) {
      rect(width / 2 - 50, (height / 24) * l, 10, 15);
      rect(width / 2 + 25, (height / 24) * l, 10, 15);
    }
    fill(33, 58, 77, 100);
    rect(width / 2 - 25, (height / 24) * l, 10);
    rect(width / 2, (height / 24) * l, 10);
    rect(width / 2 + 50, (height / 24) * l, 10);
  }
  pop();
  pop();
}

function tree(x, y) {
  translate(x, y);
  noStroke();
  fill(168, 57, 75, 100);
  trian(150, 300, 176, 110, 219);
  trian(170, 270, 176 - 34, 110 - 23, 219 - 42);
  trian(190, 240, 176 - 68, 110 - 46, 219 - 84);
  trian(209, 220, 176 - 102, 110 - 65, 219 - 126);
  pop();
}

function trian(x, y, z, w, h) {
  push();
  translate(x, y);
  beginShape();
  vertex(0, z);
  vertex(w, 0);
  vertex(h, z);
  endShape();
  pop();
}

function rockefeller(x, y) {
  push();
  translate(x, y);
  rectMode(CENTER);
  fill(9, 31, 98, 100);
  rect(width / 2, height / 2, 90, 250);
  rect(width / 2, height / 2 - 100, 40, 150);
  rect(width / 2 + 40, height / 2 + 50, 40, 150);
  rect(width / 2 - 40, height / 2 + 50, 40, 150);
  rect(width / 2 - 40, height / 2, 25, 150);
  rect(width / 2 + 40, height / 2, 25, 150);
  translate(0, 190);
  for (var w = 0; w < 9; w++) {
    fill(255);
    rect(width / 2, (height / 22) * w, 10);
    rect(width / 2 + 30, (height / 22) * w, 10);
    rect(width / 2 - 30, (height / 22) * w, 10);
  }
  pop();
}

function empire(x, y) {
  push();

  translate(x, y);
  noStroke();

  push();
  fill(350, 19, 95, 100);
  rectMode(CENTER);
  rect(width / 2, height / 2, 90, 310);
  rect(width / 2, height / 2 - 150, 60, 50);
  rect(width / 2, height / 2 - 180, 30, 25);
  rect(width / 2, height / 2 - 180, 10, 80);
  translate(0, 160);
  for (var w = 0; w < 11; w++) {
    fill(255);
    rect(width / 2, (height / 22) * w, 10);
    rect(width / 2 + 30, (height / 22) * w, 10);
    rect(width / 2 - 30, (height / 22) * w, 10);
  }
  pop();

  push();
  fill(341, 35, 94, 100);
  rectMode(CENTER);
  rect(width / 2 + 40, height / 2 + 30, 40, 250);
  rect(width / 2 + 50, height / 2 + 55, 40, 200);
  rect(width / 2 - 40, height / 2 + 30, 40, 250);
  rect(width / 2 - 50, height / 2 + 55, 40, 200);
  fill(255);
  rect(width / 2 - 55, height / 2 + 55, 5, 150);
  rect(width / 2 - 43, height / 2 + 30, 5, 200);
  rect(width / 2 - 33, height / 2 + 30, 5, 200);
  rect(width / 2 + 55, height / 2 + 55, 5, 150);
  rect(width / 2 + 43, height / 2 + 30, 5, 200);
  rect(width / 2 + 33, height / 2 + 30, 5, 200);
  pop();

  pop();
}

function star(x, y, d, points, innerPoints) {
  push();
  translate(x, y);
  beginShape();
  for (var n = 0; n < points; n++) {
    var posNegVal;
    if (n % 2 == 1) posNegVal = d * innerPoints;
    else posNegVal = d;
    var vertexX = sin(radians(n * (20626.5 / points))) * (d + posNegVal);
    var vertexY = cos(radians(n * (20626.5 / points))) * (d + posNegVal);
    vertex(vertexX, vertexY);
  }
  endShape();
  pop();
}

//class

class Snowfl {
  constructor(x, y, img) {
    this.x = x - 400;
    this.y = y - 100;
    this.img = img;
    this.size = random(20, 100);
    this.speed = random(1, 3);
  }

  move() {
    this.y += this.speed;
  }

  display(amp) {
    var scaleFactor = map(amp, 0, 255, 0.5, 2);
    var newSize = this.size * scaleFactor;
    image(this.img, this.x, this.y, newSize, newSize);
  }
}
