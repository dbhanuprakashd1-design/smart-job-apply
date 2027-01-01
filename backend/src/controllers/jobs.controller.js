
const pool = require("../config/database");

// Get all active jobs
const getAllJobs = async (req, res) => {
  try {
    const [jobs] = await pool.execute(
      `SELECT *
       FROM jobs
       WHERE job_status = 'active'
       ORDER BY created_at DESC`
    );

    return res.status(200).json({
      success: true,
      message: "Jobs retrieved successfully",
      totalJobs: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("Get jobs error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve jobs",
    });
  }
};

// Add a new job
const createJob = async (req, res) => {
  try {
    const {
      jobTitle,
      companyName,
      jobDescription,
      requiredSkills,
      experienceMin,
      experienceMax,
      salaryMinLpa,
      salaryMaxLpa,
      location,
      workMode,
      employmentType,
      sourcePlatform,
      sourceJobUrl,
      postedDate,
      applicationDeadline,
    } = req.body;

    if (!jobTitle || !companyName) {
      return res.status(400).json({
        success: false,
        message: "Job title and company name are required",
      });
    }

    const skills = requiredSkills
      ? JSON.stringify(requiredSkills)
      : null;

    const [result] = await pool.execute(
      `INSERT INTO jobs (
        job_title,
        company_name,
        job_description,
        required_skills,
        experience_min,
        experience_max,
        salary_min_lpa,
        salary_max_lpa,
        location,
        work_mode,
        employment_type,
        source_platform,
        source_job_url,
        posted_date,
        application_deadline
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        jobTitle.trim(),
        companyName.trim(),
        jobDescription || null,
        skills,
        experienceMin ?? 0,
        experienceMax ?? null,
        salaryMinLpa ?? null,
        salaryMaxLpa ?? null,
        location || null,
        workMode || "Not specified",
        employmentType || null,
        sourcePlatform || null,
        sourceJobUrl || null,
        postedDate || null,
        applicationDeadline || null,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      data: {
        jobId: result.insertId,
        jobTitle,
        companyName,
      },
    });
  } catch (error) {
    console.error("Create job error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create job",
    });
  }
};

module.exports = {
  getAllJobs,
  createJob,
};
