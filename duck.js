class Duck {
  constructor() {
    this.x = width / 2;
    this.y = height / 2;
    this.bodyWidth = 60; // body width
    this.bodyHeight = 30; // body height
    this.headSize = 25; // head diameter
    this.xOffset = random(1000); // move in x direction
    this.yOffset = random(1000); // move in y direction
  }

  update() {
    // Perlin noise to refresh position
    this.x = map(noise(this.xOffset), 0, 1, 0, width);
    this.y = map(noise(this.yOffset), 0, 1, height / 2, height);
    this.xOffset += 0.005;
    this.yOffset += 0.005;
  }

  display() {
    // duck body
    fill(255, 212, 0);
    noStroke();
    arc(this.x, this.y, this.bodyWidth, this.bodyHeight, 0, PI);

    // duck head
    fill(255, 212, 0);
    ellipse(this.x - this.bodyWidth / 2 + this.headSize / 2, this.y - this.bodyHeight / 2, this.headSize, this.headSize);

    // duck eye
    fill(0);
    ellipse(this.x - this.bodyWidth / 2 + this.headSize / 2 + 5, this.y - this.bodyHeight / 2 - 5, this.headSize / 5, this.headSize / 5);

    // duck mouth
    fill(255, 0, 0);
    ellipse(
      this.x - this.bodyWidth / 2 + 2, //  let close to head
      this.y - this.bodyHeight / 2,
      10, // width
      5  // height
    );
  }
}
