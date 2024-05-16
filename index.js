const mongoose = require("mongoose");
const cors = require('cors');
const express = require("express");
const app = express();

app.use(express.json());

const {login} = require('./routes/auth')
const {register} = require('./routes/auth')
const products = require('./routes/product')
const orders = require('./routes/order')
const hostname = "localhost"
const port = 3000;



app.use(cors());

app.use('/api', register)
app.use('/api', login)
app.use('/api/products', products)
app.use('/api/order', orders)
//name of database is PorsheDB
mongoose.connect("mongodb://SWPASSsw12345:sw12345@ac-ul7smdo-shard-00-00.dgfyhwz.mongodb.net:27017,ac-ul7smdo-shard-00-01.dgfyhwz.mongodb.net:27017,ac-ul7smdo-shard-00-02.dgfyhwz.mongodb.net:27017/PorsheDB?ssl=true&replicaSet=atlas-11b05i-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0 ")
  .then(() => {
    console.log("Connected to database!");
  })
  .catch(() => {
    console.log("Connection failed!");
  });

    app.listen(port, () => {
      console.log(`Server running at http://${hostname}:${port}`);
    });
    

    
    










  
