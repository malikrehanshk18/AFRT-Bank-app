import mysql from 'mysql2/promise';

export const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT || '28345'),
    ssl: {
        rejectUnauthorized: false
    }
};

let pool: mysql.Pool;

export const getDb = async () => {
    if (!pool) {
        pool = mysql.createPool(dbConfig);
    }
    return pool;
};
