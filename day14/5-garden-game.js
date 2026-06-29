let point = 0;
const pointView = document.querySelector("#point");
const garden = document.querySelector("#garden");

function showPoint() {
  pointView.textContent = point;
}

document.querySelector("#water").addEventListener("click", function () {
  point = point + 1;
  showPoint();
});

document.querySelector("#sun").addEventListener("click", () => {
  point += 2;
  showPoint();
});

document.querySelector("#plant").addEventListener("click", () => {
  if (point >= 5) {
    point -= 5;
    garden.textContent = garden.textContent + "🌱";
    showPoint();
  } else {
    alert("포인트가 부족해요. 물과 햇빛을 주세요.");
  }
});

document.querySelector("#tree").addEventListener("click", () => {
  if (point >= 10) {
    point -= 10;
    garden.textContent = garden.textContent + "🌳";
    showPoint();
  } else {
    alert("포인트가 부족해요. 물과 햇빛을 주세요.");
  }
});
