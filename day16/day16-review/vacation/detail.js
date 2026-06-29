const API = "http://localhost:3001/destinations";
const MY_BUDGET = 200;
const box = document.getElementById("detail");

async function loadDetail() {
  try {
    const id = new URLSearchParams(location.search).get("id");
    const res = await fetch(`${API}/${id}`);
    const c = await res.json();

    console.log(c.activity);
    box.innerHTML = `
      <h2>${c.name}</h2>
      <img src="${c.image}" alt="${c.name}">
      <p>지역: ${c.region}</p>
      <p>종류: ${c.type}</p>
      <p>예산: ${c.budget}만원</p>
      <p>추천활동: ${c.activity}</p>
      <p>가고싶어요: ${c.favorite ? "★ 찜함" : "X"}</p>

      <h3>정보 수정</h3>
      <label for="budgetEdit">예산</label>
      <input id="budgetEdit" value="${c.budget}"> 
      <label for="activityEdit">추천활동</label>
      <input id="activityEdit" value="${c.activity}">
      <button id="saveBtn">수정 완료</button>
      `;

    document
      .querySelector("#saveBtn")
      .addEventListener("click", async function () {
        const updated = {
          budget: document.querySelector("#budgetEdit").value,
          activity: document.querySelector("#activityEdit").value,
        };

        try {
          await fetch(`${API}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated),
          });
          alert("수정되었어요!");
        } catch (err) {
          console.error(err);
        }
      });
  } catch (error) {
    console.error(error);
  }
}

loadDetail();
