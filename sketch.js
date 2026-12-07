function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
}

function draw() {
  background(100);
  orbitControl(); 

  // Pencahayaan
  ambientLight(64);                         
  directionalLight(255, 150, 255, 0.5, 0.8, -1); 

  // Material: teal logam mengkilap (setara color 0x0d9488, roughness 0.2, metalness 0.8)
  noStroke();
  fill(117, 178, 240);
  specularMaterial(255);
  shininess(20);
  metalness(80);

  // Torus parametrik: radius 0.15 dan tube 0.05 (skala x500), 100 x 16 segmen
  rotateX(frameCount * 0.01);
  rotateY(frameCount * 0.015);
  torus(75, 25, 100, 16);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}