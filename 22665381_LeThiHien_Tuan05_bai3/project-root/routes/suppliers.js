const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const { ensureAuth } = require('../middleware/auth');

router.get('/', ensureAuth, supplierController.list);
router.get('/create', ensureAuth, supplierController.createForm);
router.post('/create', ensureAuth, supplierController.create);
router.get('/:id/edit', ensureAuth, supplierController.editForm);
router.post('/:id/edit', ensureAuth, supplierController.update);
router.post('/:id/delete', ensureAuth, supplierController.delete);

module.exports = router;