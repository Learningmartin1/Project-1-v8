
let hero = {
x: 40,
y:  30,
diam: 50,
speed: 3,
movement: "none",
 display: function() {
    circle(this.x, this.y, this.diam);

     if (this.movement === "right") this.x += this.speed;
    else if (this.movement === "left") this.x -= this.speed;
    if (this.movement === "up") this.y -= this.speed;
    else if (this.movement === "down") this.y += this.speed;
    this.x = constrain(this.x, this.diam / 2, width - this.diam / 2);
    this.y = constrain(this.y, this.diam / 2, height - this.diam / 2);
  }
};


function drawStar(cx, cy, points, outerRadius, innerRadius) {
  beginShape();
  for (let i = 0; i < points * 2; i++) {
    let angle = PI / points * i;
    let r = (i % 2 === 0) ? outerRadius : innerRadius;
    vertex(cx + cos(angle) * r, cy + sin(angle) * r);
  }
  endShape(CLOSE);
}



let item = {
  x: 300,
  y: 100,
  diam: 40,
  display: function() {
    fill('#FFD700');
    noStroke();
    drawStar(this.x, this.y, 7, this.diam * 0.5, this.diam * 0.25);
  }
};

let score = 0;
let stars = [];

function setup() {
  createCanvas(500, 500);
  for (let i = 0; i < 5; i++) {
    stars.push({
      x: random(20, width - 20),
      y: random(20, height - 20),
      diam: 40,
      display: function() {
        fill('#FFD700');
        noStroke();
        drawStar(this.x, this.y, 7, this.diam * 0.5, this.diam * 0.25);
      }
    });
  }
}


function draw() {
  background(220);
  stars.forEach(s => s.display());
  checkCatch();

noStroke ()
 fill ('blue');
hero.display ();
if (keyIsPressed) {
  if (keyCode === RIGHT_ARROW) hero.movement = "right";
  else if (keyCode === LEFT_ARROW) hero.movement = "left";
  else if (keyCode === UP_ARROW) hero.movement = "up";
  else if (keyCode === DOWN_ARROW) hero.movement = "down";


}

 
 item.display ();
 checkCatch();



}


function keyReleased () {
hero.movement = "none";

}

function checkCatch() {
  for (let i = stars.length - 1; i >= 0; i--) {
    let d = dist(hero.x, hero.y, stars[i].x, stars[i].y);
    if (d < (hero.diam + stars[i].diam) / 2) {
      score++;
      // respawn or remove
      stars[i].x = random(20, width - 20);
      stars[i].y = random(20, height - 20);
    }
  }
}