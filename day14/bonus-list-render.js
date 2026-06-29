let flowers = [
  { name: "장미", icon: "🌹", point: 5 },
  { name: "튤립", icon: "🌷", point: 3 },
  { name: "해바라기", icon: "🌻", point: 8 },
  { name: "데이지", icon: "🌼", point: 4 },
];

let listView = document.querySelector("#flower-list");
let html = "";
for (let i = 0; i < flowers.length; i++) {
  html += `<li> ${flowers[i].name} ${flowers[i].icon} - ${flowers[i].point}점 </li>`;
}

listView.innerHTML = html;
