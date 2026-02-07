# 📚 Book List App (HTML, CSS, JavaScript)

A simple web application to add, display, and delete books using pure HTML, CSS, and JavaScript.
This project is beginner-friendly and helps you understand DOM manipulation and basic CRUD operations on the frontend.

# 🚀 Features

➕ Add a new book (Title, Author, ISBN)

📃 Display books in a list/table

❌ Delete a book from the list

⚡ Instant UI updates using JavaScript

🎨 Clean and simple UI using CSS

# 💻 No backend required

🛠️ Technologies Used

HTML – Structure of the app

CSS – Styling and layout

JavaScript – Logic, DOM manipulation, and events

# 📂 Project Structure
book-list-app/
│
├── index.html
├── style.css
├── script.js
└── README.md

# 📌 How It Works

User enters Book Title, Author, and ISBN

Clicks the Add Book button

Book is displayed in the list below

Clicking Delete removes the book from the list

# ▶️ How to Run the Project

Download or clone this repository

Open index.html in any modern browser

Start adding and deleting books 🚀



🧩 Sample JavaScript Logic (Delete Book)
bookList.addEventListener("click", function(e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.parentElement.remove();
  }
});


# 👩‍💻 Ideal For

Beginners learning JavaScript

College mini-projects

Frontend practice

Hackathon quick demos

# 📄 License

This project is open-source and free to use for learning purposes.

# Author
# TAMILARASI G
