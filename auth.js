const express = require('express')
const router = express.Router()
const Customer = require('../models/customer.model')
const Admin = require('../models/admin.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')



const login = router.post('/login', async (req, res) => {
  try {
      const { email, password } = req.body;

      if (!email || !password) {
          res.status(401).json({ msg: "Email and password fields are required" });
          return;
      }

      let isAdmin = false;
      let userId;
      let user;

      try {
          user = await Admin.findOne({ email: email });
          if (user && password === user.password) {
              isAdmin = true;
              userId = user._id;
          } else {
              throw new Error("Invalid username or password");
          }
      } catch (error) {
          user = await Customer.findOne({ email: email });
          if (!user || !(password === user.password)) {
              res.status(401).json({ msg: "Invalid username or password" });
              return;
          }
          userId = user._id;
      }

      const token = jwt.sign({ isAdmin, userId }, "yehia21931", { expiresIn: '2h' });
      res.status(200).json({ token: token, isAdmin: isAdmin });
  } catch (error) {
      res.status(500).json({ msg: "Internal Server Error" });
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