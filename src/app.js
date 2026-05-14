require('dotenv').config();

const express = require('express');
const cors = require('cors');

const chatRoutes = require('./routes/chatRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use('/api/v1/projects', chatRoutes);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: '🚀 Agent Chatbot Server Running'
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'API Not Found'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});