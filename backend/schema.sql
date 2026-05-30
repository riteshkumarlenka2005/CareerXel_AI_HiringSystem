-- Candidate Job Matching System — Database Schema
-- Run this file to set up the database:
--   mysql -u root -p < schema.sql

CREATE DATABASE IF NOT EXISTS candidate_matching_system;
USE candidate_matching_system;

-- Table 1: jobs
CREATE TABLE IF NOT EXISTS jobs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    description TEXT,
    required_skills TEXT NOT NULL,
    experience_required INT DEFAULT 0,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table 2: candidates
CREATE TABLE IF NOT EXISTS candidates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    resume_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table 3: candidate_profiles
CREATE TABLE IF NOT EXISTS candidate_profiles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_id INT UNIQUE NOT NULL,
    skills TEXT,
    education TEXT,
    experience INT DEFAULT 0,
    projects TEXT,
    certifications TEXT,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);

-- Table 4: match_results
CREATE TABLE IF NOT EXISTS match_results (
    id INT PRIMARY KEY AUTO_INCREMENT,
    job_id INT NOT NULL,
    candidate_id INT NOT NULL,
    match_score FLOAT DEFAULT 0,
    rank_position INT,
    matched_skills TEXT,
    missing_skills TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);
