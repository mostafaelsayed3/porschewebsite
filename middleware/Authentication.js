const jwt = require('jsonwebtoken')

const Authentication = (req, res, next) => {
    try {
      const token = req.headers.authorization.split(' ')[1]
      if(!req.headers.authorization.startsWith("Bearer ")){
        return res.status(401).json({message:'Please provide a valid token'})
      }
  
      if (!token) {
        return res.status(401).json({ message: 'Authorization token is missing' });
      }
      
      const decode = jwt.verify(token, "yehia21931")
      const {isAdmin, userId} = decode
      req.user = {isAdmin, userId}
      next();
    } catch (error) {
        res.status(500).send({message: 'There might be an issue in your JWT token'})
    }
  };

  module.exports = Authentication