📌 Fetch Users API — JavaScript Project

A simple web application that fetches user data from a public REST API using the JavaScript Fetch API and displays it cleanly on the webpage.
This project also includes error handling, reload functionality, and smooth animations.

🚀 Features

✔ Fetches user data from a public API
✔ Displays user name, email, and address
✔ Smooth fade-in animations for user cards
✔ Responsive grid layout for all screen sizes
✔ Reload button to refetch data
✔ Error handling for network failures
✔ Clean, modern UI with CSS styling

🌐 API Used

Data is fetched from:
➡ https://jsonplaceholder.typicode.com/users

This API provides fake user details including:

⬤ Name

⬤ Email

⬤ Address

⬤ Phone

⬤ Company info

📁 Project Structure
/TASK7
│── index.html
│── style.css
│── script.js
│── README.md

🛠 Technologies Used

⬤ HTML5

⬤ CSS3

⬤ JavaScript (ES6)

⬤ Fetch API

📜 How It Works
1️⃣ Fetch API Request
fetch("https://jsonplaceholder.typicode.com/users")

2️⃣ Convert to JSON
const users = await response.json();

3️⃣ Display Each User

Users are shown inside .user-card elements with animations.

4️⃣ Error Handling

If Internet is off or API fails:

Failed to load data. Check internet connection.

5️⃣ Reload Button

Fetches fresh data when clicked.

🎨 UI Enhancements

Smooth fade-in animations using CSS @keyframes

Staggered card animations using animation-delay

Mobile-friendly responsive design

Grid layout adapts to any device width

▶️ How to Run the Project

Download or clone the repository

git clone https://github.com/tanmaydari/Task7.git

Open the project folder.

Double-click index.html to open it in the browser.

Done! 🚀

No backend or installation required.

👨‍💻 Author

Tanmay Dari
JavaScript Projects • Web Development Learner