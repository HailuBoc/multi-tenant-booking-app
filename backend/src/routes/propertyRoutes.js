const express = require('express');
const {
  createProperty,
  getProperties,
  getProperty,
  updateProperty,
  publishProperty,
  deleteProperty,
  getSystemMetrics
} = require('../controllers/propertyController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

router.get('/', (req, res, next) => {
  // Optional auth for public listing but required for 'all' status
  if (req.headers.authorization || req.cookies.accessToken) {
    return protect(req, res, next);
  }
  next();
}, getProperties);
router.get('/metrics', protect, authorize('Admin'), getSystemMetrics);
router.get('/:id', getProperty);

router.post('/', protect, authorize('Property Owner', 'Admin'), createProperty);
router.put('/:id', protect, authorize('Property Owner', 'Admin'), updateProperty);
router.patch('/:id/publish', protect, authorize('Property Owner'), publishProperty);
router.delete('/:id', protect, authorize('Property Owner', 'Admin'), deleteProperty);

module.exports = router;
