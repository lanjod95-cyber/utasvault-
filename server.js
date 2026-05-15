const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const path = require("path");

const app = express();

// حل CORS نهائي (يسمح لأي طلب)
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// User Model
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

const User = mongoose.model("User", UserSchema);

// Signup
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Email already exists" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Wrong password" });
    }

    res.json({
      success: true,
      name: user.name,
      email: user.email,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ================= Upload ================= */

// Multer setup
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Material Model
const MaterialSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  topic: String,
  type: String,
  filePath: String,
  uploadedBy: String,
  createdAt: { type: Date, default: Date.now },
});

const Material = mongoose.model("Material", MaterialSchema);

// Upload API
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const newMaterial = new Material({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      topic: req.body.topic,
      type: req.body.type,
      filePath: req.file.path,
    });

    await newMaterial.save();

    res.json({ message: "File uploaded successfully ✅" });

  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Upload failed ❌", error: err.message });
  }
});

/* ================= Database ================= */

const PORT = process.env.PORT || 8080;
const HOST = "0.0.0.0";

mongoose
  .connect("mongodb://Admin:Admin@ac-wkr8ici-shard-00-00.g0airsb.mongodb.net:27017,ac-wkr8ici-shard-00-01.g0airsb.mongodb.net:27017,ac-wkr8ici-shard-00-02.g0airsb.mongodb.net:27017/?ssl=true&replicaSet=atlas-nueml3-shard-0&authSource=admin&appName=UTASVaultMain")
  .then(() => {
    console.log(" MongoDB Connected Successfully");

    app.listen(PORT, HOST, () => {
      console.log(` Server running on http://${HOST}:${PORT}`);
    });

  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
  });

/* ================= API ================= */

// Get all materials
app.get("/materials", async (req, res) => {
  const materials = await Material.find();
  res.json(materials);
});

// Get by category + topic
app.get("/materials/:category/:topic", async (req, res) => {
  const { category, topic } = req.params;

  const materials = await Material.find({
    category,
    topic,
  });

  res.json(materials);
});

//  Search
app.get("/search", async (req, res) => {
  const q = req.query.q;

  const materials = await Material.find({
    title: { $regex: q, $options: "i" },
  });

  res.json(materials);
});

//  Exams
app.get("/exams", async (req, res) => {
  const exams = await Material.find({ type: "exam" });
  res.json(exams);
});

//  Error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ message: err.message || "Server error" });