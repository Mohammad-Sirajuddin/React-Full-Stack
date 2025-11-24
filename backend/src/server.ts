import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import partsRoutes from "./routes/partRoutes";
import path from "path";


const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use(cors());
// Auth routes
app.use("/", authRoutes);

// CAD Parts routes
app.use("/api/parts", partsRoutes);

// Serve pages
app.get("/signin", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "SignIn", "Signin.html"));
});

app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "SignUp", "Signup.html"));
});

app.get("/home", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "Homepage", "index.html"));
});

app.listen(3000, () => console.log("Server running on port 3000"));
