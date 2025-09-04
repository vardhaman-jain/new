const express = require('express');
const path = require('path');
const app = express();
require('dotenv').config({ path: path.resolve(__dirname, './.env') });

const routes = require('./routes/index');

app.use(express.json({ limit: "250kb" }));
app.use(express.text({ type: 'application/jose' }));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('no-cache', {
    maxAge: 0,
    setHeaders: function (res, path) {
        res.setHeader('Cache-Control', 'no-cache, max-age=0');
    }
}));

app.use('/', routes);

app.get("/test", (req, res) => {


    const puppeteer = require('puppeteer');

    (async () => {
        // Launch a new browser instance
        const browser = await puppeteer.launch();
        const page = await browser.newPage();

        // Navigate to the web page
        await page.goto('https://www.facebook.com/pages/create/'); // Replace with the actual URL

        // Input data into form fields
        // await page.type('#input-field-id', 'Your input data'); // Replace with actual selector and input data

        // // Click the submit button
        // await page.click('#submit-button-id'); // Replace with actual selector

        // Wait for navigation or content to load after submission
        await page.waitForNavigation(); // or use await page.waitForSelector('#new-content-id');

        // Read the resulting content
        const content = await page.content(); // Gets the entire HTML content of the page
        console.log(content);

        // Close the browser
        await browser.close();
    })();

    res.json({
        message: "Welcome to the test"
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
    console.log("Server running on ", process.env.PORT);
});

module.exports = app;