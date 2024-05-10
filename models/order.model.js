const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const OrderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    products: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },
        productName: {
            type: String,
            required: true
        }
    }]
});


const Order = mongoose.model('Order', OrderSchema);
module.exports = Order; 