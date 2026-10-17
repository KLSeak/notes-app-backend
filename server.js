require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "").split(",").map((s) => s.trim());
console.log("Allowed origins:", allowedOrigins);
app.use(cors({ origin: allowedOrigins, credentials: true }));

app.use(express.json({ limit: "5mb" })); // note content JSON can be large

app.use("/api/notes", require("./routes/notes"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/folders", require("./routes/folders"));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));