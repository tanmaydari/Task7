const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUsers() {
  userContainer.innerHTML = "<h3>Loading...</h3>";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const users = await response.json();
    displayUsers(users);
  } 
  catch (error) {
    userContainer.innerHTML = `
      <h3 style="color:red;">Failed to load data. Check internet connection.</h3>
    `;
    console.error("Error:", error);
  }
}

function displayUsers(users) {
  userContainer.innerHTML = "";

  users.forEach((user, index) => {
    const card = document.createElement("div");
    card.classList.add("user-card");

    // ⭐ Stagger animation delay for smoother fade-in
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
      <h2>${user.name}</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;

    userContainer.appendChild(card);
  });
}

reloadBtn.addEventListener("click", fetchUsers);

// Fetch users on page load
fetchUsers();
