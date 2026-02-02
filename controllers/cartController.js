const User = require('../models/User');
const Product = require('../models/Product');

// exports.getCart = async (req, res) => {
//     const user = await User.findById(req.user._id).populate('cart.product', 'name price image');
//     res.json(user.cart || []);
// };

exports.getCart = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.json(user?.cart || []);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

exports.addToCart = async (req, res) => {
    try{
     const { productId, qty = 1 } = req.body;
 
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({message: "User not found"});

    // for (const {productId, qty} of items ) {

    const product = await Product.findById(productId);

    if (!product) return res.status(404).json({message: "Product not found"});

    const idx = user.cart.findIndex(i => i.product.toString() === productId);

    if (idx > -1) {
        user.cart[idx].qty += qty;
    } else {
        user.cart.push({
            product: product._id,
            name: product.name,
            price: product.price,
            qty,
            image: product.image
        });
    } 
    await user.save();
    res.json(user.cart);
    } catch (err) {
       res.status(500).json({message: err.message});
    }
};

exports.updateCartItem = async (req, res) => {
  const { productId, qty } = req.body;
  const user = await User.findById(req.user._id);
  const idx = user.cart.findIndex(i => i.product?.toString() === productId);
  if (idx === -1) return res.status(404).json({ message: 'Cart item not found' });
  user.cart[idx].qty = qty;
  await user.save();
  res.json(user.cart);
};

exports.removeFromCart = async (req, res) => {
    const { productId } = req.params;
    const user = await User.findById(req.user._id);
    user.cart = user.cart.filter(i => i.product?.toString() !== productId);
    await user.save();
    res.json(user.cart);
};

exports.clearCart = async (req, res) => {
    const user = await User.findById(req.user._id);
    user.cart = [];
    await user.save();
    res.json([]);
}