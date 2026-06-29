let point = 5;
const pointView = document.querySelector("#point");

function addPoint() {
  point = point + 1;
  pointView.textContent = point;
}

addPoint();
addPoint();
addPoint();
