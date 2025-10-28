function addPost() {
  const msg = document.getElementById("messageInput").value.trim();
  if (msg === "") {
    alert("Please write something!");
    return;
  }

  const feed = document.getElementById("feed");
  const post = document.createElement("div");
  post.className = "post";
  post.innerHTML = `
    <img src="https://i.pravatar.cc/50?u=${Math.random()}" alt="User">
    <div class="username">User${Math.floor(Math.random() * 100)}</div>
    <div class="text">${msg}</div>
  `;
  feed.prepend(post);

  document.getElementById("messageInput").value = "";
}
