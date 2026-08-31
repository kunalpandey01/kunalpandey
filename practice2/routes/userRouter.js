//Core module
const path = require('path');

//External module
const express = require('express');

const userRouter = express.Router();

//Local module
const rootDir = require('../utils/pathUtils');
const {homeAdded} = require('./hostRouter');


userRouter.get('/', (req, res, next) => {
    res.render('home', {homeAdded: homeAdded ,pageTitle: 'Home'});
});


module.exports = userRouter;