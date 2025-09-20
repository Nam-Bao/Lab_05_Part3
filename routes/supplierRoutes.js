const express = require('express');
const route = express.Router();
const supplierController = require('../controllers/supplierController');
const requireLogin = require('../middleware/auth');

route.get('/', requireLogin,  supplierController.list);
route.get('/new', requireLogin,  supplierController.new);
route.post('/new', requireLogin,  supplierController.create);
route.get('/edit/:id', requireLogin,  supplierController.edit);
route.post('/edit/:id', requireLogin,  supplierController.update);
route.post('/delete/:id', requireLogin,  supplierController.delete);

module.exports = route;