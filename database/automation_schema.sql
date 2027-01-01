
USE smart_job_apply;

CREATE TABLE automation_runs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    automation_name VARCHAR(150) NOT NULL,

    source_platform VARCHAR(100) NOT NULL,

    search_keywords JSON,

    run_status ENUM(
        'pending',
        'running',
        'completed',
        'failed',
        'cancelled'
    ) DEFAULT 'pending',

    jobs_found INT UNSIGNED DEFAULT 0,

    jobs_saved INT UNSIGNED DEFAULT 0,

    duplicate_jobs INT UNSIGNED DEFAULT 0,

    jobs_matched INT UNSIGNED DEFAULT 0,

    applications_submitted INT UNSIGNED DEFAULT 0,

    error_message TEXT,

    started_at TIMESTAMP NULL,

    completed_at TIMESTAMP NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_run_status (run_status),
    INDEX idx_source_platform (source_platform),
    INDEX idx_created_at (created_at)
);
