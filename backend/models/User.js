const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    userid: { type: String, required: true, unique: true, trim: true },
    emailid: { type: String, required: true, unique: true, trim: true },
    phoneno: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
