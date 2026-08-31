//Core module
const path = require('path');


//External module
const express = require('express');

const hostRouter = express.Router();

//Local module
const rootDir = require('../utils/pathUtils');

const homeAdded = [];

hostRouter.get('/add-home', (req, res, next) => {
    res.render('addHome', {pageTitle: 'Add Home'});
})

hostRouter.use(express.urlencoded());

hostRouter.post('/add-home', (req, res, next) => {
    homeAdded.push({housename: req.body.housename});
    console.log(req.body);
    res.render('homeAdded',{pageTitle: 'submitted'});
})

exports.hostRouter = hostRouter;
exports.homeAdded = homeAdded;