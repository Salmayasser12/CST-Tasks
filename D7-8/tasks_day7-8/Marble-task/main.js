var marbles = document.querySelectorAll("img");
var currentBall = 2;
var intervalTime = 1000;
var interval;

function moveMarble() {
  marbles[currentBall].src = "marble1.jpg";
  currentBall = (currentBall + 1) % marbles.length;
  marbles[currentBall].src = "marble3.jpg";
}

function startAnimation() {
  interval = setInterval(() => {
    moveMarble();
  
    if (intervalTime > 400) {
      clearInterval(interval);
      intervalTime -= 100;
      startAnimation();
    }
  }, intervalTime);
}

function stopAnimation() {
  clearInterval(interval);
}

marbles.forEach(marble => {
  marble.addEventListener("mouseover", stopAnimation);
  marble.addEventListener("mouseout", startAnimation);
});

startAnimation();
