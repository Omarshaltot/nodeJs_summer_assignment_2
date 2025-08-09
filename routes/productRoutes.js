const express = require('express');
const {getData, saveData, getAllProducts, createProduct, updateProduct, deleteProduct} = require('../Controller/productController');
const { validate } = require('../middleWare/middleWare');

const Route = express.Router();

Route.get('/', getAllProducts);
Route.post('/', validate, createProduct);
Route.patch('/:id', updateProduct);
Route.delete('/:id', deleteProduct);



module.exports = Route;