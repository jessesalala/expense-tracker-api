const sqlite3 = require('sqlite3');
const { promisify } = require('util');
const path = require('path');

const dbPath = path.join(__dirname, '../../expenses.db');
const db = new sqlite3.Database(dbPath);

db.getAsync = promisify(db.get).bind(db);
db.allAsync = promisify(db.all).bind(db);
db.runAsync = promisify(db.run).bind(db);

const initDatabase = async () => {
    // Create table
    await db.runAsync(`
        CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            amount REAL NOT NULL,
            category TEXT NOT NULL,
            description TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    
    // Insert sample data if table is empty
    const count = await db.getAsync('SELECT COUNT(*) as count FROM expenses');
    if (count.count === 0) {
        await db.runAsync(`
            INSERT INTO expenses (amount, category, description) VALUES
            (45.99, 'Food', 'Lunch at Italian restaurant'),
            (120.00, 'Transport', 'Monthly bus pass'),
            (15.50, 'Entertainment', 'Movie ticket'),
            (200.00, 'Utilities', 'Electricity bill'),
            (65.30, 'Groceries', 'Weekly grocery shopping')
        `);
        console.log('✅ Sample data inserted');
    }
    
    console.log('✅ Database initialized');
    return true;
};

const testConnection = async () => {
    try {
        await db.getAsync('SELECT 1');
        console.log('✅ Database connected');
        return true;
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        return false;
    }
};

module.exports = { db, initDatabase, testConnection };
