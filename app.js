const express = require("express");
const path = require("path");
const mysql = require("mysql");
const dotenv = require("dotenv");

dotenv.config({ path: "./.env" });

const app = express();

/* ======================
   DATABASE CONNECTION
====================== */
const db = mysql.createConnection({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE
});

db.connect((error) => {
  if (error) {
    console.log("Database connection error:", error);
  } else {
    console.log("MySQL connected successfully");
  }
});

/* ======================
   MIDDLEWARE
====================== */

// Body parser (for form data)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Static files
const publicDirectory = path.join(__dirname, "./public");
app.use(express.static(publicDirectory));

// View engine
app.set("view engine", "hbs");

// Make db available in routes
app.use((req, res, next) => {
  req.db = db;
  next();
});

/* ======================
   ROUTES
====================== */
app.use("/", require("./routes/pages"));
app.use("/auth", require("./routes/auth"));

/* ======================
   SERVER
====================== */
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
