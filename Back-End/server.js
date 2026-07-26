require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDb = require("./utilis/db");

const app = express();

// ROUTERS
const contactRouter = require("./routers/contact-router");
const commentRouter = require("./routers/comment-router");
const authRouter = require("./routers/auth-router");
const adminRouter = require("./routers/admin-router");
const serviceRouter = require("./routers/service-router");

// CORS
const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
  ],

  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],

  credentials: true,
};

app.use(cors(corsOptions));

// IMPORTANT FOR BASE64 IMAGE
app.use(express.json({ limit: "50mb" }));

app.use(
  express.urlencoded({
    limit: "50mb",
    extended: true,
  })
);

// ROUTES
app.use("/api", contactRouter);

app.use("/api/comment", commentRouter);

app.use("/api/auth", authRouter);

app.use("/api/admin", adminRouter);

app.use("/api", serviceRouter);

// PORT
const PORT = process.env.PORT || 3000;

// DATABASE CONNECTION
connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});