const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 8);
  req.db.query(
    "INSERT INTO users SET ?",
    { name, email, password: hashedPassword },
    (error) => {
      if (error) {
        console.log(error);
        return res.send("User already exists");
      }
      res.redirect("/login");
    }
  );
});

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  req.db.query( 
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (error, results) => {
      if (!results || results.length === 0) {
        return res.send("User not found");
      }

      const isMatch = await bcrypt.compare(password, results[0].password);
      if (!isMatch) {
        return res.send("Wrong password");
      }
      res.redirect("/dashboard");

      //res.send("Login successful");
    }
  );
});

module.exports = router;
