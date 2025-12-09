const mongoose = require('mongoose');

const uri =
  process.env.MONGODB_URI ||
  "mongodb+srv://kancharlasushma2000_db_user:Sushma1234@cluster0.gqzbhxc.mongodb.net/lab8?retryWrites=true&w=majority";

mongoose.connect(uri)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

module.exports = mongoose;
