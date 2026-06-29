let point = 0;
const pointView = document.querySelector("#point");
const waterButton = document.querySelector("#water");

document.querySelector("#water").addEventListener("click", () => {
  point += 1;
  showPoint();
});

document.querySelector("#sun").addEventListener("click", () => {
  point += 2;
  showPoint();
});

function showPoint() {
  pointView.textContent = point;
}
