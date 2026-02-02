const Order = require('../models/Order');
const User = require('../models/User');

exports.createOrder = async (req, res) => {
   try { 
    const { shipping, paymentMethod } = req.body;
     const user = await User.findById(req.user._id);

     if (!user) {
        return res.status(404).json({ message: 'User not found' });
     }

     if (!user.cart || user.cart.length === 0) {
         return res.status(400).json({ message: 'Cart is empty' });
     }

    const total = user.cart.reduce((s, i) => s + i.price * i.qty, 0);

    const order = await Order.create({
        user: user._id,
        items: user.cart.map(i => ({
            product: i.product,
            name: i.name,
            price: i.price,
            qty: i.qty,
            image: i.image
        })),
        total,
        shipping: {
            name: shipping.name,
            address: shipping.address,
            phone: shipping.phone
        },
        paymentMethod
    });

    // clear cart
    user.cart = [];
    await user.save();

    res.status(201).json(order);
} catch (err) {
    console.error("Error creating order:", err);
    return res.status(500).json({ message: "Server error" });
}
}

exports.getUserOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
};