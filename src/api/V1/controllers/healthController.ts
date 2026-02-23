import { Request, Response, NextFunction } from 'express';

import { getHealthStatus } from '../services/healthService';

export const healthCheckHandler = (
	req: Request,
	res: Response,
	next: NextFunction
): void => {
	try {
		const health = getHealthStatus();
		res.json(health);
	} catch (error) {
		next(error);
	}
};
