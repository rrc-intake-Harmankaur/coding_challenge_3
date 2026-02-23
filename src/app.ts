import express from 'express';

import productRoutes from './api/V1/routes/productRoutes';

const app = express();

app.use(express.json());

// Mount v1 API routes
app.use('/api/v1', productRoutes);

export default app;

