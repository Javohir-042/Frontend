const usersCardsContainer = document.querySelector("#users-cards");
const postsCardsContainer = document.querySelector("#posts-cards");

// Card yaratish function
function createCard(content) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = content;
    return card;
}

// Users API
async function loadUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();

    users.forEach(u => {
        const content = `
      <h3>${u.name} (ID: ${u.id})</h3>
      <p><span class="section-title">Username:</span> ${u.username}</p>
      <p><span class="section-title">Email:</span> ${u.email}</p>
      <p><span class="section-title">Phone:</span> ${u.phone}</p>
      <p><span class="section-title">Website:</span> ${u.website}</p>
      <p><span class="section-title">Company:</span> ${u.company.name}</p>
      <p><span class="section-title">CatchPhrase:</span> ${u.company.catchPhrase}</p>
      <p><span class="section-title">BS:</span> ${u.company.bs}</p>
      <p><span class="section-title">Address:</span> ${u.address.street}, ${u.address.suite}, ${u.address.city}, ${u.address.zipcode}</p>
      <p><span class="section-title">Geo:</span> Lat: ${u.address.geo.lat}, Lng: ${u.address.geo.lng}</p>
    `;
        usersCardsContainer.appendChild(createCard(content));
    });
}

// Posts API
async function loadPosts() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();

    posts.forEach(p => {
        const content = `
      <h4>${p.title} (ID: ${p.id})</h4>
      <p>${p.body}</p>
      <small>User ID: ${p.userId}</small>
    `;
        postsCardsContainer.appendChild(createCard(content));
    });
}

// Ishga tushurish
loadUsers();
loadPosts();
