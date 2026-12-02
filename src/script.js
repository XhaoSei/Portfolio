const logo = document.querySelector(".logo");
let x = 0, y = 0, targetX = 0, targetY = 0;

addEventListener("pointermove", (e) => {
  targetX = (e.clientX / innerWidth - 0.5) * 20;
  targetY = (e.clientY / innerHeight - 0.5) * 20;
});

function move() {
  x += (targetX - x) * 0.05;
  y += (targetY - y) * 0.05;
  logo.style.translate = `${x}px ${y}px`;
  requestAnimationFrame(move);
}

move();