const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    price: Number,
    qty: Number,
    image: String
}, { _id: false });

const OrderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    item: [OrderItemSchema],
    total: Number,
    shipping: {
        name: String,
        address: String,
        phone: String
    },
    paymentMethod: String,
    status: { type: String, default: 'placed' }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);