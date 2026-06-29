let point = 0;
const pointView = document.querySelector("#point");
const garden = document.querySelector("#garden");
let flowerCount = 0; // 빈칸 ①

function showPoint() {
  pointView.textContent = point;
}

function showGarden() {
  let row = "";
  for (let i = 0; i < flowerCount; i++) {
    // 빈칸 ②③④
    row = row + "✿";
  }
  garden.textContent = row;
}

document.querySelector("#water").addEventListener("click", function () {
  point = point + 1;
  showPoint();
});

document.querySelector("#sun").addEventListener("click", function () {
  point = point + 2;
  showPoint();
});

document.querySelector("#auto").addEventListener("click", function () {
  point = point + 10;
  showPoint();
});

document.querySelector("#plant").addEventListener("click", function () {
  if (point >= 5) {
    point = point - 5;
    flowerCount = flowerCount + 1; // 빈칸 ⑤ (꽃 개수를 1 늘리기)
    showGarden(); // 빈칸 ⑥ (정원을 다시 그리는 함수 부르기)
    showPoint();
  } else {
    alert("포인트가 부족해요. 물과 햇빛을 더 주세요.");
  }
});
