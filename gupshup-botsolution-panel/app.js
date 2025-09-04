const express = require('express');
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require('cookie-parser');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, './.env') });
const app = express();

const routes = require('./routes/index');
const auth = require('./routes/auth');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/api/:botname', routes);
app.use('/api/auth', auth);

app.get("/", (req, res) => {
    res.json({
        message: "This is a plain JSON message. Nothing else here."
    });
});

app.get("/api", (req, res) => {
    res.json({
        message: "Welcome to the API"
    });
});

app.use(function (req, res, next) {
    next(createError(404));
});

app.use(function (err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.json(err);
});

process.on('uncaughtException', function (error) {
    console.log("> Uncaught exception ", error);
});

process.on('unhandledRejection', function (error) {
    console.log("> Uncaught unhandledRejection ", error);
});

app.listen(process.env.PORT, () => {
    console.log("Vendor integration service running on ", process.env.PORT);
});

module.exports = app;