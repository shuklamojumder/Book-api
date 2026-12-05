
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  isbn: {
    type: String,
    required: true,
    unique: true
  },

  price: {
    type: Number,
    min: 0
  },

  copies: {
    type: Number,
    default: 1
  },

  genres: {
    type: [String]
  },

  available: {
    type: Boolean,
    default: true
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Book", bookSchema);
