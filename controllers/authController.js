const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


exports.register = async (req, res) => {
    try{
        const { username, email, password, avatar } = req.body;
        if (!username || !email || !password)
            return res.status(400).json({ message: 'Missing fields' });

        const exists = await User.findOne({ $or: [{ email }, { username }] });

        if (exists) 
            return res.status(400).json({ message: 'User already exists' });

        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ username, email, password: hashed, avatar });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.status(201).json({ user: {id: user._id, username: user.username, email: user.email, avatar: user.avatar }, token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};


exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password)
            return res.status(400).json({ message: 'Missing fields' });

        const user = await User.findOne({ username });
        if (!user)
            return res.status(400).json({ message: 'Invalid username or password' });
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: 'Invalid username or password' });
        
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.json({ token, user });
        
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};