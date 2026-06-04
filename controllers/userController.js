const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const removePassword = (user) => {
  const cleanUser = user.toObject();
  delete cleanUser.password;
  return cleanUser;
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      age,
      gender,
      contactNumber,
      email,
      role,
      username,
      password,
      address,
      isActive,
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !age ||
      !gender ||
      !contactNumber ||
      !email ||
      !username ||
      !password ||
      !address
    ) {
      return res.status(400).json({ message: 'All required fields must be filled.' });
    }

    if (String(username).includes(' ')) {
      return res.status(400).json({ message: 'Username must not contain spaces.' });
    }

    if (String(password).length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    }

    if (!/^\d{11}$/.test(String(contactNumber))) {
      return res.status(400).json({ message: 'Contact number must be exactly 11 digits.' });
    }

    if (!/^\d+$/.test(String(age))) {
      return res.status(400).json({ message: 'Age must be a number only.' });
    }

    const emailExists = await User.findOne({ email: String(email).toLowerCase() });

    if (emailExists) {
      return res.status(400).json({ message: 'Email already exists.' });
    }

    const usernameExists = await User.findOne({
      username: String(username).toLowerCase(),
    });

    if (usernameExists) {
      return res.status(400).json({ message: 'Username already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      age,
      gender,
      contactNumber,
      email,
      role: role || 'editor',
      username,
      password: hashedPassword,
      address,
      isActive: typeof isActive === 'boolean' ? isActive : true,
    });

    res.status(201).json(removePassword(user));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (updateData.username && String(updateData.username).includes(' ')) {
      return res.status(400).json({ message: 'Username must not contain spaces.' });
    }

    if (updateData.contactNumber && !/^\d{11}$/.test(String(updateData.contactNumber))) {
      return res.status(400).json({ message: 'Contact number must be exactly 11 digits.' });
    }

    if (updateData.age && !/^\d+$/.test(String(updateData.age))) {
      return res.status(400).json({ message: 'Age must be a number only.' });
    }

    if (updateData.password) {
      if (String(updateData.password).length < 8) {
        return res.status(400).json({ message: 'Password must be at least 8 characters.' });
      }

      updateData.password = await bcrypt.hash(updateData.password, 10);
    } else {
      delete updateData.password;
    }

    const user = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.json({ message: 'User deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: String(email).toLowerCase() });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

   // if (user.role === 'viewer') {
    //  return res.status(403).json({ message: 'Viewers cannot log in.' });
  //  }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Your account is inactive.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d',
      }
    );

    res.json({
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        username: user.username,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
};