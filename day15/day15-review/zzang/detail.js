// 주소(detail.html?id=3)에서 id 값만 꺼내기
const params = new URLSearchParams(location.search);
const id = params.get("id");
const box = document.querySelector("#detail");

async function loadDetail() {
  try {
    const res = await fetch(`http://localhost:3001/friends/${id}`); // 빈칸 ②: 그 id의 친구 한 명만 받기
    const f = await res.json(); // 빈칸 ③: 받은 응답 풀기
    box.innerHTML = `
      <h2>${f.name}</h2>
      <img src="${f.image}" alt="${f.name}">
      <p>나이: ${f.age}</p>
      <p>그룹: ${f.group}</p>
      <p>성격: ${f.personality}</p>
      <p>${f.description}</p>
      
      <h3>정보 수정</h3>
      <label for="personalityEdit">성격</label>
      <input id="personalityEdit" value="${f.personality}">
      <label for="descEdit">설명</label>
      <input id="descEdit" value="${f.description}">
      <button id="saveBtn">수정 완료</button>`;

    document
      .querySelector("#saveBtn")
      .addEventListener("click", async function () {
        const updated = {
          personality: document.querySelector("#personalityEdit").value,
          description: document.querySelector("#descEdit").value,
        };

        try {
          await fetch(`http://localhost:3001/friends/${id}`, {
            method: "PATCH", // 빈칸 ①: 일부만 고치는 요청
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated), // 빈칸 ②: 보낼 수정 데이터
          });
          alert("수정되었어요!");
        } catch (err) {
          console.error(err);
        }
      });
  } catch (err) {
    console.error(err);
  }
}
loadDetail();
