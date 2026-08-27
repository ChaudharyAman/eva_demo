// server/src/routes/configRoutes.js
import express from 'express';
import { getAllConfigs, createConfig, getConfigById } from '../controllers/configController.js';

const router = express.Router();

router.get('/', getAllConfigs);
router.post('/', createConfig);
router.get('/:id', getConfigById);

export default router;