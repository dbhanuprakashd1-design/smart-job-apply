
const pool = require("../config/database");

const getDashboardStats = async (req, res) => {
  try {
    // Total active jobs
    const [jobRows] = await pool.execute(
      `SELECT COUNT(*) AS totalJobs
       FROM jobs
       WHERE job_status = 'active'`
    );

    return res.status(200).json({
      success: true,
      message: "Dashboard statistics retrieved successfully",
      data: {
        totalJobs: jobRows[0].totalJobs,
        matchingJobs: 0,
        appliedJobs: 0,
        pendingApplications: 0,
      },
    });
  } catch (error) {
    console.error("Dashboard statistics error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve dashboard statistics",
    });
  }
};

module.exports = {
  getDashboardStats,
};
