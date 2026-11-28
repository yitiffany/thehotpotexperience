
var ballx = 300;
var bally = 300;
var ballSize = 70;
var score = 0;
var gameState = "begin";
var img1, img2, img3, img4, img5, img6, img7;

function preload() {
  img1 = loadImage('soupbase.png');
  img2 = loadImage('soupbaseone.png');
  img3 = loadImage('soupbasetwo.png');
  img4 = loadImage('soupbasethree.png');
  img5 = loadImage('meat.png');
  img6 = loadImage('lettuce.png');
  img7 = loadImage('egg.png');
}

function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);
  textSize(20);
  textFont('Papyrus');
  textStyle(BOLD);
  fill(255,228,0);
} // end of setup

function draw() {

  if (gameState == "begin") {
    background(img1);
    beginGame();
  }

  if (gameState == "L1") {
    background(img1);
    levelOne();
  }

  if (gameState == "L2") {
    background(img2);
    levelTwo();
  }

  if (gameState == "L3") {
    background(img3);
    levelThree();
  }

  if (gameState == "END") {
    background(img4);
    endGame();
  }

  if (gameState != "begin" && gameState != "END") {
    textSize(20);
    text("Score: " + score, width/2, 40);
  }

} // end of draw

function beginGame() {
  fill(255,228,0);
  textSize(42);
  text("The Hotpot Experience", width/2, height/2 - 50);

  textSize(25);
  text("Click anywhere to start!", width/2, height/2 + 30);
} // end of begin game

function mousePressed() {
  if (gameState == "begin") {
    gameState = "L1";
  }
} // end of mouse pressed

function levelOne() {
  textSize(20);
  text("Collect the Meat!", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    score = score + 1;
  }

  if (score > 5) {
    gameState = "L2";
  }

  image(img5, ballx - 35, bally - 35, 70, 70);
  line(ballx, bally, mouseX, mouseY);
} // end of level 1

function levelTwo() {
  textSize(20);
  text("Collect the Lettuce!", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    score = score + 1;
  }

  if (score > 10) {
    gameState = "L3";
  }

  image(img6, ballx - 35, bally - 35, 70, 70);
} // end of level 2

function levelThree() {
  textSize(20);
  text("Collect the Egg!", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    score = score + 1;
    ballSize = ballSize - 5;
  }

  if (score > 15) {
    gameState = "END";
  }

  image(img7, ballx - ballSize/2, bally - ballSize/2, ballSize, ballSize);
} // end of level 3

function endGame() {
  fill(255,228,0);
  textSize(40);
  text("Time to enjoy hotpot!", width/2, height/2);

  textSize(25);
  text("Reload the page to try again!", width/2, height/2 + 50);
} // end of game
