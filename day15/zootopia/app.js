const API = "http://localhost:3001/characters";
const grid = document.querySelector("#grid");

async function loadCharacters(query = "") {
  // 빈칸 ①: 내 백엔드에서 캐릭터 목록을 받아오기 (조회 = 기본 요청)
  grid.innerHTML = '<p class="message">불러오는 중...</p>'; // 추가: 응답이 오기 전 빈 화면 대신 안내

  try {
    const res = await fetch(API + query);
    const data = await res.json();

    render(data);
  } catch (err) {
    grid.innerHTML =
      '<p class="message">불러오기에 실패했어요. 백엔드가 켜져 있는지 확인해 주세요.</p>';
    console.error(err);
  }
}

function render(characters) {
  let html = "";
  for (let i = 0; i < characters.length; i++) {
    const c = characters[i];

    html =
      html +
      `
      <div class="card">
        <img src=".${c.image}" alt="${c.name}">
        <h3><a href="detail.html?id=${c.id}">${c.name}</a></h3>
        <p>종: ${c.species}</p>
        <p>직업: ${c.job}</p>
        <p>${c.description}</p>
        <button onclick="removeCharacter('${c.id}')">삭제</button>
        <button class="fav" onclick="toggleFavorite('${c.id}', ${c.favorite})">
            ${c.favorite ? "★" : "☆"}
        </button> 
      </div>`;
  }
  grid.innerHTML = html;

  // let totalFavorites = 0;
  // for (let i = 0; i < characters.length; i++) {
  //   const c = characters[i];
  //   if (c.favorite) {
  //     totalFavorites += characters[i].favorite;
  //   }
  // }
  // document.querySelector("#count").innerHTML = `즐겨찾기 ${totalFavorites}명`;
}

loadCharacters();

async function showStats() {
  try {
    const res = await fetch(API);
    const list = await res.json();
    const total = list.length;

    let rabbit = 0;
    let fav = 0;
    let species = {};
    let jobs = {};
    for (let i = 0; i < list.length; i++) {
      // 빈칸 ①: 종이 "토끼"인 경우 rabbit을 1 늘리기
      if (list[i].species === "토끼") {
        rabbit = rabbit + 1;
      }
      // 빈칸 ②: 즐겨찾기(favorite가 true)인 경우 fav를 1 늘리기
      if (list[i].favorite) {
        fav = fav + 1;
      }

      if (species[list[i].species]) {
        species[list[i].species] += 1;
      } else {
        species[list[i].species] = 1;
      }

      if (jobs[list[i].job]) {
        jobs[list[i].job] += 1;
      } else {
        jobs[list[i].job] = 1;
      }
    }

    const statsEl = document.querySelector("#stats");
    statsEl.innerHTML = `전체 ${total}마리 · 토끼 ${rabbit} · 즐겨찾기 ${fav}`;

    let maxSpecies = "";
    let maxSpciesCount = 0;
    for (const key in species) {
      if (species[key] > maxSpciesCount) {
        maxSpciesCount = species[key];
        maxSpecies = key;
      }
    }
    statsEl.innerHTML += ` | 가장 많은 종: ${maxSpecies} | `;

    for (const key in jobs) {
      statsEl.innerHTML += `${key} ${jobs[key]} · `;
    }
  } catch (err) {
    console.error(err);
  }
}

showStats(); // 처음에 한 번 요약 그리기

const form = document.querySelector("#addForm");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // 폼 기본 동작(새로고침) 막기
  grid.innerHTML = '<p class="message">저장 중...</p>';

  const newCharacter = {
    name: document.querySelector("#nameInput").value,
    species: document.querySelector("#speciesInput").value,
    job: document.querySelector("#jobInput").value,
    description: document.querySelector("#descInput").value,
    image: document.querySelector("#imageInput").value,
  };

  fetch(API, {
    method: "POST", // 빈칸 ①: 새로 만드는 요청
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newCharacter), // 빈칸 ②: 서버에 보낼 데이터
  })
    .then((res) => res.json())
    .then(() => {
      form.reset(); // 입력칸 비우기
      loadCharacters(); // 목록을 다시 불러와 화면 갱신
    })
    .catch((err) => console.error(err));
});

function removeCharacter(id) {
  if (!confirm("정말 삭제할까요?")) return;
  fetch(`${API}/${id}`, {
    // 빈칸 ①: 지울 캐릭터를 가리키는 주소
    method: "DELETE", // 빈칸 ②: 삭제 요청
  })
    .then(() => loadCharacters()) // 지운 뒤 목록 다시 불러오기
    .catch((err) => console.error(err));
}

async function toggleFavorite(id, current) {
  try {
    await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favorite: !current }), // 빈칸 ①: 지금 값의 반대로 (참은 거짓, 거짓은 참)
    });
    loadCharacters(); // 바뀐 ★/☆를 화면에 반영
  } catch (err) {
    console.error(err);
  }
}

function sortBy(field) {
  loadCharacters(`?_sort=${field}`); // 빈칸 ②: field 기준 정렬
}

function showFavorites() {
  loadCharacters("?favorite=true");
}

// 종 필터: 고르면 그 종만
document
  .querySelector("#speciesFilter")
  .addEventListener("change", function (e) {
    const value = e.target.value;
    // 빈칸 ①: 종이 value인 것만 (값 없으면 전체)
    loadCharacters(value ? `?species=${value}` : "");
  });

document.querySelector("#jobFilter").addEventListener("change", function (e) {
  const value = e.target.value;
  loadCharacters(value ? `?job=${value}` : "");
});

// 이름 검색: 입력한 글자가 든 이름만
document.querySelector("#searchBtn").addEventListener("click", function () {
  const keyword = document.querySelector("#searchInput").value;
  // 빈칸 ②: 이름에 keyword가 든 것만
  loadCharacters(`?name_like=${keyword}`);
});
