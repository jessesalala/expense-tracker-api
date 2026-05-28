const { db } = require('../config/database');

class Expense {
    // Create a new expense
    static async create(data) {
        const { amount, category, description } = data;
        
        // Run the insert
        await db.runAsync(
            'INSERT INTO expenses (amount, category, description) VALUES (?, ?, ?)',
            [amount, category, description || null]
        );
        
        // Get the last inserted ID
        const lastId = await db.getAsync('SELECT last_insert_rowid() as id');
        
        // Return the created expense
        return this.findById(lastId.id);
    }

    // Get all expenses
    static async findAll() {
        return await db.allAsync('SELECT * FROM expenses ORDER BY created_at DESC');
    }

    // Find expenses by category
    static async findByCategory(category) {
        return await db.allAsync(
            'SELECT * FROM expenses WHERE LOWER(category) = LOWER(?) ORDER BY created_at DESC',
            [category]
        );
    }

    // Find expense by ID
    static async findById(id) {
        return await db.getAsync('SELECT * FROM expenses WHERE id = ?', [id]);
    }

    // Delete expense by ID
    static async deleteById(id) {
        const result = await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
        return true; // Just return true if no error
    }

    // Get all unique categories
    static async getAllCategories() {
        const rows = await db.allAsync('SELECT DISTINCT category FROM expenses ORDER BY category');
        return rows.map(row => row.category);
    }

    // Get expense summary
    static async getSummary() {
        return await db.getAsync(`
            SELECT 
                COUNT(*) as total_expenses,
                ROUND(SUM(amount), 2) as total_amount,
                ROUND(AVG(amount), 2) as average_amount,
                ROUND(MIN(amount), 2) as min_amount,
                ROUND(MAX(amount), 2) as max_amount
            FROM expenses
        `);
    }
}

module.exports = Expense;
