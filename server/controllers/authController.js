const jwt = require('jsonwebtoken');         // name must be 'jsonwebtoken'
const User = require('../models/User');      // ../models from controllers folder

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: '7d' });

async function signup(req, res) {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: 'Email in use' });
    const user = await User.create({ name, email, password, role: role || 'user' });
    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (e) { res.status(400).json({ error: e.message }); }
}

async function signin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ error: 'Invalid credentials' });
    const token = signToken(user);
    res.json({ token, user: { id: user._id, name: user.name, role: user.role } });
  } catch (e) { res.status(400).json({ error: e.message }); }
}

async function signout(req, res) {
  res.json({ message: 'Signed out. Remove token on client.' });
}

module.exports = { signup, signin, signout };
