const Expense = require('../models/expense');

// Add new expense
const addExpense = async (req, res) => {
    try {
        const expense = await Expense.create(req.body);
        res.status(201).json({ 
            success: true, 
            message: 'Expense added successfully', 
            data: expense 
        });
    } catch (error) {
        console.error('Error adding expense:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

// Get all expenses (with optional category filter)
const getAllExpenses = async (req, res) => {
    try {
        const { category } = req.query;
        const expenses = category 
            ? await Expense.findByCategory(category) 
            : await Expense.findAll();
        
        const summary = await Expense.getSummary();
        const categories = await Expense.getAllCategories();
        
        res.json({
            success: true,
            count: expenses.length,
            data: expenses,
            metadata: {
                total_expenses: summary.total_expenses || 0,
                total_amount: summary.total_amount || 0,
                average_amount: summary.average_amount || 0,
                available_categories: categories
            }
        });
    } catch (error) {
        console.error('Error getting expenses:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

// Delete expense by ID
const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const expense = await Expense.findById(id);
        
        if (!expense) {
            return res.status(404).json({ 
                success: false, 
                error: 'Expense not found' 
            });
        }
        
        await Expense.deleteById(id);
        res.json({ 
            success: true, 
            message: 'Expense deleted successfully', 
            data: expense 
        });
    } catch (error) {
        console.error('Error deleting expense:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

// Get expense by ID
const getExpenseById = async (req, res) => {
    try {
        const { id } = req.params;
        const expense = await Expense.findById(id);
        
        if (!expense) {
            return res.status(404).json({ 
                success: false, 
                error: 'Expense not found' 
            });
        }
        
        res.json({ 
            success: true, 
            data: expense 
        });
    } catch (error) {
        console.error('Error getting expense:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

// Get summary statistics
const getSummary = async (req, res) => {
    try {
        const summary = await Expense.getSummary();
        const categories = await Expense.getAllCategories();
        
        res.json({ 
            success: true, 
            data: { 
                summary, 
                categories 
            } 
        });
    } catch (error) {
        console.error('Error getting summary:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};

module.exports = {
    addExpense,
    getAllExpenses,
    deleteExpense,
    getExpenseById,
    getSummary
};
