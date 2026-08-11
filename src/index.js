const path = require('path');
const express = require('express');
const { engine } = require('express-handlebars');
const morgan = require('morgan');
const { connect } = require('./config/db/index');

const app = express();
const port = 3000;

connect();
const route = require('./routes/index');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// HTTP logger
// app.use(morgan('combined'));

// Template engine
app.engine('hbs', engine({ extname: '.hbs' }));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources/views'));
console.log(path.join(__dirname, 'resources/views'));

// Route

route(app, port);
