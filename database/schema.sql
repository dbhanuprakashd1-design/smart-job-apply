
USE smart_job_apply;

-- =====================================
-- 1. USERS TABLE
-- =====================================

CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    full_name VARCHAR(150) NOT NULL,

    email VARCHAR(255) NOT NULL UNIQUE,

    password_hash VARCHAR(255) NOT NULL,

    account_status VARCHAR(20) DEFAULT 'active',

    email_verified BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);


-- =====================================
-- 2. USER PROFILES TABLE
-- =====================================

CREATE TABLE user_profiles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT UNSIGNED NOT NULL UNIQUE,

    professional_title VARCHAR(150),

    total_experience DECIMAL(4,1) DEFAULT 0,

    current_location VARCHAR(150),

    preferred_location VARCHAR(150),

    preferred_work_mode VARCHAR(30),

    employment_type VARCHAR(30),

    expected_salary_min_lpa DECIMAL(5,2),

    expected_salary_max_lpa DECIMAL(5,2),

    skills JSON,

    education VARCHAR(255),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_user_profile
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);
