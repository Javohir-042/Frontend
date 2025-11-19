const usersBody = document.querySelector("#users-table tbody");
const postsBody = document.querySelector("#posts-table tbody");

async function loadUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();

    users.forEach(u => {
        usersBody.innerHTML += `
      <tr>
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.username}</td>
        <td>${u.email}</td>
        <td>${u.address.street}</td>
        <td>${u.address.suite}</td>
        <td>${u.address.city}</td>
        <td>${u.address.zipcode}</td>
        <td>${u.address.geo.lat}</td>
        <td>${u.address.geo.lng}</td>
        <td>${u.phone}</td>
        <td>${u.website}</td>
        <td>${u.company.name}</td>
        <td>${u.company.catchPhrase}</td>
        <td>${u.company.bs}</td>
      </tr>
    `;
    });
}


async function loadPosts() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();

    posts.forEach(p => {
        postsBody.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.userId}</td>
        <td>${p.title}</td>
        <td>${p.body}</td>
      </tr>
    `;
    });
}

loadUsers();
loadPosts();
