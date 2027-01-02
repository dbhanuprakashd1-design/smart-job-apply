
const pool = require("../config/database");

// Start a new automation run
const startAutomation = async (req, res) => {
  try {
    const { sourcePlatform, searchKeywords } = req.body;

    // Validate required fields
    if (
      !sourcePlatform ||
      !Array.isArray(searchKeywords) ||
      searchKeywords.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Source platform and search keywords are required",
      });
    }

    // Validate keywords
    const keywords = searchKeywords
      .filter((keyword) => typeof keyword === "string")
      .map((keyword) => keyword.trim())
      .filter(Boolean);

    if (keywords.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one valid search keyword is required",
      });
    }

    // Check whether another automation is running
    const [runningRuns] = await pool.execute(
      `SELECT id
       FROM automation_runs
       WHERE run_status = 'running'
       LIMIT 1`
    );

    if (runningRuns.length > 0) {
      return res.status(409).json({
        success: false,
        message: "An automation run is already active",
        activeRunId: runningRuns[0].id,
      });
    }

    // Create automation run record
    const [result] = await pool.execute(
      `INSERT INTO automation_runs (
        automation_name,
        source_platform,
        search_keywords,
        run_status,
        started_at
      ) VALUES (?, ?, ?, 'running', NOW())`,
      [
        "Job Search Automation",
        sourcePlatform.trim(),
        JSON.stringify(keywords),
      ]
    );

    return res.status(202).json({
      success: true,
      message: "Automation run created successfully",
      data: {
        automationId: result.insertId,
        sourcePlatform,
        searchKeywords: keywords,
        status: "running",
      },
    });
  } catch (error) {
    console.error("Start automation error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to start automation",
    });
  }
};

const stopAutomation = async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid automation ID",
      });
    }

    const [result] = await pool.execute(
      `UPDATE automation_runs
       SET run_status = 'cancelled',
           completed_at = NOW()
       WHERE id = ?
       AND run_status IN ('pending', 'running')`,
      [id]
    );

    if (result.affectedRows === 0) {
      const [runs] = await pool.execute(
        `SELECT id, run_status
         FROM automation_runs
         WHERE id = ?`,
        [id]
      );

      if (runs.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Automation run not found",
        });
      }

      return res.status(409).json({
        success: false,
        message: `Automation cannot be stopped because its status is ${runs[0].run_status}`,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Automation run cancelled successfully",
      data: {
        automationId: Number(id),
        status: "cancelled",
      },
    });
  } catch (error) {
    console.error("Stop automation error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to stop automation",
    });
  }
};


const getAutomationStatus = async (req, res) => {
  try {
    const [runs] = await pool.execute(
      `SELECT
        id,
        automation_name,
        source_platform,
        search_keywords,
        run_status,
        jobs_found,
        jobs_saved,
        duplicate_jobs,
        jobs_matched,
        applications_submitted,
        error_message,
        started_at,
        completed_at,
        created_at
       FROM automation_runs
       ORDER BY created_at DESC
       LIMIT 1`
    );

    if (runs.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No automation runs found",
        data: null,
      });
    }

    const run = runs[0];

    return res.status(200).json({
      success: true,
      message: "Automation status retrieved successfully",
      data: {
        ...run,
        search_keywords:
          typeof run.search_keywords === "string"
            ? JSON.parse(run.search_keywords)
            : run.search_keywords,
      },
    });
  } catch (error) {
    console.error("Automation status error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve automation status",
    });
  }
};
// Get automation history
const getAutomationHistory = async (req, res) => {
  try {
    const requestedLimit = Number.parseInt(req.query.limit, 10);
    const limit = Number.isNaN(requestedLimit)
      ? 20
      : Math.min(Math.max(requestedLimit, 1), 100);

    const [runs] = await pool.execute(
      `SELECT
        id,
        automation_name,
        source_platform,
        search_keywords,
        run_status,
        jobs_found,
        jobs_saved,
        duplicate_jobs,
        jobs_matched,
        applications_submitted,
        error_message,
        started_at,
        completed_at,
        created_at
      FROM automation_runs
      ORDER BY created_at DESC
      LIMIT ?`,
      [limit]
    );

    const history = runs.map((run) => ({
      ...run,
      search_keywords:
        typeof run.search_keywords === "string"
          ? JSON.parse(run.search_keywords)
          : run.search_keywords,
    }));

    return res.status(200).json({
      success: true,
      message: "Automation history retrieved successfully",
      totalRuns: history.length,
      data: history,
    });
  } catch (error) {
    console.error("Automation history error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve automation history",
    });
  }
};
module.exports = {
  startAutomation,
  stopAutomation,
  getAutomationStatus,
  getAutomationHistory,
};
