const API = "http://localhost:3001/activities";
const grid = document.querySelector("#grid");
const status = document.querySelector("#status");
let totalFans = 0;
let grades = "";

function LoadActivities() {
  fetch(API)
    .then((res) => res.json())
    .then((activities) => render(activities))
    .catch((err) => console.error(err));
}

function render(activities) {
  let html = "";
  for (let i = 0; i < activities.length; i++) {
    const a = activities[i];

    totalFans += a.fans;
    if (totalFans >= 1000) {
      grades = "탑스타";
    } else if (totalFans >= 500) {
      grades = "라이징 스타";
    } else if (totalFans >= 200) {
      grades = "신인 아이돌";
    } else {
      grades = "연습생";
    }
    status.innerHTML = `누적 팬 ${totalFans}명 · 등급: ${grades}`;

    html =
      html +
      `
      <div class="card">
        <p>${a.type}</p>
        <h3>${a.title}</h3>
        <p class="fans">+${a.fans} 팬</p>
        <button onclick="removeActivity('${a.id}')">삭제</button>
      </div>
    `;

    grid.innerHTML = html;
  }
}

LoadActivities();

const form = document.querySelector("#addForm");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // 폼 기본 동작(새로고침) 막기

  const newActivity = {
    type: document.querySelector("#typeInput").value,
    title: document.querySelector("#titleInput").value,
    fans: +document.querySelector("#fansInput").value,
  };

  fetch(API, {
    method: "POST", // 빈칸 ①: 새로 만드는 요청
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newActivity), // 빈칸 ②: 서버에 보낼 데이터
  })
    .then((res) => res.json())
    .then(() => {
      form.reset(); // 입력칸 비우기
      LoadActivities(); // 목록을 다시 불러와 화면 갱신
    })
    .catch((err) => console.error(err));
});

function removeActivity(id) {
  if (!confirm("정말 삭제할까요?")) return;
  fetch(`${API}/${id}`, {
    method: "DELETE",
  })
    .then(() => LoadActivities())
    .catch((err) => console.error(err));
}
