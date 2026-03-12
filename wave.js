//this is a wave class, it will draw a single wave line across the screen
class Wave {
  // Constructor with parameters for amplitude, frequency, yBase, color, and strokeWeight
  //The amplitude is the height of the wave
  //The frequency is how often peaks and troughs occur - how far we move across the noise function for each point of the wave
  //The yBase is the y position of the wave
  //The color is the color of the wave.
  //The strokeWeight is the thickness of the wave line.
  constructor(amplitude, frequency, yBase, color, strokeWeight) {
    this.amplitude = amplitude; // Height of the wave
    this.frequency = frequency; // How often peaks and troughs occur
    this.yBase = yBase; // Base line of the wave
    this.offset = 0 // Initial offset for Perlin noise
    this.color = color; // Color of the wave
    this.strokeWeight = strokeWeight; // Thickness of the wave line
  }

  // Method to display the wave
  display() {
    noFill();
    //set the colour
    stroke(this.color);
    //set the stroke weight (different for each class instance)
    strokeWeight(this.strokeWeight);
    // Begin the shape
    beginShape();
    // xoff is the offset for Perlin noise - inside each class instance
    //as we move across the screen we increment xoff by the frequency
    //this will generate different wave patterns for each wave
    //To do this we start our wave noise sampling with the class instances offset
    let xoff = this.offset;
    //Now we move across the screen, left to right in steps of 10 pixels
    for (let x = 0; x <= width; x += 10) {
      //Every 10 pixels we sample the noise function
      let waveHeight = map(noise(xoff), 0, 1, -this.amplitude, this.amplitude);
      //We draw a vertex at the x position and the yBase position + the wave height
      vertex(x, this.yBase + waveHeight);
      //we are still inside the for loop, so we increment xoff by the frequency
      //Increasing xoff here means the next wave point will be sampled from a different part of the noise function
      xoff += this.frequency;
    }
    //now we reached the edge of the screen we end the shape
    endShape();
    //Now we increment the class instances offset, ready for the next frame
    this.offset += 0.005; // Smaller increment for smoother animation
  }

}