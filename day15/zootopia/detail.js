// 주소(detail.html?id=3)에서 id 값만 꺼내기
const params = new URLSearchParams(location.search);
const id = params.get("id");
const box = document.querySelector("#detail");

async function loadDetail() {
  try {
    // 빈칸 ①: 그 id의 캐릭터 한 명만 받기
    const res = await fetch(`http://localhost:3001/characters/${id}`);
    const c = await res.json();
    box.innerHTML = `
      <h2>${c.name}</h2>
      <img src=".${c.image}" alt="${c.name}">
      <p>종: ${c.species}</p>
      <p>직업: ${c.job}</p>
      <p>고향: ${c.hometown}</p>
      <p>나이: ${c.age}</p>
      <p>성격: ${c.personality}</p>
      <p>${c.description}</p>
      
      <h3>정보 수정</h3>
      <label for="jobEdit">종</label>
      <input id="speciesEdit" value="${c.species}">
      <label for="jobEdit">직업</label>
      <input id="jobEdit" value="${c.job}">
      <label for="descEdit">설명</label>
      <input id="descEdit" value="${c.description}">
      <button id="saveBtn">수정 완료</button>`;

    document
      .querySelector("#saveBtn")
      .addEventListener("click", async function () {
        const updated = {
          species: document.querySelector("#speciesEdit").value,
          job: document.querySelector("#jobEdit").value,
          description: document.querySelector("#descEdit").value,
        };

        try {
          await fetch(`http://localhost:3001/characters/${id}`, {
            method: "PATCH", // 빈칸 ①: 일부만 수정하는 요청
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
