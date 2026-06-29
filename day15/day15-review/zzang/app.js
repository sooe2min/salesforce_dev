const API = "http://localhost:3001/friends";
const grid = document.querySelector("#grid");

async function loadFriends(query = "") {
  // 빈칸 ①: 내 백엔드에서 친구 목록 받아오기 (조회 = 기본 요청)
  try {
    const rest = await fetch(API + query);
    const friends = await rest.json();
    render(friends);
  } catch (err) {
    console.error(err);
  }
}

function render(friends) {
  let html = "";
  for (let i = 0; i < friends.length; i++) {
    const f = friends[i];
    html =
      html +
      `
      <div class="card">
        <img src="${f.image}" alt="${f.name}">
         <h3><a href="detail.html?id=${f.id}">${f.name}</a></h3>
        <p>나이: ${f.age}</p>
        <p>성격: ${f.personality}</p>
        <p>${f.description}</p>
        <button onclick="removeFriend('${f.id}')">삭제</button>
        <button onclick="toggleFavorite('${f.id}', ${f.favorite})">
          ${f.favorite ? "★" : "☆"}
        </button>
      </div>`;
  }

  grid.innerHTML = html;
}

loadFriends();

const form = document.querySelector("#addForm");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // 폼 기본 동작(새로고침) 막기

  const newFriend = {
    name: document.querySelector("#nameInput").value,
    age: document.querySelector("#ageInput").value,
    personality: document.querySelector("#personalityInput").value,
    description: document.querySelector("#descInput").value,
    image: document.querySelector("#imageInput").value,
    favorite: false,
  };

  fetch(API, {
    method: "POST", // 빈칸 ①: 새로 만드는 요청
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newFriend), // 빈칸 ②: 서버에 보낼 데이터
  })
    .then((res) => res.json())
    .then(() => {
      form.reset(); // 입력칸 비우기
      loadFriends(); // 목록을 다시 불러와 화면 갱신
    })
    .catch((err) => console.error(err));
});

function removeFriend(id) {
  fetch(`${API}/${id}`, {
    // 빈칸 ①: 지울 친구를 가리키는 주소
    method: "DELETE", // 빈칸 ②: 삭제 요청
  })
    .then(() => loadFriends()) // 지운 뒤 목록 다시 불러오기
    .catch((err) => console.error(err));
}

const searchBtn = document.querySelector("#searchBtn");

searchBtn.addEventListener("click", function () {
  const keyword = document.querySelector("#searchInput").value;

  // 빈칸 ①: 이름에 keyword가 든 친구만 불러오는 주소
  fetch(`${API}?name_like=${keyword}`)
    .then((res) => res.json()) // 빈칸 ②: 응답 풀기 (조회와 같음)
    .then((friends) => render(friends))
    .catch((err) => console.error(err));
});

document.querySelector("#groupFilter").addEventListener("change", function (e) {
  const value = e.target.value;
  loadFriends(value ? `?group=${value}` : "");
});

async function toggleFavorite(id, current) {
  try {
    await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favorite: !current }), // 빈칸 ①: 지금 값의 반대로
    });
    loadFriends(); // 바뀐 ★/☆를 화면에 반영
  } catch (err) {
    console.error(err);
  }
}

function sortBy(field) {
  loadFriends(`?_sort=${field}`); // 빈칸 ①: field 기준 정렬
}

function showFavorites() {
  loadFriends("?favorite=true");
}
