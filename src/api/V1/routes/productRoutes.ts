import express from 'express';

import { healthCheckHandler } from '../controllers/healthController';
import {
	getAllProductsHandler,
	getProductByIdHandler,
} from '../controllers/productControllers';

const router = express.Router();

router.get('/health', healthCheckHandler);

router.get('/products', getAllProductsHandler);

router.get('/products/:id', getProductByIdHandler);

export default router;

