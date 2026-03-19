class Lights {
  constructor() {
    this.x=random(-80,50);
    this.y=random(280,500);
    this.size=2;
  this.color = random() > 0.66 
      ? random(0, 30) // Red
      : random() > 0.5 
        ? random(30, 60) // Yellow
        : random(300, 330); // Pink
    this.saturation=random(12,80);
  }
  update() {
    this.size = this.size+0.1;
    if (this.size >= 10) {
      this.size = 2; 
    }
  }
  display() {
    fill(this.color,this.saturation,90,100)
    ellipse(this.x,this.y,this.size)
  }
}