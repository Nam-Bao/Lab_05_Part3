const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

// Hiển thị danh sách sản phẩm
exports.list = async (req, res) => {
  const products = await Product.find().populate('supplierId');
  res.render('products/index', { products });
};

// Hiển thị form thêm sản phẩm mới
exports.new = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('products/new', { suppliers });
};

// Xử lý thêm sản phẩm mới
exports.create = async (req, res) => {
  await Product.create(req.body);
  res.redirect('/products');
};

// Hiển thị form sửa sản phẩm
exports.edit = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  res.render('products/edit', { product, suppliers });
};

// Xử lý cập nhật sản phẩm
exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/products');
};

// Xử lý xóa sản phẩm
exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};