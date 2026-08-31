//Core module
const path = require('path');

//External module
const express = require('express');

const bodyParser = require('body-parser');

//Local module
const userRouter = require('./routes/userRouter');
const {hostRouter} = require('./routes/hostRouter');
const rootDir = require('./utils/pathUtils');

const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');

app.use('/', (req, res, next) => {
    console.log(req.url, req.method);
    next();
})

app.use(userRouter);
app.use('/host', hostRouter);

app.use((req, res, next) => {
    res.status(404).render('404', {pageTitle: Error});
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});