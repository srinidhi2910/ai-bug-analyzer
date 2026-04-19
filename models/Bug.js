const mongoose = require("mongoose");


const bugSchema = new mongoose.Schema({
  errorMessage: String,
  codeSnippet: String,
  logs: String,
  analysis: {
    problem: String,
    rootCause: String,
    fix: String,
    steps: String
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Bug", bugSchema);