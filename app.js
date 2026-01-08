import express from 'express';
import dotenv from 'dotenv';
import routes from './routes/routes.js';
import connectDB from './DB/connectDB.js';

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.use(routes);

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile('index.html', {root: 'public'});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));