const usersBox = document.getElementById("users");
const toggleBtn = document.getElementById("toggle");

let isGrid = false;
let users = [];

fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
        users = data;
        renderUsers();
    });


function renderUsers() {
    usersBox.innerHTML = "";

    users.forEach(user => {
        const card = document.createElement("div");
        card.className =
            "bg-slate-700 p-4 rounded min-w-[250px] border border-slate-600";

        card.innerHTML = `
        <h2 class="text-xl font-bold">${user.name}</h2>
        <p class="mt-1 text-sm">Email: ${user.email}</p>
        <p class="text-sm">City: ${user.address.city}</p>
    `;

        usersBox.appendChild(card);
    });
}


toggleBtn.onclick = () => {
    isGrid = !isGrid;

    if (isGrid) {
        usersBox.className = `
      grid grid-cols-3 gap-5 transition-all duration-300
    `;
        toggleBtn.innerText = "Switch to Line View";
    } else {
        usersBox.className = `
      flex gap-4 overflow-x-auto whitespace-nowrap transition-all duration-300
    `;
        toggleBtn.innerText = "Switch to Grid View";
    }
};
