/**
 * Seed Script — Populates the database with test data
 * 
 * Creates:
 *   - 4 tables (if not exist)
 *   - 5 Jobs
 *   - 20 Candidates with varied skill combinations
 * 
 * Usage: node seed.js
 */

require('dotenv').config();
const { pool } = require('./src/config/db');

const seedDatabase = async () => {
    const connection = await pool.getConnection();

    try {
        console.log('🌱 Starting database seed...\n');

        // ─── Create Tables ───────────────────────────────
        console.log('📦 Creating tables...');

        await connection.query(`
            CREATE TABLE IF NOT EXISTS jobs (
                id INT PRIMARY KEY AUTO_INCREMENT,
                title VARCHAR(255) NOT NULL,
                company VARCHAR(255),
                description TEXT,
                required_skills TEXT NOT NULL,
                experience_required INT DEFAULT 0,
                location VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS candidates (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255),
                phone VARCHAR(20),
                resume_url VARCHAR(500),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS candidate_profiles (
                id INT PRIMARY KEY AUTO_INCREMENT,
                candidate_id INT UNIQUE NOT NULL,
                skills TEXT,
                education TEXT,
                experience INT DEFAULT 0,
                projects TEXT,
                certifications TEXT,
                FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
            )
        `);

        await connection.query(`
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
            )
        `);

        console.log('✅ Tables created\n');

        // ─── Clear existing data ─────────────────────────
        console.log('🗑️  Clearing existing data...');
        await connection.query('SET FOREIGN_KEY_CHECKS = 0');
        await connection.query('TRUNCATE TABLE match_results');
        await connection.query('TRUNCATE TABLE candidate_profiles');
        await connection.query('TRUNCATE TABLE candidates');
        await connection.query('TRUNCATE TABLE jobs');
        await connection.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log('✅ Data cleared\n');

        // ─── Insert Jobs ─────────────────────────────────
        console.log('💼 Inserting 5 jobs...');

        const jobs = [
            {
                title: 'Frontend Developer',
                company: 'TechVista Solutions',
                description: 'Build modern, responsive web interfaces using React ecosystem',
                required_skills: 'React, JavaScript, HTML, CSS, Git',
                experience_required: 1,
                location: 'Bangalore'
            },
            {
                title: 'Backend Developer',
                company: 'IDS',
                description: 'Need Node JS Developer for building REST APIs',
                required_skills: 'NodeJS, Express, MySQL, Git',
                experience_required: 1,
                location: 'Remote'
            },
            {
                title: 'Full Stack Developer',
                company: 'InnoWave Tech',
                description: 'End-to-end web application development',
                required_skills: 'React, NodeJS, Express, MongoDB, Git',
                experience_required: 2,
                location: 'Hyderabad'
            },
            {
                title: 'Data Analyst',
                company: 'DataMinds Corp',
                description: 'Analyze business data and create insightful reports',
                required_skills: 'Python, SQL, Excel, Tableau, Statistics',
                experience_required: 1,
                location: 'Mumbai'
            },
            {
                title: 'Java Developer',
                company: 'Enterprise Systems Ltd',
                description: 'Develop enterprise applications using Java and Spring Boot',
                required_skills: 'Java, Spring Boot, MySQL, Git, REST API',
                experience_required: 2,
                location: 'Pune'
            }
        ];

        for (const job of jobs) {
            await connection.query(
                'INSERT INTO jobs (title, company, description, required_skills, experience_required, location) VALUES (?, ?, ?, ?, ?, ?)',
                [job.title, job.company, job.description, job.required_skills, job.experience_required, job.location]
            );
        }
        console.log('✅ 5 jobs inserted\n');

        // ─── Insert Candidates ───────────────────────────
        console.log('👥 Inserting 20 candidates...');

        const candidates = [
            // High scorers for Frontend Developer
            { name: 'Ritesh', email: 'ritesh@gmail.com', phone: '9999999901', skills: 'React, JavaScript, HTML, CSS, Git', experience: 1, education: 'B.Tech CSE' },
            { name: 'Priya', email: 'priya@gmail.com', phone: '9999999902', skills: 'React, JavaScript, HTML, CSS, Tailwind', experience: 2, education: 'B.Tech IT' },
            { name: 'Aman', email: 'aman@gmail.com', phone: '9999999903', skills: 'React, JavaScript, Git, Angular', experience: 1, education: 'BCA' },

            // High scorers for Backend Developer
            { name: 'Rounak', email: 'rounak@gmail.com', phone: '9999999904', skills: 'NodeJS, Express, MySQL, Git', experience: 1, education: 'B.Tech CSE' },
            { name: 'Sneha', email: 'sneha@gmail.com', phone: '9999999905', skills: 'NodeJS, Express, Git, MongoDB', experience: 2, education: 'M.Tech CSE' },
            { name: 'Vikram', email: 'vikram@gmail.com', phone: '9999999906', skills: 'NodeJS, MySQL, Git, Docker', experience: 3, education: 'B.Tech IT' },

            // High scorers for Full Stack
            { name: 'Anjali', email: 'anjali@gmail.com', phone: '9999999907', skills: 'React, NodeJS, Express, MongoDB, Git', experience: 2, education: 'B.Tech CSE' },
            { name: 'Karan', email: 'karan@gmail.com', phone: '9999999908', skills: 'React, NodeJS, Express, Git, Tailwind', experience: 1, education: 'BCA' },
            { name: 'Deepak', email: 'deepak@gmail.com', phone: '9999999909', skills: 'React, NodeJS, MongoDB, Git, TypeScript', experience: 3, education: 'MCA' },

            // High scorers for Data Analyst
            { name: 'Meera', email: 'meera@gmail.com', phone: '9999999910', skills: 'Python, SQL, Excel, Tableau, Statistics', experience: 2, education: 'M.Sc Statistics' },
            { name: 'Rahul', email: 'rahul@gmail.com', phone: '9999999911', skills: 'Python, SQL, Excel, Power BI, Statistics', experience: 1, education: 'B.Tech CSE' },
            { name: 'Pooja', email: 'pooja@gmail.com', phone: '9999999912', skills: 'Python, SQL, Tableau, R, Machine Learning', experience: 2, education: 'M.Tech Data Science' },

            // High scorers for Java Developer
            { name: 'Suresh', email: 'suresh@gmail.com', phone: '9999999913', skills: 'Java, Spring Boot, MySQL, Git, REST API', experience: 3, education: 'B.Tech CSE' },
            { name: 'Nisha', email: 'nisha@gmail.com', phone: '9999999914', skills: 'Java, Spring Boot, Git, REST API, Hibernate', experience: 2, education: 'MCA' },

            // Mixed skill candidates (will score differently across jobs)
            { name: 'Arjun', email: 'arjun@gmail.com', phone: '9999999915', skills: 'React, NodeJS, Java, Git, MySQL', experience: 2, education: 'B.Tech CSE' },
            { name: 'Divya', email: 'divya@gmail.com', phone: '9999999916', skills: 'Python, JavaScript, HTML, CSS, SQL', experience: 1, education: 'B.Sc CS' },
            { name: 'Mohit', email: 'mohit@gmail.com', phone: '9999999917', skills: 'Java, NodeJS, Express, MySQL, Docker', experience: 3, education: 'M.Tech CSE' },
            { name: 'Sakshi', email: 'sakshi@gmail.com', phone: '9999999918', skills: 'React, Vue, Angular, JavaScript, CSS', experience: 1, education: 'BCA' },
            { name: 'Tarun', email: 'tarun@gmail.com', phone: '9999999919', skills: 'Python, Java, C++, Git, Linux', experience: 2, education: 'B.Tech IT' },
            { name: 'Neha', email: 'neha@gmail.com', phone: '9999999920', skills: 'HTML, CSS, JavaScript, Figma, Photoshop', experience: 1, education: 'B.Des' },
        ];

        for (const candidate of candidates) {
            // Insert into candidates table
            const [result] = await connection.query(
                'INSERT INTO candidates (name, email, phone) VALUES (?, ?, ?)',
                [candidate.name, candidate.email, candidate.phone]
            );

            // Insert into candidate_profiles table
            await connection.query(
                'INSERT INTO candidate_profiles (candidate_id, skills, education, experience) VALUES (?, ?, ?, ?)',
                [result.insertId, candidate.skills, candidate.education, candidate.experience]
            );
        }
        console.log('✅ 20 candidates inserted\n');

        // ─── Summary ─────────────────────────────────────
        const [jobCount] = await connection.query('SELECT COUNT(*) as count FROM jobs');
        const [candidateCount] = await connection.query('SELECT COUNT(*) as count FROM candidates');
        const [profileCount] = await connection.query('SELECT COUNT(*) as count FROM candidate_profiles');

        console.log('═══════════════════════════════════════');
        console.log('🎉 Seed Complete!');
        console.log(`   Jobs:       ${jobCount[0].count}`);
        console.log(`   Candidates: ${candidateCount[0].count}`);
        console.log(`   Profiles:   ${profileCount[0].count}`);
        console.log('═══════════════════════════════════════');

    } catch (error) {
        console.error('❌ Seed failed:', error.message);
    } finally {
        connection.release();
        process.exit(0);
    }
};

seedDatabase();
