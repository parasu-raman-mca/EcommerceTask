const express = require('express');
const {
  getCart,
  addToCart,
  removeFromCart
} = require('../controllers/cartController');
const { auth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', auth, getCart); // Get user's cart
router.post('/add', auth, addToCart); // Add to cart
router.delete('/remove/:productId', auth, removeFromCart); // Remove from cart

module.exports = router;
