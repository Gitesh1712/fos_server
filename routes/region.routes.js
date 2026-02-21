const express = require('express');
const router = express?.Router();
const regionController = require('../controllers/region.controller');
const { authenticateToken } = require('../middleware/auth');

router?.get('/', authenticateToken, regionController?.getAllRegions);
router?.get('/:id', authenticateToken, regionController?.getRegionById);
router?.post('/', authenticateToken, regionController?.createRegion);
router?.put('/:id', authenticateToken, regionController?.updateRegion);
router?.delete('/:id', authenticateToken, regionController?.deleteRegion);

module.exports = router;