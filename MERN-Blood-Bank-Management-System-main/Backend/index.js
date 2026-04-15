const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const DonorRoute = require('./Routes/DonorRoute');
const AdminRoute = require('./Routes/AdminRoute');

dotenv.config(); // Load environment variables first

const app = express();
const PORT = 4000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/donor', DonorRoute);
app.use('/admin', AdminRoute);

// MongoDB Connection with Debug Logs
console.log("Attempting to connect to MongoDB...");

mongoose.connect(process.env.DATABASE_STRING, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("Connected to MongoDB Atlas (Blood Bank Database)");
})
.catch((error) => {
  console.error(" MongoDB connection failed!");
  console.error("Error:", error.message);
});

app.get('/', (req, res) => {
  res.send("This is the backend server for the Blood Bank Management System");
});

app.listen(PORT, () => {
  console.log(`Backend Server is running on port ${PORT}`);
});
