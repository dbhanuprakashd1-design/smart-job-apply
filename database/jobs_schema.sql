
USE smart_job_apply;

CREATE TABLE jobs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    job_title VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,

    job_description LONGTEXT,
    required_skills JSON,

    experience_min DECIMAL(4,1) DEFAULT 0,
    experience_max DECIMAL(4,1),

    salary_min_lpa DECIMAL(6,2),
    salary_max_lpa DECIMAL(6,2),

    location VARCHAR(255),
    work_mode ENUM(
        'Remote',
        'Hybrid',
        'On-site',
        'Not specified'
    ) DEFAULT 'Not specified',

    employment_type VARCHAR(50),

    source_platform VARCHAR(100),
    source_job_url VARCHAR(1000),

    posted_date DATE,
    application_deadline DATE,

    job_status ENUM(
        'active',
        'expired',
        'closed'
    ) DEFAULT 'active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_job_title (job_title),
    INDEX idx_company_name (company_name),
    INDEX idx_location (location),
    INDEX idx_job_status (job_status),
    INDEX idx_work_mode (work_mode)
);
