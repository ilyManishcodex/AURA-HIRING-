const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'Frontend server running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Frontend server running at http://localhost:${PORT}`);
    console.log(`   Backend API expected at http://localhost:8000`);
});
