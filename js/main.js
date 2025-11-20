const loadBtn = document.getElementById("load");
const postsBox = document.getElementById("posts");
const toTop = document.getElementById("toTop");

toTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });



let allPosts = [];
let index = 0;
let limit = 25;

fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json())
    .then(data => {
        allPosts = data;
        renderPosts();
    });


function renderPosts() {
    const next = allPosts.slice(index, index + limit);

    next.forEach(post => {
        const div = document.createElement("div");
        div.className = "p-4 bg-slate-600 rounded";

        div.innerHTML = `
            <p class="text-yellow-300 font-bold">ID: ${post.id}</p>
            <h2 class="text-xl font-bold">${post.title}</h2>
            <p class="text-sm mt-1">${post.body}</p>
        `;

        postsBox.appendChild(div);
    });

    index += limit;

    if (index >= allPosts.length) {
        loadBtn.disabled = true;
        loadBtn.innerText = "No more posts";
        loadBtn.classList.add("bg-gray-600");
    }
}


loadBtn.onclick = () => {
    renderPosts();
};
