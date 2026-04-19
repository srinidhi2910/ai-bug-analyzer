require("dotenv").config({ path: "./.env" });

const express= require("express");
const path = require("path");
const app = express();
const bugRoutes = require("./routes/bugRoutes");
const connectDB = require("./config/db");
// connectDB();
// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/", bugRoutes);
// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// Static files
app.use(express.static("public"));
// Routes
app.get("/", (req, res) => {
  res.render("index");
});


// Start server
const startServer = async () => {
  await connectDB(); 

  app.listen(8080, () => {
    console.log("server is listening to port 8080");
  });
};

startServer();