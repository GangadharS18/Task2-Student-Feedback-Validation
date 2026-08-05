const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
const feedbackList = [];

// Read form data
app.use(express.urlencoded({ extended: true }));

// Serve CSS files
app.use(express.static(path.join(__dirname, "public")));

// Set EJS as the view engine
app.set("view engine", "ejs");

// Home page
app.get("/", (req, res) => {
  res.render("index");
});

// Handle form submission
app.post("/submit", (req, res) => {
  const { name, email, phone, department, message } = req.body;

  const namePattern = /^[A-Za-z ]+$/;
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
  const phonePattern = /^[0-9]{10}$/;

  if (
    !namePattern.test(name) ||
    !emailPattern.test(email) ||
    !phonePattern.test(phone) ||
    !department ||
    message.trim().length < 15
  ) {
    return res.send("Invalid input. Please go back and enter valid details.");
  }

  feedbackList.push({
    name,
    email,
    phone,
    department,
    message,
  });

  res.render("success", {
    name,
    email,
    phone,
    department,
    message,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
