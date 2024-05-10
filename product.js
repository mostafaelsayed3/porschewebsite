const express = require('express')
const router = express.Router()
const Authentication = require('../middleware/Authentication') 
const product = require('../models/product.model')

router.get("/", async(req, res) => { // public
    try {
      const products = await product.find({});
      res.status(200).json(products);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  })
  
router.get("/search", async(req, res) => { // public
    const{name}=req.query;
    try {
      const products= await product.find({name})
      res.status(200).json(products);
    } catch (err) {
      res.status(500).json({ message: err.message });
      
    }
})

  
router.post("/",Authentication,async (req, res) => { //private
   try{
    if(!req.user.isAdmin){
        return res.status(403).json({message:'You are not authorized to do such an action'})
    }
    // you can check here if req.body is not empty
     const products =await product.create(req.body);
     res.status(200).send(products);
    }
     catch(err){
          res.status(500).json({message:err.message});
  }
  });
  
  
router.put("/:id", Authentication,async (req, res) => {
    if(!req.user.isAdmin){
            return res.status(403).json({message:'You are not authorized to do such an action'})
    }
    
    try {
      const { id } = req.params;
      const products = await product.findByIdAndUpdate(id, req.body);
      if(!products){
        return res.status(404).json({message:"product not found"});
      }
      const updatedproduct=await product.findById(id);
      res.status(200).json(updatedproduct);
    }
    catch (error) {
      res.status(500).json({ message: err.message });
    }
});
  
router.delete("/:id",Authentication,async (req, res) => {
    if(!req.user.isAdmin){
        return res.status(403).json({msg: 'Unauthorized action'})
    }
    try {
        const productId = req.params.id
        const TobeDleted = await product.findByIdAndDelete({_id: productId})
        if (!TobeDleted) {
            return res.status(404).json({ error: 'Product not found' })
        }
        res.status(200).json({ message: 'Product deleted successfully' })
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ error: 'Internal server error' })
    }
})
  

module.exports = router