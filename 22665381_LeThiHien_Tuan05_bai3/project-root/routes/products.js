const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { ensureAuth } = require('../middleware/auth');

router.get('/', productController.list);
router.get('/create', ensureAuth, productController.createForm);
router.post('/create', ensureAuth, productController.create);
router.get('/:id/edit', ensureAuth, productController.editForm);
router.post('/:id/edit', ensureAuth, productController.update);
router.post('/:id/delete', ensureAuth, productController.delete);

module.exports = router;