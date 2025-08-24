const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    jobTitle: {
        type: String,
        required: true,
    },
    company: {
        type: String, 
        required: true,
    },
    location: {
        type: String, 
        required: true,
    },
    salary: {
        type: Number, 
        required: true,
    },
    type: {
    type: String,
    enum: [
      "Full-time (On-site)",
      "Part-time (On-site)",
      "Full-time (Remote)",
      "Part-time (Remote)"
    ]
  },
    jobDescription : {
        type: String, 
        required: true,
    },
    qualifications : {
        type: String, 
        required: true,
    },
}, { timestamps: true });

const Job = mongoose.model("Job", jobSchema);
module.exports = Job;
