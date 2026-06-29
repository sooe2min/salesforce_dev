const API = "http://localhost:3001/destinations";
const MY_BUDGET = 200;

async function loadDestinations(query = "") {
  try {
    const res = await fetch(API + query);
    const data = await res.json();
    render(data);

    console.log(data, query);
  } catch (error) {
    console.error(error);
  }
}

loadDestinations();

function render(data) {
  const grid = document.getElementById("grid");
  let status = document.getElementById("status");
  let destinationsLength = data.length;
  let totalBudget = 0;
  let favoritsTotalBuget = 0;

  for (let i = 0; i < destinationsLength; i++) {
    const destination = data[i];
    totalBudget += +destination.budget;
  }
  let avgBudget = Math.round(totalBudget / destinationsLength);

  for (let i = 0; i < destinationsLength; i++) {
    const destination = data[i];
    if (destination.favorite) {
      favoritsTotalBuget += +destination.budget;
    }
  }
  let avgFavoritBudget = Math.round(favoritsTotalBuget / destinationsLength);
  status.innerHTML = `
    후보 ${destinationsLength}곳 · 평균 예산 ${avgBudget}만원 · 찜한 곳 합계 ${favoritsTotalBuget}/${MY_BUDGET}만원`;

  if (favoritsTotalBuget > MY_BUDGET) {
    status.innerHTML += `<div class="over">(예산 초과)</div>`;
  }

  grid.innerHTML = "";
  for (let i = 0; i < data.length; i++) {
    // console.log(data[i]);
    const destination = data[i];
    let html = "";
    html += `
      <div class="card">
      <h3><a href="detail.html?id=${destination.id}">${destination.name}</a></h3>
      <p>${destination.region} · ${destination.type}</p>
      <p>예산 ${destination.budget}만원</p>
      <p>${destination.activity}</p>
      <button class="fav" onclick="toggleFavorite(${destination.id}, ${destination.favorite})">${destination.favorite ? "★" : "☆"}</button>
      <button class="del" onclick="removeDestination(${destination.id})">삭제</button>
      </div>
      `;

    grid.innerHTML += html;
  }
}

const form = document.getElementById("addForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const form = document.getElementById("addForm");
  const nameInput = document.getElementById("nameInput");
  const regionInput = document.getElementById("regionInput");
  const typeInput = document.getElementById("typeInput");
  const budgetInput = document.getElementById("budgetInput");
  const activityInput = document.getElementById("activityInput");

  const body = {
    name: nameInput.value,
    region: regionInput.value,
    type: typeInput.value,
    budget: +budgetInput.value,
    activity: activityInput.value,
    favorite: false,
  };

  fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  })
    .then((res) => {
      form.reset();
      loadDestinations();
    })
    .catch((error) => {
      console.error(error);
    });
});

function removeDestination(id) {
  if (!confirm("정말 삭제할까요?")) return;
  fetch(`${API}/${id}`, {
    method: "DELETE",
  })
    .then(() => {
      loadDestinations();
    })
    .catch((error) => {
      console.error(error);
    });
}

function sortBy() {
  loadDestinations(`?_sort=budget`);
}

function showFavorites() {
  loadDestinations(`?favorite=true`);
}

async function toggleFavorite(id, current) {
  try {
    const res = await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        favorite: !current,
      }),
    });
    loadDestinations();
  } catch (error) {
    console.error(error);
  }
}

document.getElementById("budgetBtn").addEventListener("click", function () {
  const budgetMaxInput = document.getElementById("budgetMax");
  const budgetMax = budgetMaxInput.value;
  loadDestinations(`?budget_lte=${budgetMax}`);
});
