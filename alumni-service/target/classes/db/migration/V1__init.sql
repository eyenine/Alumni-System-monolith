-- User Accounts (Authentication)
CREATE TABLE IF NOT EXISTS user_accounts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    status VARCHAR(32) NOT NULL,
    email_verified_at TIMESTAMP NULL,
    last_login_at TIMESTAMP NULL,
    role VARCHAR(32) NOT NULL,
    INDEX idx_user_accounts_email (email),
    INDEX idx_user_accounts_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Refresh Tokens
CREATE TABLE IF NOT EXISTS refresh_tokens (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    token VARCHAR(512) NOT NULL UNIQUE,
    expires_at TIMESTAMP NOT NULL,
    revoked BOOLEAN NOT NULL DEFAULT FALSE,
    user_id BIGINT NOT NULL,
    CONSTRAINT fk_refresh_user FOREIGN KEY (user_id) REFERENCES user_accounts(id) ON DELETE CASCADE,
    INDEX idx_refresh_user (user_id),
    INDEX idx_refresh_token (token)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- User Profiles (Basic Profile)
CREATE TABLE IF NOT EXISTS user_profiles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    auth_user_id BIGINT NOT NULL UNIQUE,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    phone VARCHAR(32),
    graduation_year INT,
    status VARCHAR(32) NOT NULL,
    role VARCHAR(64) NOT NULL,
    INDEX idx_user_profiles_auth_user (auth_user_id),
    INDEX idx_user_profiles_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Detailed Profiles
CREATE TABLE IF NOT EXISTS profiles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    auth_user_id BIGINT NOT NULL UNIQUE,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    headline VARCHAR(160),
    bio VARCHAR(1000),
    city VARCHAR(120),
    country VARCHAR(120),
    graduation_year INT,
    status VARCHAR(32) NOT NULL,
    INDEX idx_profiles_auth_user (auth_user_id),
    INDEX idx_profiles_status (status),
    INDEX idx_profiles_city (city),
    INDEX idx_profiles_country (country)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Education
CREATE TABLE IF NOT EXISTS educations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    profile_id BIGINT NOT NULL,
    school VARCHAR(160) NOT NULL,
    degree VARCHAR(160),
    field_of_study VARCHAR(160),
    start_year INT,
    end_year INT,
    activities VARCHAR(500),
    CONSTRAINT fk_edu_profile FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
    INDEX idx_edu_profile (profile_id),
    CONSTRAINT chk_edu_years CHECK (end_year IS NULL OR start_year IS NULL OR end_year >= start_year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Experience
CREATE TABLE IF NOT EXISTS experiences (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    profile_id BIGINT NOT NULL,
    company VARCHAR(160) NOT NULL,
    title VARCHAR(160) NOT NULL,
    start_date DATE,
    end_date DATE,
    description VARCHAR(1000),
    CONSTRAINT fk_exp_profile FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
    INDEX idx_exp_profile (profile_id),
    CONSTRAINT chk_exp_dates CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Skills
CREATE TABLE IF NOT EXISTS skills (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    profile_id BIGINT NOT NULL,
    name VARCHAR(120) NOT NULL,
    level VARCHAR(60),
    CONSTRAINT fk_skill_profile FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
    INDEX idx_skill_profile (profile_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Social Links
CREATE TABLE IF NOT EXISTS social_links (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    profile_id BIGINT NOT NULL,
    type VARCHAR(80) NOT NULL,
    url VARCHAR(255) NOT NULL,
    CONSTRAINT fk_social_profile FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
    INDEX idx_social_profile (profile_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Event Categories
CREATE TABLE IF NOT EXISTS event_categories (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    name VARCHAR(120) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Events
CREATE TABLE IF NOT EXISTS events (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    title VARCHAR(200) NOT NULL,
    description VARCHAR(2000),
    category_id BIGINT,
    start_at DATETIME NOT NULL,
    end_at DATETIME NOT NULL,
    location VARCHAR(200),
    city VARCHAR(120),
    country VARCHAR(120),
    virtual_link VARCHAR(200),
    capacity INT,
    is_public BOOLEAN DEFAULT TRUE,
    is_virtual BOOLEAN DEFAULT FALSE,
    CONSTRAINT fk_event_category FOREIGN KEY (category_id) REFERENCES event_categories(id),
    INDEX idx_events_start (start_at),
    INDEX idx_events_category (category_id),
    INDEX idx_events_public (is_public),
    INDEX idx_events_virtual (is_virtual),
    CONSTRAINT chk_event_times CHECK (end_at > start_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Event RSVPs
CREATE TABLE IF NOT EXISTS event_rsvps (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    event_id BIGINT NOT NULL,
    auth_user_id BIGINT NOT NULL,
    status VARCHAR(32) NOT NULL,
    CONSTRAINT fk_rsvp_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    INDEX idx_rsvp_event (event_id),
    INDEX idx_rsvp_user (auth_user_id),
    UNIQUE KEY uq_rsvp_event_user (event_id, auth_user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Jobs
CREATE TABLE IF NOT EXISTS jobs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    title VARCHAR(200) NOT NULL,
    company VARCHAR(160) NOT NULL,
    location VARCHAR(160),
    type VARCHAR(40),
    remote BOOLEAN DEFAULT FALSE,
    salary_min INT,
    salary_max INT,
    currency VARCHAR(8),
    description VARCHAR(2000),
    status VARCHAR(40) NOT NULL,
    INDEX idx_jobs_status (status),
    INDEX idx_jobs_type (type),
    INDEX idx_jobs_company (company),
    INDEX idx_jobs_location (location),
    INDEX idx_jobs_remote (remote)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Job Applications
CREATE TABLE IF NOT EXISTS job_applications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    job_id BIGINT NOT NULL,
    auth_user_id BIGINT NOT NULL,
    resume_url VARCHAR(255),
    cover_letter VARCHAR(2000),
    status VARCHAR(32) NOT NULL,
    CONSTRAINT fk_job_app_job FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    INDEX idx_job_app_job (job_id),
    INDEX idx_job_app_user (auth_user_id),
    UNIQUE KEY uq_job_app_unique (job_id, auth_user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

