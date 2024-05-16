const express = require('express')
const router = express.Router()
const Customer = require('../models/customer.model')
const Admin = require('../models/admin.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const login = router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(401).json({ msg: "Email and password fields are required" });
        }

        let isAdmin = false;
        let userId;
        let user;

        // Check if the user is an admin
        user = await Admin.findOne({ email: email });
        if (user && password === user.password) {
            isAdmin = true;
            userId = user._id;
        } else {
            // Check if the user is a customer
            user = await Customer.findOne({ email: email });
            if (!user || password !== user.password) {
                return res.status(401).json({ msg: "Invalid username or password" });
            }
            userId = user._id;
        }

        // Generate JWT token
        const token = jwt.sign({ isAdmin, userId }, "your_secret_key", { expiresIn: '2h' });
        res.status(200).json({ token, isAdmin });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ msg: "Internal server error" });
    }
});



const register = router.post('/register', async (req, res) => {
    try {
      const { email, password, name, dateOfBirth, address } = req.body;
      if (!email || !password || !name || !dateOfBirth || !address) {
         res.status(400).json({ error: 'Please fill all fields' });
      }
      const existingUser = await Customer.findOne({ email });
      if (existingUser) {
            res.status(400).json({ error: 'User with this email already exists' });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await Customer.create(req.body)
    
      res.status(200).json({ message: 'User registered successfully' });
      
    } catch (error) {
      console.error('Registration failed:', error); 
      res.status(500).json({ error: 'Registration failed' });
    }
  });
  

  module.exports = {login, register}