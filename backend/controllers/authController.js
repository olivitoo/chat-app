const models = require('../models');
const { User } = models;
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, password, studentId, school, grade } = req.body;

    const userCheck = await User.findOne({ where: { email } });
    if (userCheck) return res.status(400).json({ msg: 'User already exists' });

    const studentCheck = await User.findOne({ where: { studentId } });
    if (studentCheck) return res.status(400).json({ msg: 'Student ID already exists' });

    const user = await User.create({ 
      name, 
      email, 
      password: await bcrypt.hash(password, 10), 
      studentId, 
      school, 
      grade: Number(grade)
    });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, name, email, studentId, school, grade, bio: '' } });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ 
      token, 
      user: { 
        id: user.id, 
        name: user.name, 
        email, 
        studentId: user.studentId,
        school: user.school,
        grade: user.grade,
        bio: user.bio || '' 
      } 
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

