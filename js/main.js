
// save the canvas for dimensions, and its 2d context for drawing to it
var canvas, canvasContext;

// p1 instance of carClass
var p1 = new carClass();
var p2 = new carClass();

window.onload = function() {
  canvas = document.getElementById('gameCanvas');
  canvasContext = canvas.getContext('2d');
  
  loadImages(); ////
}

function loadingDoneSoStartGame() { ////
  // these next few lines set up our game logic and render to happen 30 times per second
  var framesPerSecond = 30;
  setInterval(function() {
      moveEverything();
      drawEverything();
    }, 1000/framesPerSecond);
  
	p2.carInit(car2Pic, "Red Car");
	p1.carInit(carPic, "Blue Car");    
  initInput();  
} ////

  
function moveEverything() {
  p1.carMove();
  p2.carMove();
}

function drawEverything() {
  // draw the tracks
  drawTracks();
  // draw the car
  p1.carDraw();
  p2.carDraw();
}



