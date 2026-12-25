
const express = require('express');
const cors = require('cors');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, './src/views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Common EJS Layout
app.use(expressLayouts);
app.set('layout', 'admin/layouts/main');


app.use((req, res, next) => {

    res.locals.currentPath = req.originalUrl;

    next();
});

// const db = require('./config/database');
// Routes
const adminRoutes = require('./src/routes/adminRoutes');
const productRoutes = require('./src/routes/productRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const featuredTypeRoutes = require('./src/routes/featuredTypeRoutes');
const apiRoutes = require('./src/routes/api/apiRoutes');

app.use('/admin', adminRoutes);
app.use('/admin/products', productRoutes);
app.use('/admin/categories', categoryRoutes);
app.use('/admin/featured', featuredTypeRoutes);
app.use('/api', apiRoutes);



app.get('/test', (req, res) => {
    res.send('Express is working!');
});

module.exports = app;
