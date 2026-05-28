const express = require('express');
const router = express.Router();
const controller = require('../controllers/expenseController');
const { validateExpense, validateId } = require('../middleware/validation');

// Routes
router.post('/expenses', validateExpense, controller.addExpense);
router.get('/expenses', controller.getAllExpenses);
router.get('/expenses/:id', validateId, controller.getExpenseById);
router.delete('/expenses/:id', validateId, controller.deleteExpense);
router.get('/summary', controller.getSummary);

module.exports = router;
