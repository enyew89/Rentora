require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
require("./middlewares/passport.js");
const express = require("express");
const compression = require("compression");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const Connect = require("./config/db.js");
const passport = require("passport");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/authRoutes.js");
const maintenanceRoutes = require("./routes/maintenanceRoutes.js");
const propertyRoutes = require("./routes/propertyRoutes.js");
const unitRoutes = require("./routes/unitRoutes.js");
const paymentRoutes = require("./routes/paymentRoutes.js");
const invitationRoutes = require("./routes/invitationRoutes.js");
const leaseRoutes = require("./routes/leaseRoutes.js");
const renterRoutes = require("./routes/renterRoutes.js");
const contactRoutes = require("./routes/contactRoutes.js");

const dns = require("node:dns");
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder("ipv4first");
}

Connect();

const app = express();

const cors = require("cors");
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(cors({
  origin: clientUrl,
  credentials: true,
}));

// Gzip compress all responses to reduce network transfer by ~70%
app.use(compression());

app.use(bodyParser.urlencoded({ extended: true, limit: "10mb" }));
app.use(bodyParser.json({ limit: "10mb" }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: new MongoStore({
      mongoUrl: process.env.MONGOOSE_CONNECTION_STRING,
      collectionName: "sessions",
      touchAfter: 24 * 3600, // Do not rewrite unchanged sessions to MongoDB on every request
    }),
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  }),
);

app.use(passport.initialize());
app.use(passport.session());    

app.use(authRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/units", unitRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/invitations", invitationRoutes);
app.use("/api/leases", leaseRoutes);
app.use("/api/renters", renterRoutes);
app.use("/api/contact", contactRoutes);

// ── Serve client build in production ────────────────────────────────────────
if (process.env.NODE_ENV === "production") {
  const path = require("path");
  const clientDist = path.join(__dirname, "..", "client", "dist");
  app.use(express.static(clientDist, {
    maxAge: "1y",           // Vite hashes filenames, safe to cache long
    etag: true,
    lastModified: true,
  }));
  // SPA fallback — serve index.html for any non-API route
  app.get("/{*path}", (req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

module.exports = app;
