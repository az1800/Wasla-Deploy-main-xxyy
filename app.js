const path = require("path");
const http = require("http");
const mongoose = require("mongoose");
const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const MongoDBStore = require("connect-mongodb-session")(session);
const cors = require("cors");
const multer = require("multer");
const socketService = require("./socket.io");
const User = require("./models/user");
const authRoutes = require("./routes/auth");
const faqRoutes = require("./routes/faq");
const clientRoutes = require("./routes/client");
const frimRoutes = require("./routes/account_firm");
const chatRoutes = require("./routes/direct_chat");
const objectionTicketRoutes = require("./routes/objection_ticket");
const adminRoutes = require("./routes/admin");
const resetPasswordRoutes = require("./routes/reset_password");
const couponRoutes = require("./routes/coupon");
const escrowRoutes = require("./routes/escrow");
const transactionRoutes = require("./routes/transaction");
const ratingRoutes = require("./routes/rating");

const app = express();

// MongoDB URI
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://Alwaleed991:MAAA@graduationprojectcluste.de2ve.mongodb.net/AccountLink?retryWrites=true&w=majority&appName=GraduationProjectCluster";

// Create MongoDB session store
const store = new MongoDBStore({
  uri: MONGODB_URI,
  collection: "sessions",
  expires: 1000 * 60 * 60 * 24 // 24 hours
});

// Handle store errors
store.on('error', function(error) {
  console.log('❌ Session store error:', error);
});

// Allowed origins for CORS
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5003",
  "https://wasla-deploy.vercel.app"
];

// Add Render URL if available
if (process.env.RENDER_EXTERNAL_URL) {
  allowedOrigins.push(process.env.RENDER_EXTERNAL_URL);
}

// CORS configuration - MUST be before other middleware
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (mobile apps, Postman, etc.)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        console.log('❌ Blocked by CORS:', origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // CRITICAL: Allow cookies to be sent
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "imagetype"],
    exposedHeaders: ["set-cookie"] // CRITICAL: Expose set-cookie header
  })
);

// Handle preflight requests
app.options('*', cors());

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static("uploads"));

// CRITICAL: Trust proxy - Required for Render
app.set('trust proxy', 1);

// Session middleware with proper cookie settings for production
app.use(
  session({
    secret: process.env.SESSION_SECRET || "JFUC8EJ34A",
    resave: false,
    saveUninitialized: false,
    store: store,
    proxy: true, // CRITICAL: Trust the reverse proxy
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 24 hours
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production (HTTPS)
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // 'none' for cross-origin
      domain: undefined // Let browser handle domain
    },
    name: 'connect.sid'
  })
);

// Debug middleware - Remove in production after testing
app.use((req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log('📍 Request:', req.method, req.path);
    console.log('🍪 Cookies:', req.headers.cookie);
    console.log('🔐 Session ID:', req.sessionID);
    console.log('👤 Session User:', req.session?.user?._id);
  }
  next();
});

// Test route to verify session
app.get('/api/test-session', (req, res) => {
  res.json({
    message: req.session?.user ? 'Session exists' : 'No session found',
    hasSession: !!req.session,
    hasUser: !!req.session?.user,
    sessionId: req.sessionID,
    userId: req.session?.user?._id,
    userType: req.session?.user?.userType,
    isLoggedIn: req.session?.isLoggedIn,
    environment: process.env.NODE_ENV || 'development'
  });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/faq", faqRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/account_firm", frimRoutes);
app.use("/api/direct_chat", chatRoutes);
app.use("/api/objection-tickets", objectionTicketRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/resetPassword", resetPasswordRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/escrow", escrowRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/ratings", ratingRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    message: 'Route not found',
    path: req.path 
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO with CORS
socketService.init(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"]
  }
});

// Connect to MongoDB and start server
mongoose
  .connect(MONGODB_URI)
  .then((result) => {
    const PORT = process.env.PORT || 5003;
    server.listen(PORT, () => {
      console.log('✅ Connected to MongoDB');
      console.log(`✅ Server started on port ${PORT}`);
      console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🌐 Allowed origins:`, allowedOrigins);
    });
  })
  .catch((err) => {
    console.log("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    mongoose.connection.close(false, () => {
      console.log('✅ MongoDB connection closed');
      process.exit(0);
    });
  });
});
