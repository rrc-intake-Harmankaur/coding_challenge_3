import { Product } from '../models/productModel';
import { getAllDocuments, getDocumentById } from '../repositories/firestoreRepository';

const PRODUCTS_COLLECTION = 'products';

export const getAllProducts = async (): Promise<Product[]> => {
	return getAllDocuments<Product>(PRODUCTS_COLLECTION);
};

export const getProductById = async (
	id: string
): Promise<Product | null> => {
	return getDocumentById<Product>(PRODUCTS_COLLECTION, id);
};

