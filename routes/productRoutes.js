const express = require('express');
const route = express.Router();
const productController = require('../controllers/productController');
const requireLogin = require('../middleware/auth');

route.get('/', requireLogin,  productController.list);
route.get('/new', requireLogin,  productController.new);
route.post('/new', requireLogin,  productController.create);
route.get('/edit/:id', requireLogin,  productController.edit);
route.post('/edit/:id', requireLogin,  productController.update);
route.post('/delete/:id', requireLogin,  productController.delete);

module.exports = route;