const express = require("express");
const app = express();
const db = require("./models");

// Middleware
app.use(express.json());

// Sync database
db.sequelize.sync({ force: false }) // set to true to drop and recreate tables
  .then(() => {
    console.log("Database synced.");
  })
  .catch(err => {
    console.log("Failed to sync DB: " + err.message);
  });

// Routes
app.use("/api/users", require("./routes/user.routes"));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
