// const express = require("express");
// const cors = require("cors");

// app.use("/api", cartRoutes);
// const authRoutes = require("./routes/authRoutes");
// app.use("/api/auth", authRoutes);

// const app = express();
// const PORT = 8000;


// app.use(cors());
// app.use(express.json());

// // Root route
// app.get("/", (req, res) => {
//   res.status(200).json({
//     message: "🚀 MedSwift Backend is running successfully!",
//     apiDocs: {
//       medicines: "http://localhost:8000/api/medicines"
//     }
//   });
// });

// // Medicines API
// app.get("/api/medicines", (req, res) => {
//   res.status(200).json([
//     { id: 1, name: "Paracetamol", price: 30 },
//     { id: 2, name: "Cetirizine", price: 20 }
//   ]);
// });

// // Server start
// app.listen(PORT, () => {
//   console.log("=======================================");
//   console.log("🚀 MedSwift Backend Started Successfully");
//   console.log(`🌐 Server URL   : http://localhost:${PORT}`);
//   console.log(`💊 Medicines API: http://localhost:${PORT}/api/medicines`);
//   console.log("=======================================");
// });
const express = require("express");
const cors = require("cors");

// ✅ Initialize app FIRST
const app = express();
const PORT = 8000;

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Routes imports
const cartRoutes = require("./routes/cartRoutes");
const authRoutes = require("./routes/authRoutes");

// ✅ Routes usage
app.use("/api", cartRoutes);
app.use("/api/auth", authRoutes);

// ✅ Root route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "🚀 MedSwift Backend is running successfully!",
    apiDocs: {
      medicines: "http://localhost:8000/api/medicines",
    },
  });
});

// ✅ Medicines API
app.get("/api/medicines", (req, res) => {
  res.status(200).json([
    { id: 1, name: "Paracetamol", price: 30 },
    { id: 2, name: "Cetirizine", price: 20 },
  ]);
});

// ✅ Server start
app.listen(PORT, () => {
  console.log("=======================================");
  console.log("🚀 MedSwift Backend Started Successfully");
  console.log(`🌐 Server URL   : http://localhost:${PORT}`);
  console.log(`💊 Medicines API: http://localhost:${PORT}/api/medicines`);
  console.log("=======================================");
});