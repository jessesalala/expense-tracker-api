const validateExpense = (req, res, next) => {
    const { amount, category } = req.body;
    const errors = [];

    // Validate amount
    if (!amount) {
        errors.push('Amount is required');
    } else if (isNaN(amount) || amount <= 0) {
        errors.push('Amount must be a positive number');
    }

    // Validate category
    if (!category) {
        errors.push('Category is required');
    } else if (category.length < 2) {
        errors.push('Category must be at least 2 characters');
    }

    // If errors, return 400
    if (errors.length > 0) {
        return res.status(400).json({ 
            success: false, 
            error: 'Validation failed', 
            details: errors 
        });
    }

    // Sanitize data
    req.body.amount = parseFloat(amount);
    req.body.category = category.trim();
    next();
};

const validateId = (req, res, next) => {
    const { id } = req.params;
    
    if (!id || isNaN(id) || parseInt(id) <= 0) {
        return res.status(400).json({ 
            success: false, 
            error: 'Invalid ID format' 
        });
    }
    
    req.params.id = parseInt(id);
    next();
};

module.exports = { validateExpense, validateId };
