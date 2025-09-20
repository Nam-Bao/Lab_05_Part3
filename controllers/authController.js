const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getRegister = (req, res) => {
  res.render('register');
};

exports.postRegister = async (req, res) => {
  const { username, password, email, phone } = req.body;
  const hash = await bcrypt.hash(password, 10);
  await User.create({ username, password: hash, email, phone });
  res.redirect('/login');
};

exports.getLogin = (req, res) => {
  res.render('login');
};

exports.postLogin = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.render('login', { error: 'Sai tài khoản hoặc mật khẩu' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.render('login', { error: 'Sai tài khoản hoặc mật khẩu' });
  req.session.userId = user._id;
  //update cookie
  res.cookie('sid', req.sessionID, {
    httpOnly: true,
    secure: false,//
    maxAge: 1000*60*60,
  });
  res.redirect('/');
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    //clear cookies sid
    res.clearCookie('sid');
    res.redirect('/login');
  });
};