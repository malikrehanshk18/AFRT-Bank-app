const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDB() {
    try {
        const connection = await mysql.createConnection(process.env.DATABASE_URL);
        console.log("Connected to MySQL successfully!");

        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                mobile VARCHAR(20) NOT NULL UNIQUE,
                  password VARCHAR(255) NOT NULL,
                  balance DECIMAL(15, 2) DEFAULT 500000.00,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("Users table created.");

        await connection.query(`
            CREATE TABLE IF NOT EXISTS transactions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                sender_id INT,
                receiver_id INT,
                amount DECIMAL(15, 2) NOT NULL,
                description VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (sender_id) REFERENCES users(id),
                FOREIGN KEY (receiver_id) REFERENCES users(id)
            );
        `);
        console.log("Transactions table created.");

        await connection.end();
        console.log("Setup complete.");
    } catch (error) {
        console.error("Failed to setup DB:", error.message);
    }
}

setupDB();
