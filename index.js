const express = require("express")
const app = express()

const {initializeDatabase} = require("./db/db.connects")
const Job = require("./models/job.models")


app.use(express.json())

const cors = require("cors");

app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'], 
    credentials: true, 
  }));

initializeDatabase()


// Routes
app.get("/", (req, res) => {
  res.send("Job Posting App");
});

// Create Job
async function createJob(newJob) {
  try {
    const job = new Job(newJob);
    const savedJob = await job.save();
    return savedJob;
  } catch (error) {
    throw error;
  }
}

app.post("/jobs", async (req, res) => {
  try {
    const savedJob = await createJob(req.body);
    res.status(200).json({ message: "Job added successfully.", job: savedJob });
  } catch (error) {
    res.status(500).json({ error: "Failed to add job.", details: error.message });
  }
});

// Get All Jobs
async function readAllJobs() {
  try {
    const allJobs = await Job.find();
    return allJobs;
  } catch (error) {
    throw error;
  }
}

app.get("/jobs", async (req, res) => {
  try {
    const jobs = await readAllJobs();
    if (jobs.length !== 0) {
      res.json(jobs);
    } else {
      res.status(404).json({ error: "No jobs found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch jobs." });
  }
});

// Get Job by Title
async function readJobByTitle(jobTitle) {
  try {
    const job = await Job.find({ jobTitle: jobTitle });
    return job;
  } catch (error) {
    throw error;
  }
}

app.get("/jobs/:jobTitle", async (req, res) => {
  try {
    const job = await readJobByTitle(req.params.jobTitle);
    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ error: "Job not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch job." });
  }
});

// Update Job by ID
async function updateJob(jobId, dataToUpdate) {
  try {
    const updatedJob = await Job.findByIdAndUpdate(jobId, dataToUpdate, { new: true });
    return updatedJob;
  } catch (error) {
    throw error;
  }
}

app.post("/jobs/:jobId", async (req, res) => {
  try {
    const updatedJob = await updateJob(req.params.jobId, req.body);
    if (updatedJob) {
      res.status(200).json({ message: "Job updated successfully.", updatedJob });
    } else {
      res.status(404).json({ error: "Job does not exist." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update job." });
  }
});

// Delete Job by ID
async function deleteJob(jobId) {
  try {
    const deletedJob = await Job.findByIdAndDelete(jobId);
    return deletedJob;
  } catch (error) {
    throw error;
  }
}

app.delete("/jobs/:jobId", async (req, res) => {
  try {
    const deletedJob = await deleteJob(req.params.jobId);
    if (deletedJob) {
      res.status(200).json({ message: "Job deleted successfully." });
    } else {
      res.status(404).json({ error: "Job not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to delete job." });
  }
});

const PORT = 3000
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})