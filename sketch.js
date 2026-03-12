// Array to store multiple waves
let waves = [];

// Number of waves to create
let numWaves = 15;

//duck array
let ducks = [];

//duck number
let numDucks = 20;

function setup() {
  // Create the canvas filling the window
  createCanvas(windowWidth, windowHeight);
  // Create multiple waves with varying properties
  for (let i = 0; i < numWaves; i++) {
    //We are moving down the screen as we set the yBase for each new wave
    let yBase = i * height / numWaves;
    //As we move down the screen i gets bigger and so does the amplitude
    let amplitude = 20 + i * 10;
    //As we move down the screen the waves get darker by increasing the alpha value of the colour
    let waveColor = color(0, 0, 255, 20 + i * 10);
    //As we move down the screen the waves get heavier by increasing the stroke weight
    let strokeW = 1 + i;
    waves.push(new Wave(amplitude, random(0.01, 0.02), yBase, waveColor, strokeW));


    // original duck
    for (let i = 0; i < numDucks; i++) {
      ducks.push(new Duck());
    }

    background(255, 192, 203);



  }
}

function draw() {
  // Set the background color to an ocean blue
  background(255, 150, 203);
  // Update all waves
  for (let i = 0; i < waves.length; i++) {
    waves[i].display();
  }
  // show all ducks
  ducks.forEach(duck => {
    duck.update();
    duck.display();
  });
}
