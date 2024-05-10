const express = require('express')
const router = express.Router()
const Authentication = require('../middleware/Authentication') 
const Order = require('../models/order.model')
const Product = require('../models/product.model')

router.get('/', Authentication, async (req, res) => {
    try {
        const userID = req.user.userId;

        const order = await Order.find({ user: userID });
        if (!order) {
            return res.status(404).json({ msg: 'Shopping cart not found' });
        }

       
        

        res.status(200).json(order);   
    } catch (error) {
        console.error('Error retrieving shopping cart:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.post('/',Authentication,async (req, res) => {
    if(req.user.isAdmin){
        return res.status(403).json({message:'You are not authorized to do such an action, you must be a customer'})
    }

    try {
        const { productId, productName } = req.body;
        const userID = req.user.userId;

        const product = await Product.findOne({_id: productId});
        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }
        let order = await Order.create({user:userID, products:[]})
        order.products.push({ productId: productId, productName: productName });
        await order.save();

        res.status(201).json({message:"Product added"})
    
    } catch (error) {
        console.error('Error adding product to the shopping cart:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.delete('/', Authentication, async (req, res) => {
    if (req.user.isAdmin) {
        return res.status(403).json({ message: 'You are not authorized to do such an action, you must be a customer' });
    }

    try {
        const { productId } = req.body;

        const order = await Order.findOne({ products: { $elemMatch: { productId: productId } } });
        if (!order) {
            return res.status(404).json({ message: 'Product not found in any order' });
        }

        await Order.findOneAndDelete({ products: { $elemMatch: { productId: productId } } });
        res.status(200).json({ message: "Product deleted from the order" });
    } catch (error) {
        console.error('Error deleting product from the order:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});




module.exports = router