function setup() {
  createCanvas(1000, 1000);
  background(186, 155, 201);
  
// back hair
fill(100, 60, 30);
ellipse(486, 568, 552, 713);

// neck
fill(198, 156, 109)
rect(429, 633, 125, 165)

// shoulders
noStroke();
fill(198, 156, 109)
ellipse(490, 918, 557, 324);

// head
stroke(0);
fill(198, 156, 109)
ellipse(492, 455, 397, 411);

//shirt
noStroke();
fill(230, 154, 170)
triangle(370, 771, 243, 1000, 492, 1000);
triangle(590, 766, 471, 1000, 753, 1000);

// left eye white
fill(230, 230, 230)
ellipse(406, 453, 117, 80);
    
// right eye white
fill(230, 230, 230)
ellipse(570, 455, 117, 80); 

// left pupil
fill(66, 33, 11)
ellipse(438, 448, 37, 37);

// right pupil
fill(66, 33, 11)
ellipse(603, 448, 37, 37);

//nose
noStroke();
fill(184, 124, 94)
triangle(495, 506, 475, 534, 515, 534)

//mole
fill(44, 33, 11)
ellipse(570, 520, 6, 6)

// left blush
fill(184, 124, 94)
ellipse(373, 523, 57, 35);

// right blush
fill(184, 124, 94)
ellipse(612, 523, 57, 35);

// lip tint
fill(198, 119, 102)
ellipse(495, 580, 110, 62);

//lip line
noFill();
stroke(0);
strokeWeight(2); 
bezier(
  420, 571,              
  (420 + 494) / 2, 584,  
  (420 + 494) / 2, 584,  
  494, 571               
  );
bezier(
  494, 571,              
  (494 + 570) / 2, 584, 
  (494 + 570) / 2, 584,  
  570, 568               
  );
  
// bangs
noStroke();
fill(100, 60, 30); 
ellipse(490, 300, 290, 136);
triangle(670, 331, 536, 261, 536, 401)
triangle(408, 403, 513, 283, 564, 372)
triangle(471, 342, 316, 300, 305, 461)
}
