const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const expenseRoutes = require('./routes/expenses');
const { initDatabase, testConnection } = require('./config/database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Update CORS for React frontend
app.use(cors({
  origin: 'http://localhost:3001',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/api', expenseRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString() 
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'Expense Tracker API',
        version: '1.0.0',
        endpoints: {
            'POST /api/expenses': 'Add new expense',
            'GET /api/expenses': 'List all expenses',
            'GET /api/expenses?category=X': 'Filter by category',
            'GET /api/expenses/:id': 'Get expense by ID',
            'PUT /api/expenses/:id': 'Update expense',
            'DELETE /api/expenses/:id': 'Delete expense',
            'GET /api/summary': 'Get statistics'
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        success: false, 
        error: 'Route not found' 
    });
});

// Start server
const startServer = async () => {
    console.log('\n🔧 Starting Expense Tracker API...\n');
    
    await initDatabase();
    const connected = await testConnection();
    
    if (!connected) {
        console.error('Failed to connect to database');
        process.exit(1);
    }
    
    app.listen(PORT, () => {
        console.log(`\n✨ ========================================`);
        console.log(`🚀 API Server running at http://localhost:${PORT}`);
        console.log(`📝 API Docs at http://localhost:${PORT}`);
        console.log(`❤️  Health Check at http://localhost:${PORT}/health`);
        console.log(`========================================\n`);
    });
};

startServer();
