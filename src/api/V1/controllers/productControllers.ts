import { Request, Response, NextFunction } from 'express';

import * as productService from '../services/productService';
import { successResponse } from '../models/responseModel';
import { HTTP_STATUS } from '../../../constants/httpConstrants';

export const getAllProductsHandler = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		const products = await productService.getAllProducts();
		res.status(HTTP_STATUS.OK).json(successResponse(products));
	} catch (error) {
		next(error);
	}
};

export const getProductByIdHandler = async (
	req: Request,
	res: Response,
	next: NextFunction
): Promise<void> => {
	try {
		const id = String(req.params.id);
		const product = await productService.getProductById(id);

		if (!product) {
			res.status(HTTP_STATUS.NOT_FOUND).json({
				error: '404 Product not found',
			});
			return;
		}

		res.status(HTTP_STATUS.OK).json(successResponse(product));
	} catch (error) {
		next(error);
	}
};

