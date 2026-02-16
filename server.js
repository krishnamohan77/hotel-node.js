require('dotenv').config();   // MUST be first
const PORT = process.env.PORT || 3000;

const express = require('express');
const app = express();

const db = require('./db');

const bodyParser = require('body-parser');
app.use(bodyParser.json());

//require passport / auth
const passport = require('./auth');
app.use(passport.initialize());

// Middleware 
const logRequest = ((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
})
app.use(logRequest);

const localMiddleware = passport.authenticate('local', { session: false });

app.get('/', (req, res) => {
    res.send('Welcome to my hotel');
});

// person routes
const personRoutes = require('./routes/personRoutes');
app.use('/person', localMiddleware, personRoutes);

// menu routes
const menuItemRoutes = require('./routes/menuItemRoutes');
app.use('/menu', menuItemRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
